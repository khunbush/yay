import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { mean } from 'd3-array';
import { geoMercator, geoPath } from 'd3-geo';
import { select } from 'd3-selection';
import { zoom as d3Zoom, zoomIdentity } from 'd3-zoom';
import 'd3-transition';
import { feature } from 'topojson-client';
import { ChevronLeft } from 'lucide-react';
import { createPageUrl } from '@/utils';
import { playTapSound } from '@/components/SoundUtils';
import { ALIAS, ATLAS_URL, CONTINENTS, MAP_FRAME, MICRO, continentOf } from '@/components/worldData';
import { fetchShared, pushShared, readCache, readMeta, writeCache } from '@/lib/countriesStore';
import './Countries.css';

const SYNC_LABEL = {
  syncing: 'syncing',
  shared: 'shared list',
  offline: 'offline · saved here',
  local: 'this device only',
};

// Screen-space box around a set of countries (tiny ones fall back to a point).
function boundsOf(list, bounds, proj) {
  let x0 = Infinity; let y0 = Infinity; let x1 = -Infinity; let y1 = -Infinity;
  list.forEach((n) => {
    let b = bounds[n];
    if (!b && MICRO[n] && proj) {
      const [x, y] = proj(MICRO[n]);
      b = [[x - 4, y - 4], [x + 4, y + 4]];
    }
    if (!b) return;
    x0 = Math.min(x0, b[0][0]); y0 = Math.min(y0, b[0][1]);
    x1 = Math.max(x1, b[1][0]); y1 = Math.max(y1, b[1][1]);
  });
  return Number.isFinite(x0) ? [[x0, y0], [x1, y1]] : null;
}

// Zoom transform that fits a box into the map with some breathing room.
function transformFor(box, W, H, maxK = 8) {
  if (!box) return zoomIdentity;
  const [[x0, y0], [x1, y1]] = box;
  const dx = Math.max(x1 - x0, 20);
  const dy = Math.max(y1 - y0, 20);
  const k = Math.max(1, Math.min(maxK, 0.82 / Math.max(dx / W, dy / H)));
  const cx = (x0 + x1) / 2;
  const cy = (y0 + y1) / 2;
  return zoomIdentity.translate(W / 2, H / 2).scale(k).translate(-cx, -cy);
}

export default function Countries() {
  const navigate = useNavigate();

  const [visited, setVisited] = useState(() => new Set(readCache()));
  const [sync, setSync] = useState('syncing');
  const [names, setNames] = useState([]);
  const [current, setCurrent] = useState(null);
  const [sheet, setSheet] = useState(null);
  const [query, setQuery] = useState('');
  const [toast, setToast] = useState({ msg: '', on: false });
  const [hintGone, setHintGone] = useState(false);
  const [mapFailed, setMapFailed] = useState(false);
  const [size, setSize] = useState(null);
  const [ready, setReady] = useState(false);
  const [view, setView] = useState('ours');

  const wrapRef = useRef(null);
  const svgRef = useRef(null);
  const svgSelRef = useRef(null);
  const gLandRef = useRef(null);
  const gPinsRef = useRef(null);
  const projRef = useRef(null);
  const zoomRef = useRef(null);
  const centroidsRef = useRef({});
  const boundsRef = useRef({});
  const kRef = useRef(1);
  const visitedRef = useRef(visited);
  visitedRef.current = visited;
  const toastTimerRef = useRef(null);
  const aliveRef = useRef(true);
  const unconfiguredRef = useRef(false);

  useEffect(() => () => { aliveRef.current = false; }, []);

  useEffect(() => {
    if (sessionStorage.getItem('bushy_meme_unlocked') !== 'true') {
      navigate(createPageUrl('Index'), { replace: true });
    }
  }, [navigate]);

  useEffect(() => () => clearTimeout(toastTimerRef.current), []);

  const showToast = useCallback((msg) => {
    setToast({ msg, on: true });
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast((t) => ({ ...t, on: false })), 1800);
  }, []);

  const openDetail = useCallback((name) => {
    setCurrent(name);
    setSheet('detail');
  }, []);

  // Cache first so the change survives a reload even if the network is gone,
  // then publish to the shared copy.
  const commit = useCallback(async (list) => {
    writeCache(list, { updatedAt: Date.now(), dirty: true });
    if (unconfiguredRef.current) return;
    setSync('syncing');
    const pushed = await pushShared(list);
    if (!aliveRef.current) return;
    if (pushed.status === 'ok') {
      writeCache(list, { updatedAt: pushed.updatedAt, dirty: false });
      setSync('shared');
    } else if (pushed.status === 'unconfigured') {
      unconfiguredRef.current = true;
      setSync('local');
    } else {
      setSync('offline');
    }
  }, []);

  const toggleVisited = useCallback((name) => {
    const next = new Set(visited);
    const had = next.has(name);
    if (had) next.delete(name);
    else next.add(name);
    setVisited(next);
    commit([...next]);
    showToast(had ? `${name} removed` : `${name} added — ${next.size} countries`);
  }, [visited, showToast, commit]);

  // The shared copy wins unless this device holds a newer unpublished change.
  const reconcile = useCallback(async () => {
    if (unconfiguredRef.current) return;
    const remote = await fetchShared();
    if (!aliveRef.current) return;

    if (remote.status === 'unconfigured') {
      unconfiguredRef.current = true;
      setSync('local');
      return;
    }
    if (remote.status === 'error') {
      setSync('offline');
      return;
    }

    const meta = readMeta();
    if (Array.isArray(remote.countries) && (remote.updatedAt ?? 0) >= meta.updatedAt) {
      setVisited(new Set(remote.countries));
      writeCache(remote.countries, { updatedAt: remote.updatedAt ?? 0, dirty: false });
      setSync('shared');
      return;
    }

    // Nothing shared yet, or ours is newer — publish what this device has.
    const list = readCache();
    const pushed = await pushShared(list);
    if (!aliveRef.current) return;
    if (pushed.status === 'ok') {
      writeCache(list, { updatedAt: pushed.updatedAt, dirty: false });
      setSync('shared');
    } else {
      setSync(pushed.status === 'unconfigured' ? 'local' : 'offline');
    }
  }, []);

  useEffect(() => { reconcile(); }, [reconcile]);

  // Coming back to the tab is when the other person's edits should show up.
  useEffect(() => {
    const onWake = () => { if (document.visibilityState === 'visible') reconcile(); };
    window.addEventListener('focus', onWake);
    document.addEventListener('visibilitychange', onWake);
    return () => {
      window.removeEventListener('focus', onWake);
      document.removeEventListener('visibilitychange', onWake);
    };
  }, [reconcile]);

  /* ---------------- map ---------------- */

  // The map card is flex-sized, so wait until it has actually been laid out.
  useLayoutEffect(() => {
    let raf;
    const measure = () => {
      const wrap = wrapRef.current;
      if (!wrap) return;
      const W = wrap.clientWidth;
      const H = wrap.clientHeight;
      if (W > 0 && H > 0) setSize({ W, H });
      else raf = requestAnimationFrame(measure);
    };
    measure();
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (!size) return undefined;
    const { W, H } = size;
    const svgEl = svgRef.current;
    if (!svgEl) return undefined;

    svgEl.setAttribute('viewBox', `0 0 ${W} ${H}`);
    const svg = select(svgEl);
    svg.selectAll('*').remove();
    const g = svg.append('g');
    const gLand = g.append('g');
    const gPins = g.append('g');
    svgSelRef.current = svg;
    gLandRef.current = gLand;
    gPinsRef.current = gPins;

    const proj = geoMercator().fitExtent([[2, 2], [W - 2, H - 2]], MAP_FRAME);
    const path = geoPath(proj);
    projRef.current = proj;

    const zoomBehavior = d3Zoom()
      .scaleExtent([1, 12])
      .translateExtent([[0, 0], [W, H]])
      .on('zoom', (ev) => {
        g.attr('transform', ev.transform);
        kRef.current = ev.transform.k;
        gPins.selectAll('g.pin').attr('transform', (d) => `translate(${d.p[0]},${d.p[1]}) scale(${1 / ev.transform.k})`);
      });
    zoomRef.current = zoomBehavior;
    svg.call(zoomBehavior);

    let cancelled = false;
    let hintTimer;

    fetch(ATLAS_URL)
      .then((res) => {
        if (!res.ok) throw new Error(`atlas responded ${res.status}`);
        return res.json();
      })
      .then((topo) => {
        if (cancelled) return;
        const features = feature(topo, topo.objects.countries).features
          .filter((f) => f.properties.name !== 'Antarctica');

        features.forEach((f) => { f.__name = ALIAS[f.properties.name] || f.properties.name; });

        // Natural Earth bundles overseas departments into France — keep only
        // the European mainland + Corsica.
        const FR = features.find((f) => f.__name === 'France');
        if (FR && FR.geometry.type === 'MultiPolygon') {
          FR.geometry.coordinates = FR.geometry.coordinates.filter((poly) => {
            const lon = mean(poly[0], (p) => p[0]);
            const lat = mean(poly[0], (p) => p[1]);
            return lon > -10 && lon < 12 && lat > 40 && lat < 54;
          });
        }

        const centroids = {};
        const bounds = {};
        gLand.selectAll('path').data(features).join('path')
          .attr('class', 'country')
          .attr('d', path)
          .each(function each(f) { centroids[f.__name] = path.centroid(f); bounds[f.__name] = path.bounds(f); })
          .on('pointerdown', function down(ev) { this.__p = [ev.clientX, ev.clientY]; })
          .on('pointerup', function up(ev, f) {
            const p = this.__p;
            if (!p) return;
            // Ignore the pointerup that ends a pan.
            if (Math.hypot(ev.clientX - p[0], ev.clientY - p[1]) > 7) return;
            playTapSound();
            openDetail(f.__name);
          });
        centroidsRef.current = centroids;
        boundsRef.current = bounds;
        svg.call(zoomBehavior.transform, transformFor(boundsOf([...visitedRef.current], bounds, proj), W, H));

        setNames(
          [...new Set([...features.map((f) => f.__name), ...Object.keys(MICRO)])]
            .sort((a, b) => a.localeCompare(b))
        );
        setReady(true);
        hintTimer = setTimeout(() => setHintGone(true), 3800);
      })
      .catch((err) => {
        console.error('map load failed', err);
        if (!cancelled) setMapFailed(true);
      });

    return () => {
      cancelled = true;
      clearTimeout(hintTimer);
      svg.on('.zoom', null);
    };
  }, [size, openDetail]);

  const pointFor = useCallback((name) => {
    if (MICRO[name]) return projRef.current ? projRef.current(MICRO[name]) : null;
    return centroidsRef.current[name] || null;
  }, []);

  useEffect(() => {
    if (!ready) return;
    const gLand = gLandRef.current;
    const gPins = gPinsRef.current;
    if (!gLand || !gPins) return;

    gLand.selectAll('path').attr('class', (f) => (
      `country${visited.has(f.__name) ? ' on' : ''}${f.__name === current ? ' sel' : ''}`
    ));

    const pts = [...visited]
      .map((n) => ({ n, p: pointFor(n) }))
      .filter((d) => d.p && Number.isFinite(d.p[0]));

    const pin = gPins.selectAll('g.pin').data(pts, (d) => d.n);
    const enter = pin.enter().append('g').attr('class', 'pin');
    enter.append('circle').attr('class', 'head').attr('r', 0)
      .transition().duration(360)
      .attr('r', 5.5);
    enter.append('circle').attr('class', 'hit').attr('r', 16)
      .on('click', (ev, d) => { playTapSound(); openDetail(d.n); });
    pin.exit().remove();
    const k = kRef.current;
    gPins.selectAll('g.pin')
      .classed('sel', (d) => d.n === current)
      .attr('transform', (d) => `translate(${d.p[0]},${d.p[1]}) scale(${1 / k})`)
      .raise();
    gPins.selectAll('g.pin.sel').raise();
  }, [visited, current, ready, pointFor, openDetail]);

  const zoomBy = useCallback((k) => {
    const svg = svgSelRef.current;
    const behavior = zoomRef.current;
    if (!svg || !behavior) return;
    playTapSound();
    svg.transition().duration(320).call(behavior.scaleBy, k);
  }, []);

  const flyTo = useCallback((box, maxK) => {
    const svg = svgSelRef.current;
    const behavior = zoomRef.current;
    if (!svg || !behavior || !size) return;
    svg.transition().duration(650).call(behavior.transform, transformFor(box, size.W, size.H, maxK));
  }, [size]);

  const showOurs = useCallback(() => {
    playTapSound();
    setView('ours');
    flyTo(boundsOf([...visited], boundsRef.current, projRef.current));
  }, [flyTo, visited]);

  const showWorld = useCallback(() => {
    playTapSound();
    setView('world');
    flyTo(null);
  }, [flyTo]);

  const focusCountry = useCallback((name) => {
    playTapSound();
    setView(null);
    wrapRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    flyTo(boundsOf([name], boundsRef.current, projRef.current), 5);
    openDetail(name);
  }, [flyTo, openDetail]);

  /* ---------------- ui ---------------- */

  const count = visited.size;
  const groups = useMemo(() => {
    const by = {};
    [...visited].sort((a, b) => a.localeCompare(b)).forEach((n) => {
      const c = continentOf(n);
      (by[c] = by[c] || []).push(n);
    });
    return CONTINENTS.filter((c) => by[c]).map((c) => ({ continent: c, list: by[c] }));
  }, [visited]);
  const continentCount = groups.length;

  const listed = useMemo(() => {
    const q = query.trim().toLowerCase();
    const pool = names.filter((n) => !q || n.toLowerCase().includes(q));
    const sorted = q
      ? pool
      : [...pool].sort((a, b) => (visited.has(b) ? 1 : 0) - (visited.has(a) ? 1 : 0) || a.localeCompare(b));
    return sorted.slice(0, 240);
  }, [names, query, visited]);

  const isOn = current ? visited.has(current) : false;

  const closeSheets = useCallback(() => {
    setSheet(null);
    setCurrent(null);
  }, []);

  const openAdd = useCallback(() => {
    playTapSound();
    setQuery('');
    setSheet('add');
  }, []);

  const meta = isOn
    ? `${continentOf(current)} · one of our ${count} countries`
    : `${current ? continentOf(current) : ''} · not been yet`;

  return (
    <div className="ours">
      <header>
        <button
          type="button"
          className="back"
          onClick={() => { playTapSound(); navigate(createPageUrl('Years')); }}
          aria-label="Back to home"
        >
          <ChevronLeft size={16} />
          Back
        </button>
        <h1>Our <em>travel</em> map</h1>
      </header>

      {/* Headline numbers — what we've done, not what's left */}
      <section className="hero">
        <div className="nums">
          <div>
            <div className="big">{count}</div>
            <div className="lab">{count === 1 ? 'country' : 'countries'} together</div>
          </div>
          <div className="divider" />
          <div>
            <div className="big">{continentCount}</div>
            <div className="lab">{continentCount === 1 ? 'continent' : 'continents'}</div>
          </div>
        </div>
        <div className="conts">
          {CONTINENTS.map((c) => {
            const on = groups.some((g) => g.continent === c);
            return (
              <span key={c} className={`cont${on ? ' on' : ''}`}>
                {on ? '✓ ' : ''}{c}
              </span>
            );
          })}
        </div>
      </section>

      <div className="mapwrap" ref={wrapRef}>
        <svg ref={svgRef} />
        <div className="seg" role="group" aria-label="Map view">
          <button type="button" className={view === 'ours' ? 'on' : ''} onClick={showOurs}>Our places</button>
          <button type="button" className={view === 'world' ? 'on' : ''} onClick={showWorld}>Whole world</button>
        </div>
        <div className="zoomers">
          <button type="button" onClick={() => zoomBy(1.7)} aria-label="Zoom in">+</button>
          <button type="button" onClick={() => zoomBy(1 / 1.7)} aria-label="Zoom out">−</button>
        </div>
        <div className="legend"><span className="pinkey" />Been together</div>
        <div className={`hint${hintGone ? ' gone' : ''}`}>
          {mapFailed ? 'Map data unavailable offline' : 'Tap a country · pinch to zoom'}
        </div>
      </div>

      {/* Our countries, grouped by continent */}
      <section className="ourlist">
        <div className="listhead">
          <h2>Where we&apos;ve been</h2>
          <span className={`sync ${sync}`}>{SYNC_LABEL[sync]}</span>
        </div>
        {groups.length ? groups.map(({ continent, list }) => (
          <div className="group" key={continent}>
            <div className="ghead">{continent} <span>{list.length}</span></div>
            <div className="chips">
              {list.map((name) => (
                <button type="button" className="chip" key={name} onClick={() => focusCountry(name)}>
                  {name}
                </button>
              ))}
            </div>
          </div>
        )) : <div className="empty">No countries yet — add your first one below.</div>}
        <button type="button" className="addbtn" onClick={openAdd}>+ Add a country</button>
      </section>

      <div
        className={`scrim${sheet ? ' show' : ''}`}
        onClick={closeSheets}
        role="presentation"
      />

      {/* country detail */}
      <div className={`sheet${sheet === 'detail' ? ' up' : ''}`}>
        <div className="grab" />
        <div className="sheetbody">
          <div className={`badge ${isOn ? 'yes' : 'no'}`}>
            {isOn ? 'Been there together' : 'Not visited yet'}
          </div>
          <h2 className="cname">{current || 'Country'}</h2>
          <div className="cmeta">{current ? meta : '—'}</div>
          <div className="btnrow">
            <button
              type="button"
              className={`btn${isOn ? '' : ' solid'}`}
              onClick={() => { if (current) { playTapSound(); toggleVisited(current); } }}
            >
              {isOn ? 'Remove from our list' : 'Mark as visited'}
            </button>
            <button
              type="button"
              className="btn ghost"
              onClick={() => { playTapSound(); closeSheets(); }}
            >
              Close
            </button>
          </div>
        </div>
      </div>

      {/* add country */}
      <div className={`sheet${sheet === 'add' ? ' up' : ''}`}>
        <div className="grab" />
        <div className="sheetbody">
          <div className="sectitle" style={{ marginTop: 6 }}>
            <span>Add a country</span>
            <span>{count} marked</span>
          </div>
          <div className="search">
            <span style={{ color: 'var(--ink-faint)', fontWeight: 700 }}>⌕</span>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search countries"
              autoComplete="off"
              aria-label="Search countries"
            />
          </div>
          <div className="list">
            {listed.map((name) => {
              const on = visited.has(name);
              return (
                <button
                  type="button"
                  className={`row${on ? ' on' : ''}`}
                  key={name}
                  onClick={() => { playTapSound(); toggleVisited(name); }}
                >
                  <span className="tick">✓</span>
                  <span>{name}</span>
                  {MICRO[name] && !on ? <span className="flagless">pin</span> : null}
                </button>
              );
            })}
            {listed.length ? null : <div className="empty">No country by that name.</div>}
          </div>
        </div>
      </div>

      <div className={`toast${toast.on ? ' show' : ''}`}>{toast.msg}</div>
    </div>
  );
}
