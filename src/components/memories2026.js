// 2026 memories — one entry per month (0 = January ... 11 = December).
//
// To add a memory, put a { text, photos } block inside that month's array.
// Photos live in /public/photos2026 and are referenced as "/photos2026/<file>".
// A month with an empty array shows as locked ("coming soon") until it has
// at least one memory.
//
// Same locked-content rule as memories.jsx: once a memory is added it must
// never be modified, reordered, or removed — adding is append-only.
//
// Example:
//   0: [
//     {
//       text: `new year memory here...`,
//       photos: ["/photos2026/jan1.jpg", "/photos2026/jan2.jpg"]
//     }
//   ],

export const memories2026 = {
  0: [ // January
    {
      text: `yayyyyyy rerm new year u gor mar pty loeyyyy. this time mar laew dai pai doo ur favourite thing at the moment which is chang noiy 555555 laew pai job t ronin muen koeyy yark hai u mar pty boiy2 jung 🥹`,
      photos: ["/photos2026/jan1.jpg", "/photos2026/jan2.jpg", "/photos2026/jan3.jpg", "/photos2026/jan4.jpg"]
    },
    {
      text: `ur new house is almost doneeeee suay makk tae gor aeb sao pror ja mai dai yuu in that legendary living room laew 555555 hopefully u ja dai move in next time we are back naaa`,
      photos: ["/photos2026/jan5.jpg", "/photos2026/jan6.jpg"]
    },
    {
      text: `glub eek laewwwww and this time aow kanom pai yur MAKKKK but you mai dai yark glub this time loeyy but i yark mak2 pror ja dai yuu gub u talord vela even tho tong pai tum ngarn yur makkk :(`,
      photos: ["/photos2026/jan7.jpg"]
    },
    {
      text: `our annual trip to a Liverpool stadium and this time mang kode hiaaaa. tung train delay and rao tong lor narn and change stop yur makk222. i am very grateful t u pai pen puen i talord loey naa even if mun ja nhuey mak2 gor tarm`,
      photos: ["/photos2026/jan8.jpg", "/photos2026/jan9.jpg"]
    },
    {
      text: `OMG suay makkkk. thank you for using ur Picasso ability to help me 5555555`,
      photos: ["/photos2026/jan10.jpg"]
    },
    {
      text: `nee rao mar nee dai ngai niaa 555555. so random but another trip with you is always very nice :)`,
      photos: ["/photos2026/jan11.jpg", "/photos2026/jan12.jpg"]
    }
  ],
  1: [ // February
    {
      text: `Happy valentines na kubb babeeeee. Our 3rd one and to so many moreeeeee! i ruk you t sood nai loke loeyyy i love you very much and thank you for always being by my sideeeeee hopefully u enjoyed this meal ahhahahha chaiy dai loey naaaa`,
      photos: ["/photos2026/feb1.jpg", "/photos2026/feb2.jpg", "/photos2026/feb3.jpg", "/photos2026/feb4.jpg"]
    },
    {
      text: `month nee mai koi dai tum arai loeyy tae rao gor dai pai concert nai rorb narn yuuuu and also pai tum this acrylic thing t i tum mai work loeyy :((((`,
      photos: ["/photos2026/feb5.jpg", "/photos2026/feb6.jpg", "/photos2026/feb7.jpg"]
    },
    {
      text: `this month rao tum tae unneee. tung sanook tae very frustrating to see our hotel not improving hahhaaha. and last pic is cute pic of u hehehee`,
      photos: ["/photos2026/feb8.jpg", "/photos2026/feb9.jpg", "/photos2026/feb10.jpg"]
    }
  ],
  2: [ // March
    {
      text: `back to thailand and omg this time feels so fast loey. rao pai yuu kae 2 month gor glub laew 555555 and glub mar gor gin hitori this time and not nice two meat u.`,
      photos: ["/photos2026/mar1.jpg"]
    },
    {
      text: `my birthday dinner t codaaaaaa. so fckin good, both the meal and the chocolate cake u gave meeee :))`,
      photos: ["/photos2026/mar2.jpg", "/photos2026/mar3.jpg"]
    },
    {
      text: `OMGGGG tokjai makkk. unnee surprise mak loey terrrrr. cant ask for a better present, a ps5 and a shit ton of UNIIIIIIIIIIIIIIII. ruk ter t sood loey naaa, korb khun ter mak2 loey nakaaaaaa. i am so grateful loey naa t mee fan nr bab nee and also ja lor bab nee pai took2 p hai ter hai uni i 555555555.`,
      photos: ["/photos2026/mar4.jpg"]
    },
    {
      text: `also end of the month was our dad's birthday t glai gun mak2 so rai pai celebrate gun t phukalini 5555555. we also went to the goat farm which was very cute tae i asked my mum for the photo tae har mai jur laeww :(, so sorryyy. the birthday was good but t talok kue por i mang pai horm gam por u 5555555555555555555.`,
      photos: []
    }
  ],
  3: [ // April
    {
      text: `u mar pty dai eek laewwwwwwwwwwwwww but this time i mai dai taiy roop whai loeyy. rorb nee purpose kue mar gin dinner wun gerd p i at this hotel but before that, rao pai doo duang gunnnnn. i think it turned out pretty good 5555555, the mor doo said that we can actually marry now and rao gor chaiy cheewit muen taeng gun laewww.`,
      photos: []
    },
    {
      text: `this month gor not that gooddd, arma u kao hosp yer makk, but thankfully, at the end kao gor d kuen yer mak22. most of the time, rao gor cycle around bumrungrad but rao gor dai gin kaow taew siam yur loey.`,
      photos: ["/photos2026/apr1.jpg", "/photos2026/apr2.jpg"]
    },
    {
      text: `omg . nee rao mai mee tarng porm nae!!!`,
      photos: ["/photos2026/apr3.jpg"]
    },
    {
      text: `:((((((((((( so sad to go back to learn but also so sad to go back this time pror mun actually ja pen last time laewwwww. hia makkkkk. jai neung gor yark job tae eek jai gor sad mak loeyy. ja mai dai gord ter and chaiy vela bab nee gub terrr eek suk puk yhai loeyy 😭`,
      photos: ["/photos2026/apr4.jpg", "/photos2026/apr5.jpg"]
    }
  ],
  4: [ // May
    {
      text: `back in London again for the last time and its both very good and very sadddddddd. very good cuz rao ja sed rien jing2 laew this time but very sad because rao ja mai dai cuddle and norn duay gun talord like this laeww until we marry :((((((((`,
      photos: ["/photos2026/may1.jpg", "/photos2026/may2.jpg", "/photos2026/may3.jpg", "/photos2026/may4.jpg", "/photos2026/may5.jpg"]
    },
    {
      text: `finally another trip in Europe and this time pai madrid which is very fucking good and fun and funnyyyyy. probably one of our last trip here anbd hopefully we can come back and pai Barcelona together. also ur phone got snatched by the two siblings, mang hia mak the worst part of this trip`,
      photos: ["/photos2026/may11.jpg", "/photos2026/may10.jpg", "/photos2026/may6.jpg", "/photos2026/may8.jpg", "/photos2026/may9.jpg", "/photos2026/may7.jpg"]
    },
    {
      text: `mai gee wun rao gor pai eek trip, omg ngern mang ja mai luer laeww hahahahaha. but this short paris was very good as well but rorn makkk, hopefully we can come here again and we can eat the handroll again hahhahaa.`,
      photos: ["/photos2026/may14.jpg", "/photos2026/may13.jpg", "/photos2026/may12.jpg"]
    }
  ],
  5: [ // June
    {
      text: `our last month in london and this would probably be our last proper meal. other than that gor narja ramen moto mai gor sung din tai fung or seafood boil mar gin (ps. seafood boil mang tum rueng)`,
      photos: ["/photos2026/jun1.jpg", "/photos2026/jun2.jpg"]
    },
    {
      text: `sao mak loey this month. sao gern. so much memories here in london and in room 111. rorng haiy nhuk makk, i yark hai pen bab nee pai eek narn2 loey jing2 laeww aa (minus going to uni). yark gord terr tum rharn hai ter and norn with ter pai talord pai loeyyyy. so sad to know that this will be the last time in a while 😭😭`,
      photos: ["/photos2026/jun3.jpg", "/photos2026/jun4.jpg", "/photos2026/jun5.jpg", "/photos2026/jun6.jpg", "/photos2026/jun7.jpg"]
    },
    {
      text: `our last moments here in london because of an emergency tee i mang painful makk. this month mang tung painful tung sao t pen last days in london. worst shit that happened is me bleeding in my stomach. jeb laew tolaman mak2222 but atleast u were always there for me, even if u doubted me sometimes hahahhaahha. this month mang nhuk jing2 but one very positive thing is that you lerk pod dai laewwwwwwww. GENG makkkkk cuz ur withdrawal bao gwar i yur loeyyy`,
      photos: ["/photos2026/jun8.jpg", "/photos2026/jun9.jpg", "/photos2026/jun10.jpg"]
    },
    {
      text: `back in Thailand safely and operation went well. Thank you so much babe. unnee i grateful gub u makk2 pror nai England you gor pai har mhor t clinic gub i, chuay i pack korng, chuay i yok korng and doo lae i dee mak22222. t thai you gor mar har i after my operation. i appreciate it mak2 loey na kabb babeee. even my mum said u nr mak2 cuz kao roo war u pen khon teun saiy tae u gor teeun chaow mar. tornnee gor recover yaow2 from this shitty month.`,
      photos: ["/photos2026/jun11.jpg", "/photos2026/jun12.jpg"]
    }
  ],
  6: [ // July
    {
      text: `after that hell of a month, gor recover yaow laew gor pun disseration yaow2222. torn raek gor sao mak t glub england but now gor rs fin makkk, rhaan t rao gin this month mee tae dee2 mai muen london. also found new fav which is muek mun gai, kode aroi`,
      photos: ["/photos2026/jul1.jpg", "/photos2026/jul2.jpg", "/photos2026/jul3.jpg", "/photos2026/jul4.jpg"]
    },
    {
      text: `cutesie photo`,
      photos: ["/photos2026/jul5.jpg", "/photos2026/jul6.jpg"]
    }
  ],
  7: [ // August
    {
      text: `this month gor tong reeb pun presentation and script pror rao ja glai job laew babeeee. song eek kae ngarn diew gor sed laew tae t yark kue presentation ja poh maii 5555555555`,
      photos: ["/photos2026/aug1.jpg", "/photos2026/aug2.jpg"]
    },
    {
      text: `very cute and naruk of you to buy this for my mum for mothers day. torn i hai mae u gor kern judd 55555555555`,
      photos: ["/photos2026/aug3.jpg"]
    },
    {
      text: `another chill and tum ngarn monthhhhh with sood truk`,
      photos: ["/photos2026/aug4.jpg", "/photos2026/aug5.jpg", "/photos2026/aug6.jpg"]
    },
    {
      text: `unnee tar norn arai nia babee`,
      photos: ["/photos2026/aug7.jpg"]
    }
  ],
  8: [ // September
    {
      text: `u pai japan yaow loeyyyyyyy :(((((. unnee bab mai dai jur gun narn makk nai rorb so longgg and i kt u mak loeyyyyyy yuu baan gor mai dai mee arai tum just fuck around and eat 555555555. also very jealous pror u gin tae korng aroi22 and i gin tae lom chat 555555`,
      photos: ["/photos2026/sep1.jpg", "/photos2026/sep2.jpg"]
    },
    {
      text: `my very early anni present . tummai teung dai rew kanard nee 5555555 thank you so muchhh tee dern pai har hai i tung wun loeyyyyy tornnee kue yark dai jud22 hopefully u also liked the early magiela anni present as welll 5555555`,
      photos: ["/photos2026/sep3.jpg", "/photos2026/sep4.jpg"]
    },
    {
      text: `this month rao fit judd kerbbbb. len tung badminton and tornee add pickelball mar laew duayy. lhung2 nee len tae pickleball laewww. time to get fit again 5555555`,
      photos: ["/photos2026/sep5.jpg", "/photos2026/sep6.jpg", "/photos2026/sep7.jpg"]
    },
    {
      text: `parn mar mai gee duen doan eek laa. song glong again maybe cus of moo krajok 555555555. glua mak but hopefully last time mai tong tum laew and job gub this suk tee. thank you again t u mar har i again teung mun ja chaow makkk222 love u ship haiy`,
      photos: ["/photos2026/sep8.jpg", "/photos2026/sep9.jpg", "/photos2026/sep10.jpg"]
    }
  ],
  9: [ // October
    {
      text: `this month was so crazy, rao pai bab so many places and with no breaks loeyy 55555. first trip of the month gor pai macau loeyyyy. this time norn in the same room as everyone loeyyy tae gor chorb makkk. good food laew u gub ter for the whole day, shopping with terrr and cuddle with u. teung ja mai mee arai tum makk tae i gor yark mar talord loeyyy tae grengjaiiii. egg tart was too buss`,
      photos: ["/photos2026/oct1.jpg", "/photos2026/oct2.jpg", "/photos2026/oct3.jpg", "/photos2026/oct4.jpg"]
    },
    {
      text: `right after rao gor pai singapore loeyy puer pai doo f1. my first time but also ur first as wellll 5555555 good thing t afterward u actually liked it. singapore is always the first country t rao pai duay gunn and this time mae u allow hai mar kon diew duay 555555. sanook makk nhuey makk , lets go again next yearrrrr`,
      photos: ["/photos2026/oct5.jpg", "/photos2026/oct6.jpg"]
    },
    {
      text: `Happy anniversary babeeeeeeeeeeeeeeeeeeeeeee. our 4th year together laewww and i gor ruk u mak kuen tookwun. mun pen pai dai ngaii i gor mai roo tae i kid war pror rao mun chai. tar koo uen gor narja buerr gun pai laeww. i ruk u mak2 loey naa. i mai roo ja pood yung ngai tae i ruk u mak and mee kwarm suk mak2 torn i dai yuu gub u, even through the highs and lows, i gor cant imagine life i laew without u laew. even if u arja pood mai d barng now and then, kwarm sai jai, nr , jingjai and kwarm ruk t u hai i mun mak gwar yur t i can look pas that. diew rao ja anniversary gun pai teung suk 80th anniversary loey maii. after our anniversary t rao gin momoji and fat kid buddy, rao gor pai huahin tor loeyyy 55555555. this month is no break`,
      photos: ["/photos2026/oct7.jpg", "/photos2026/oct8.jpg", "/photos2026/oct9.jpg"]
    },
    {
      text: `end of the month, i pai japan and korea yaow loeyy. like almost 10 nightssss. at first, i gor glua war rao ja talor gunn tae u narukk makkk, mai mee bon mai mee ngee ngow loeyyy. naruk sood2222222. bab nee i gor ying kid teung ter kao pai yhai laew yark reeb glub mar har u loeyyyyyy. i sue hai u tem loey hahahahhaa.`,
      photos: ["/photos2026/oct10.jpg", "/photos2026/oct11.jpg", "/photos2026/oct12.jpg"]
    }
  ],
  10: [ // November
    {
      text: `this was the photo just before you came to surprise meee. eek kae mai gee mins i gor narja ork pai laewww but then u came to surprise meeee!!! omg kode tokjai torn t por i yelled ur namee, i was so confused cuz torn raek i gor ngong war tm life mun mai work and you were answering to me bab very weirdly. i swear loey war i never had a thought war u ja marr 55555555. tae torn hen gor d jai makk2222 t u marrrr. naruk kodeeee. ruk u ship haiyyyy`,
      photos: ["/photos2026/nov1.jpg", "/photos2026/nov2.jpg", "/photos2026/nov3.jpg"]
    },
    {
      text: `another month, another macau tripppp 555555. i pai boi jon i kid war por mae u narja ngong laa war tm i mar took krung loeyy :((. regardless, i gor enjoy muen derrmm, food gor aroi ship haiy muen dermm but most importantly, i dai gord , dern len and yuu gub ter tung wun loeyyyyy. also unnee sticker rerm ja pen addict laeww muen pickleball loeyy.`,
      photos: ["/photos2026/nov4.jpg", "/photos2026/nov5.jpg", "/photos2026/nov6.jpg"]
    },
    {
      text: `after macau trip mai narnn rao gor pai hua hin but this time por mae i mar duayyyy. trip nee kode harr, my dad was so beta and that owner of that shop was so fckin weird 5555555. u gor geng makk, tum brochure sa suay and rew makkk. future ceo`,
      photos: ["/photos2026/nov7.jpg", "/photos2026/nov8.jpg", "/photos2026/nov9.jpg"]
    }
  ],
  11: [ // December
    {
      text: `last month of the year and we finally made ittttttt. unnee tua har yark ship paeng ship tae at the end gor har mar dai laew gor kao dai (mai fail muen brighton torn nunnn). i happy makkk t u happy kanard neee 5555555555. i mar gub u pen puen u dai took t bab nee lae because i gor sanook muen gun lae t england u gor mar doo ball with i talord loeyyyy. rm and jhope is the goat!`,
      photos: ["/photos2026/dec1.jpg", "/photos2026/dec2.jpg", "/photos2026/dec3.jpg"]
    },
    {
      text: `gorn wun t build up to ur birthday nee u dai celebrate 3-4 krung loeyyyyyyy!!!!!.`,
      photos: ["/photos2026/dec4.jpg", "/photos2026/dec5.jpg", "/photos2026/dec6.jpg", "/photos2026/dec7.jpg", "/photos2026/dec8.jpg"]
    },
    {
      text: `Happy birthday BABEEEEEEE!! Ur 23 laew which means that according to today, u are getting a lot older than me hahahaa. Kor hai u mee kwarm suk and all wishes come true. I want you and try to make you happy everyday and this is still the beginning for us. I ruk u mak kuen and you gor naruk kuen took wun so i gor yark hai rao pen bab nee laew ruk gun mak kuen pai eek talord pai. good luck to the start of ur working life and hopefully i am successful as well so rao marry gun dai soonnn!! second pic is all 3 piece of ur birthday present, nr makkk but havaianias har kode yarkkkk 555555555555`,
      photos: ["/photos2026/dec9.jpg", "/photos2026/dec10.jpg", "/photos2026/dec11.jpg"]
    }
  ],
};
