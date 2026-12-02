// Har bir kategoriyada 20 tadan ko'p (jami 132 ta) taom va ichimliklar
const defaultMenu = [
    // ==========================================
    // 🇺🇿 MILLIY TAOMLAR (22 ta)
    // ==========================================
    { id: 101, name: "Toshkent To'y Oshi", category: "Milliy taomlar", price: 38000, desc: "Devzira guruch, qo'y go'shti, no'xat, mayiz va maxsus ziravorlar.", image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=500&q=80" },
    { id: 102, name: "Qozon Kabob", category: "Milliy taomlar", price: 55000, desc: "Qizartirib qovurilgan yumshoq qo'y qovurg'asi va kartoshka.", image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=500&q=80" },
    { id: 103, name: "Samarqand Manti (5 dona)", category: "Milliy taomlar", price: 30000, desc: "Yupqa xamir ichida maydalangan go'sht va piyoz, smetana bilan.", image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=500&q=80" },
    { id: 104, name: "Cho'poncha Shashlik", category: "Milliy taomlar", price: 26000, desc: "Ko'mirda pishirilgan barra qo'y go'shti va achchiq-chuchuk salati.", image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=500&q=80" },
    { id: 105, name: "Xorazm Tuhum Barak", category: "Milliy taomlar", price: 34000, desc: "Xorazmcha an'anaviy tuxumli barak, qatiq va ko'katlar bilan.", image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=500&q=80" },
    { id: 106, name: "Farg'ona Choyxona Palovi", category: "Milliy taomlar", price: 36000, desc: "Sariq sabzi, sarimsoq boshchasi va xushbo'y zira bilan damlangan osh.", image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=500&q=80" },
    { id: 107, name: "Qovurma Lag'mon", category: "Milliy taomlar", price: 35000, desc: "Qo'lda cho'zilgan ugra, sabzavotlar va mol go'shti bilan qovurilgan.", image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=500&q=80" },
    { id: 108, name: "Cho'zma Lag'mon", category: "Milliy taomlar", price: 33000, desc: "Issiq va boy qaylasi bilan tortiladigan an'anaviy cho'zma lag'mon.", image: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=500&q=80" },
    { id: 109, name: "Tandir Go'sht (1 kg)", category: "Milliy taomlar", price: 115000, desc: "Tandirning qizigan devorida o'z yog'ida yumshoq pishgan qo'y go'shti.", image: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=500&q=80" },
    { id: 110, name: "Tandir Somsa (3 dona)", category: "Milliy taomlar", price: 27000, desc: "Qarsildoq qatlama xamir, go'sht, dumba va ko'katli somsa.", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500&q=80" },
    { id: 111, name: "Kosa Somsa (2 dona)", category: "Milliy taomlar", price: 24000, desc: "Katta hajmli, shirador go'shtli tandir somsasi.", image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=500&q=80" },
    { id: 112, name: "Mastava", category: "Milliy taomlar", price: 25000, desc: "Guruch, go'sht, sabzavot va qatiq qo'shib tortiladigan issiq sho'rva.", image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=500&q=80" },
    { id: 113, name: "No'xat Sho'rva", category: "Milliy taomlar", price: 28000, desc: "Yumshoq no'xat, qo'y go'shti va ziravorli to'yimli sho'rva.", image: "https://images.unsplash.com/photo-1604152135912-04a022e23696?w=500&q=80" },
    { id: 114, name: "Xonim (4 bo'lak)", category: "Milliy taomlar", price: 26000, desc: "Kartoshka va go'shtli rulet, qizil sous bilan.", image: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=500&q=80" },
    { id: 115, name: "Jiz-Biz", category: "Milliy taomlar", price: 48000, desc: "Jigarrang qovurilgan qo'y go'shti, jigar, buyrak va piyoz.", image: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=500&q=80" },
    { id: 116, name: "Kiyma Kabob (2 six)", category: "Milliy taomlar", price: 32000, desc: "Maxsus ziravorlar qo'shib qiymalangan shirali kabob.", image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500&q=80" },
    { id: 117, name: "Jigar Kabob (2 six)", category: "Milliy taomlar", price: 28000, desc: "Yumshoq pishirilgan qo'y jigari kabobi.", image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=500&q=80" },
    { id: 118, name: "Do'lma (Uzum bargida)", category: "Milliy taomlar", price: 33000, desc: "Yangi uzum bargiga o'ralgan go'sht va guruchli do'lma.", image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=500&q=80" },
    { id: 119, name: "Beshbarmoq", category: "Milliy taomlar", price: 49000, desc: "Yassi xamir, maydalangan go'sht va piyozli chuchvara sousi.", image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=500&q=80" },
    { id: 120, name: "Naryn", category: "Milliy taomlar", price: 42000, desc: "Mayda to'g'ralgan xamir va ot/mol go'shti aralashmasi.", image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=500&q=80" },
    { id: 121, name: "Qovurdoq", category: "Milliy taomlar", price: 46000, desc: "Go'sht, piyoz, pomidor va bulg'or qalampiri qovurdog'i.", image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=500&q=80" },
    { id: 122, name: "Achchiq-Chuchuk Salati", category: "Milliy taomlar", price: 14000, desc: "Pomidor, piyoz va rayhon bilan yangi tayyorlangan salat.", image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500&q=80" },

    // ==========================================
    // 🇯🇵 YAPON TAOMLARI (22 ta)
    // ==========================================
    { id: 201, name: "Filadelfiya Sushi Set", category: "Yapon taomlari", price: 68000, desc: "Losos balig'i, Filadelfiya pishlog'i, avokado va nori (8 dona).", image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500&q=80" },
    { id: 202, name: "Yaponcha Tonkotsu Ramen", category: "Yapon taomlari", price: 46000, desc: "Boy bulyon, ugra, tuxum, go'sht va yashil piyoz.", image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=500&q=80" },
    { id: 203, name: "Issiq Tempura Roll", category: "Yapon taomlari", price: 54000, desc: "Qarsildoq qovurilgan roll, krevetka va unagi sousi.", image: "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=500&q=80" },
    { id: 204, name: "Tovuq Teriyaki & Guruch", category: "Yapon taomlari", price: 42000, desc: "Shirin-sho'r teriyaki sousida pishirilgan tovuq va kunjut.", image: "https://images.unsplash.com/photo-1598514983318-2f64f8f4796c?w=500&q=80" },
    { id: 205, name: "Kaliforniya Roll", category: "Yapon taomlari", price: 52000, desc: "Qisqichbaqa go'shti, avokado, bodring va tobiko ikrasi.", image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=500&q=80" },
    { id: 206, name: "Dragon Roll (Ajdaho)", category: "Yapon taomlari", price: 74000, desc: "Ugor balig'i, avokado va maxsus unagi glazuri bilan.", image: "https://images.unsplash.com/photo-1611143669185-af224c5e3252?w=500&q=80" },
    { id: 207, name: "Losos Nigiri (4 dona)", category: "Yapon taomlari", price: 38000, desc: "Yapon guruchi ustida yangi kesilgan losos bo'laklari.", image: "https://images.unsplash.com/photo-1583623025817-d180a2221d0a?w=500&q=80" },
    { id: 208, name: "Krevetka Tempura (6 dona)", category: "Yapon taomlari", price: 49000, desc: "Yengil xamirda qarsildoq qovurilgan yo'g'on krevetkalar.", image: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=500&q=80" },
    { id: 209, name: "Miso Sho'rvasi", category: "Yapon taomlari", price: 22000, desc: "Miso pastasi, tofu pishlog'i, vakame suv o'ti va ko'k piyoz.", image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=500&q=80" },
    { id: 210, name: "Gyozalar (6 dona)", category: "Yapon taomlari", price: 35000, desc: "Qovurilgan yapon chuchvaralari, soya sousi bilan.", image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=500&q=80" },
    { id: 211, name: "Katsu Don", category: "Yapon taomlari", price: 47000, desc: "Panko qobig'idagi kotlet, tuxum va piyozli guruch bowl.", image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=500&q=80" },
    { id: 212, name: "Udon Sho'rva", category: "Yapon taomlari", price: 40000, desc: "Qalin yapon udon lag'moni va xushbo'y dashi bulyoni.", image: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=500&q=80" },
    { id: 213, name: "Yakisoba", category: "Yapon taomlari", price: 43000, desc: "Qovurilgan ugra, karam, sabzi va yakisoba sousi.", image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500&q=80" },
    { id: 214, name: "Takoyaki (6 dona)", category: "Yapon taomlari", price: 37000, desc: "Osakacha sakkizoyoqli shariklar, bonito va mayo bilan.", image: "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=500&q=80" },
    { id: 215, name: "Spicy Salmon Roll", category: "Yapon taomlari", price: 56000, desc: "Achchiq losos, bodring va kunjut bilan o'ralgan roll.", image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500&q=80" },
    { id: 216, name: "Unagi Donburi", category: "Yapon taomlari", price: 72000, desc: "Grilda pishirilgan ugor balig'i va bug'langan guruch.", image: "https://images.unsplash.com/photo-1598514983318-2f64f8f4796c?w=500&q=80" },
    { id: 217, name: "Edamame Dukkaklari", category: "Yapon taomlari", price: 21000, desc: "Dengiz tuzi sepilgan yosh yapon soya dukkaklari.", image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500&q=80" },
    { id: 218, name: "Chuka Salati", category: "Yapon taomlari", price: 24000, desc: "Dengiz karami, yong'oq sousi va kunjut urug'lari.", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&q=80" },
    { id: 219, name: "Salmon Sashimi (5 bo'lak)", category: "Yapon taomlari", price: 62000, desc: "Sof yangi losos bo'laklari, vasabi va zanjabil bilan.", image: "https://images.unsplash.com/photo-1583623025817-d180a2221d0a?w=500&q=80" },
    { id: 220, name: "Crispy Tuna Roll", category: "Yapon taomlari", price: 55000, desc: "Qarsildoq pishirilgan tunets balig'li maxsus roll.", image: "https://images.unsplash.com/photo-1611143669185-af224c5e3252?w=500&q=80" },
    { id: 221, name: "Chicken Karaage", category: "Yapon taomlari", price: 41000, desc: "Zanjabil va sarimsoqda marinadlangan qarsildoq tovuq.", image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=500&q=80" },
    { id: 222, name: "Imperial Sushi Set (24 dona)", category: "Yapon taomlari", price: 165000, desc: "Katta kompaniya uchun eng sara 24 ta roll va nigiri.", image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=500&q=80" },

    // ==========================================
    // 🇰🇷 KOREYS TAOMLARI (22 ta)
    // ==========================================
    { id: 301, name: "Achchiq Ttokpokki", category: "Koreys taomlari", price: 36000, desc: "Gochujang achchiq sousida pishirilgan guruch tayoqchalari.", image: "https://images.unsplash.com/photo-1635363638580-c2809d049eee?w=500&q=80" },
    { id: 302, name: "Koreyscha Bibimbap", category: "Koreys taomlari", price: 44000, desc: "Guruch, sabzavotlar, mol go'shti, tuxum va achchiq pasta.", image: "https://images.unsplash.com/photo-1553163147-622ab57be1c7?w=500&q=80" },
    { id: 303, name: "Kimchi Jjigae Sho'rvasi", category: "Koreys taomlari", price: 39000, desc: "An'anaviy achchiq kimchi sho'rvasi, tofu va go'sht.", image: "https://images.unsplash.com/photo-1583032015879-e5022cb87c3b?w=500&q=80" },
    { id: 304, name: "Koreyscha Qarsildoq Tovuq", category: "Koreys taomlari", price: 48000, desc: "Asal va sarimsoqli achchiq glazurdagi tovuq qanotlari.", image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=500&q=80" },
    { id: 305, name: "Bulgogi Mol Go'shti", category: "Koreys taomlari", price: 58000, desc: "Shirin-sho'r koreys marinadida qovurilgan yupqa mol go'shti.", image: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=500&q=80" },
    { id: 306, name: "Kimbap (Klassik)", category: "Koreys taomlari", price: 32000, desc: "Nori bargiga o'ralgan koreyscha roll, sabzavot va tuxum.", image: "https://images.unsplash.com/photo-1553163147-622ab57be1c7?w=500&q=80" },
    { id: 307, name: "Japchae (Kraxmal Ugra)", category: "Koreys taomlari", price: 38000, desc: "Shirin kartoshka kraxmalidan tayyorlangan ugra va sabzavotlar.", image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500&q=80" },
    { id: 308, name: "Pishloqli Ttokpokki", category: "Koreys taomlari", price: 42000, desc: "Eritilgan motsarella pishlog'i qo'shilgan achchiq ttokpokki.", image: "https://images.unsplash.com/photo-1635363638580-c2809d049eee?w=500&q=80" },
    { id: 309, name: "Kimchi Bokkeumbap", category: "Koreys taomlari", price: 37000, desc: "Kimchi va go'sht bilan qovurilgan koreyscha guruch, tuxum bilan.", image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=500&q=80" },
    { id: 310, name: "Koreyscha Korndog (Pishloqli)", category: "Koreys taomlari", price: 24000, desc: "Kartoshka qobig'idagi qarsildoq pishloq va sosiskali korndog.", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80" },
    { id: 311, name: "Sundubu Jjigae", category: "Koreys taomlari", price: 40000, desc: "Yumshoq tofu va achchiq bulyonli koreys sho'rvasi.", image: "https://images.unsplash.com/photo-1583032015879-e5022cb87c3b?w=500&q=80" },
    { id: 312, name: "Mandu Koreyscha (6 dona)", category: "Koreys taomlari", price: 34000, desc: "Bug'da pishirilgan yoki qovurilgan koreys chuchvaralari.", image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=500&q=80" },
    { id: 313, name: "Ramyeon (Achchiq Koreys Ugrasi)", category: "Koreys taomlari", price: 31000, desc: "O'ta achchiq va mazali koreys ugrasi tuxum bilan.", image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=500&q=80" },
    { id: 314, name: "Dakgalbi (Achchiq Tovuq)", category: "Koreys taomlari", price: 49000, desc: "Karam, shirin kartoshka va achchiq sousda qovurilgan tovuq.", image: "https://images.unsplash.com/photo-1598514983318-2f64f8f4796c?w=500&q=80" },
    { id: 315, name: "Kimchi Pancake (Kimchijon)", category: "Koreys taomlari", price: 29000, desc: "Kimchi solingan qarsildoq koreyscha quymoq.", image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=500&q=80" },
    { id: 316, name: "Haemul Pajeon", category: "Koreys taomlari", price: 43000, desc: "Dengiz mahsulotlari va ko'k piyozli koreyscha quymoq.", image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=500&q=80" },
    { id: 317, name: "Tuna Kimbap", category: "Koreys taomlari", price: "35000", desc: "Tunets balig'i va kunjut yog'i bilan tayyorlangan kimbap.", image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500&q=80" },
    { id: 318, name: "Galbi (Qovurg'a Kabob)", category: "Koreys taomlari", price: 69000, desc: "Maxsus sousda marinadlangan qisqa mol qovurg'alari.", image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=500&q=80" },
    { id: 319, name: "Bibim Naengmyeon", category: "Koreys taomlari", price: 39000, desc: "Sovuq va achchiq koreyscha grechka ugrasi.", image: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=500&q=80" },
    { id: 320, name: "Honey Butter Chicken", category: "Koreys taomlari", price: 47000, desc: "Asal va sariyog'li shirin-mazali qarsildoq tovuq.", image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=500&q=80" },
    { id: 321, name: "Gyeran Jjim (Bug'langan Tuxum)", category: "Koreys taomlari", price: 23000, desc: "Havo kabi yumshoq bug'langan koreys tuxumi.", image: "https://images.unsplash.com/photo-1604152135912-04a022e23696?w=500&q=80" },
    { id: 322, name: "Seoul Street Combo", category: "Koreys taomlari", price: 79000, desc: "Ttokpokki, Korndog va Qarsildoq tovuq to'plami.", image: "https://images.unsplash.com/photo-1635363638580-c2809d049eee?w=500&q=80" },

    // ==========================================
    // 🍔 FAST FOOD (22 ta)
    // ==========================================
    { id: 401, name: "Double Smash Cheeseburger", category: "Fast Food", price: 36000, desc: "Ikki qavatli mol go'shti kotleti, chedder pishlog'i va maxsus sous.", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80" },
    { id: 402, name: "Pepperoni Pitsa (33 sm)", category: "Fast Food", price: 65000, desc: "Motsarella pishlog'i, dudlangan kolbasa va tomat sousi.", image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&q=80" },
    { id: 403, name: "Tovuqli Lavash + Fri", category: "Fast Food", price: 32000, desc: "Grilda pishgan tovuq, pomidor, bodring, sarimsoqli sous va fri.", image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=500&q=80" },
    { id: 404, name: "Pishloqli Kartoshka Fri", category: "Fast Food", price: 18000, desc: "Qarsildoq kartoshka fri ustida eritilgan chedder pishloq sousi.", image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500&q=80" },
    { id: 405, name: "Classic Beef Burger", category: "Fast Food", price: 31000, desc: "Shirali mol kotleti, aysberg bargi, pomidor va firma sousi.", image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=500&q=80" },
    { id: 406, name: "Crispy Chicken Burger", category: "Fast Food", price: 29000, desc: "Qarsildoq qovurilgan tovuq filesi va kolslou salati.", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80" },
    { id: 407, name: "4 Pishloqli Pitsa (33 sm)", category: "Fast Food", price: 72000, desc: "Motsarella, dorblu, parmesan va chedder pishloqlari.", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&q=80" },
    { id: 408, name: "BBQ Go'shtli Pitsa (33 sm)", category: "Fast Food", price: 76000, desc: "Dudlangan mol go'shti, piyoz va BBQ sousli pitsa.", image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&q=80" },
    { id: 409, name: "Margarita Pitsa (33 sm)", category: "Fast Food", price: 54000, desc: "Klassik italyan pitsasi, motsarella, pomidor va rayhon.", image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&q=80" },
    { id: 410, name: "Mol Go'shtli Lavash", category: "Fast Food", price: 35000, desc: "Shirali mol go'shti va sabzavotli klassik lavash.", image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=500&q=80" },
    { id: 411, name: "Pishloqli Lavash", category: "Fast Food", price: 34000, desc: "Ko'p miqdorda eritilgan pishloq va tovuq go'shtli lavash.", image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=500&q=80" },
    { id: 412, name: "Hot-Dog Klassik", category: "Fast Food", price: 19000, desc: "Yumshoq bulochka, sosiska, gorchitsa va ketchup.", image: "https://images.unsplash.com/photo-1612392062126-2dd15260425b?w=500&q=80" },
    { id: 413, name: "Chili Hot-Dog", category: "Fast Food", price: 23000, desc: "Achchiq xalapenyo, pishloq va maxsus sousli hot-dog.", image: "https://images.unsplash.com/photo-1612392062126-2dd15260425b?w=500&q=80" },
    { id: 414, name: "Tovuq Naggetslar (8 dona)", category: "Fast Food", price: 24000, desc: "Qarsildoq tovuq naggetslari, pishloqli sous bilan.", image: "https://images.unsplash.com/photo-1562967914-608f82629710?w=500&q=80" },
    { id: 415, name: "Strips (5 dona)", category: "Fast Food", price: 28000, desc: "Achchiq-mazali tovuq stripslari.", image: "https://images.unsplash.com/photo-1562967914-608f82629710?w=500&q=80" },
    { id: 416, name: "Club Sandwich + Fri", category: "Fast Food", price: 33000, desc: "Toster nonli sendvich, tovuq, tuxum, pishloq va kartoshka fri.", image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500&q=80" },
    { id: 417, name: "Quesadilla Tovuqli", category: "Fast Food", price: 37000, desc: "Tortilya ichida tovuq, motsarella, makkajo'xori va salsa sousi.", image: "https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?w=500&q=80" },
    { id: 418, name: "Piyoz Halqalari (Onion Rings)", category: "Fast Food", price: 17000, desc: "Tilla rangda qovurilgan qarsildoq piyoz halqalari.", image: "https://images.unsplash.com/photo-1639024471283-03518883512d?w=500&q=80" },
    { id: 419, name: "Kartoshka Fri (Oddiy)", category: "Fast Food", price: 14000, desc: "Issiq va qarsildoq klassik kartoshka fri.", image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500&q=80" },
    { id: 420, name: "Doner Box Tovuqli", category: "Fast Food", price: 30000, desc: "Qutida tovuq go'shti, kartoshka fri, salat va ikki xil sous.", image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=500&q=80" },
    { id: 421, name: "Black Burger", category: "Fast Food", price: 39000, desc: "Qora bulochkali maxsus burger, bekon va chedder pishlog'i.", image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=500&q=80" },
    { id: 422, name: "Mega Fast Food Combo", category: "Fast Food", price: 89000, desc: "Burger, Lavash, 2 ta Fri va 2 ta ichimlikdan iborat to'plam.", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&q=80" },

    // ==========================================
    // 🍰 SHIRINLIKLAR (22 ta)
    // ==========================================
    { id: 501, name: "Qulupnayli Chizkeyk", category: "Shirinliklar", price: 26000, desc: "Yumshoq tvorogli krem va barra qulupnay sousi.", image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500&q=80" },
    { id: 502, name: "Issiq Shokoladli Brauni", category: "Shirinliklar", price: 24000, desc: "Belgiya shokoladidan tayyorlangan brauni muzqaymoq bilan.", image: "https://images.unsplash.com/photo-1564355808539-22fda35bed7e?w=500&q=80" },
    { id: 503, name: "Klassik Tiramisu", category: "Shirinliklar", price: 28000, desc: "Maskarpone pishlog'i, espresso qahvasi va kakao kukuni.", image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500&q=80" },
    { id: 504, name: "Shokoladli Vafli & Banan", category: "Shirinliklar", price: 25000, desc: "Qarsildoq Belgiya vaflisi, Nutella, banan va qulupnay.", image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=500&q=80" },
    { id: 505, name: "San-Sebastyan Chizkeyki", category: "Shirinliklar", price: 32000, desc: "Karamellashgan ustki qobiqli, ichi kremsimon ispan chizkeyki.", image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500&q=80" },
    { id: 506, name: "Medovik (Asalli Tort)", category: "Shirinliklar", price: 22000, desc: "Tabiiy asal va smetanali krem bilan yumshoq qatlamli tort.", image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&q=80" },
    { id: 507, name: "Red Velvet (Qizil Baxmal)", category: "Shirinliklar", price: 27000, desc: "Qizil biskvit va oq pishloqli krem uyg'unligi.", image: "https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?w=500&q=80" },
    { id: 508, name: "Napoleon Torti", category: "Shirinliklar", price: 21000, desc: "Qarsildoq qatlamalar va zavarnoy krem bilan klassik tort.", image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&q=80" },
    { id: 509, name: "Makaronlar To'plami (4 dona)", category: "Shirinliklar", price: 26000, desc: "Fransuzcha bodomli shirinliklar, turli ta'mlarda.", image: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=500&q=80" },
    { id: 510, name: "Pankeyk Asal va Mevalar Bilan", category: "Shirinliklar", price: 23000, desc: "3 dona yumshoq amerika pankeyki, asal va rezavorlar.", image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=500&q=80" },
    { id: 511, name: "Ekler Shokoladli (2 dona)", category: "Shirinliklar", price: 19000, desc: "Zavarnoy krem va shokolad glazurali eklerlar.", image: "https://images.unsplash.com/photo-1612203985729-70726954388c?w=500&q=80" },
    { id: 512, name: "Karamelli Chizkeyk", category: "Shirinliklar", price: 27000, desc: "Shirin-tuzli karamel sousi bilan boyitilgan chizkeyk.", image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500&q=80" },
    { id: 513, name: "Pistali Rulet", category: "Shirinliklar", price: 29000, desc: "Eron pistasi va mayin krem bilan tayyorlangan shirin rulet.", image: "https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?w=500&q=80" },
    { id: 514, name: "Ponchiklar (Donut, 3 dona)", category: "Shirinliklar", price: 20000, desc: "Shokolad, pushti glazur va shakar sepmali donutlar.", image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=500&q=80" },
    { id: 515, name: "Muzqaymoq Assorti (3 sharik)", category: "Shirinliklar", price: 21000, desc: "Vanil, shokolad va qulupnayli muzqaymoq shariklari.", image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=500&q=80" },
    { id: 516, name: "Kruassan Shokoladli", category: "Shirinliklar", price: 18000, desc: "Sariyog'li qatlamali kruassan, eritilgan shokolad ichida.", image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=500&q=80" },
    { id: 517, name: "Panna Kotta", category: "Shirinliklar", price: 23000, desc: "Italyan qaymoqli deserti, mevali sous bilan.", image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500&q=80" },
    { id: 518, name: "Shokoladli Fondan", category: "Shirinliklar", price: 28000, desc: "Kesganda ichidan issiq shokolad oqib chiquvchi desert.", image: "https://images.unsplash.com/photo-1564355808539-22fda35bed7e?w=500&q=80" },
    { id: 519, name: "Mevali Tartaletka", category: "Shirinliklar", price: 22000, desc: "Qarsildoq savat ichida krem va kivi, qulupnay, mandarin.", image: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?w=500&q=80" },
    { id: 520, name: "Karamelli Krepe (Quymoq)", category: "Shirinliklar", price: 24000, desc: "Yupqa fransuz quymog'i, banan va karamel sousi.", image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=500&q=80" },
    { id: 521, name: "Mango Chizkeyk", category: "Shirinliklar", price: 28000, desc: "Tropik mango pyuresi bilan tetiklantiruvchi chizkeyk.", image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500&q=80" },
    { id: 522, name: "Choyxona Chaq-Chaq", category: "Shirinliklar", price: 16000, desc: "Asal va yong'oqli an'anaviy shirin chaq-chaq.", image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=500&q=80" },

    // ==========================================
    // 🥤 ICHIMLIKLAR (24 ta)
    // ==========================================
    { id: 601, name: "Mojito Klassik Limonad", category: "Ichimliklar", price: 16000, desc: "Yangi yalpiz barglari, laym, muz va gazlangan suv.", image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=500&q=80" },
    { id: 602, name: "Muzli Karamel Latte", category: "Ichimliklar", price: 22000, desc: "Tabiiy espresso, sovuq sut, muz va karamel siropi.", image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=500&q=80" },
    { id: 603, name: "Mango-Marakuyya Smuzi", category: "Ichimliklar", price: 24000, desc: "Tropik mango va marakuyya mevalaridan tetiklantiruvchi ichimlik.", image: "https://images.unsplash.com/photo-1546173159-315724a31696?w=500&q=80" },
    { id: 604, name: "Ko'k Choy (Limon va Yalpiz)", category: "Ichimliklar", price: 12000, desc: "Choynakda damlangan xushbo'y ko'k choy, limon va asal bilan.", image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=500&q=80" },
    { id: 605, name: "Qora Choy (Zanjabil & Asal)", category: "Ichimliklar", price: 12000, desc: "Issiq va foydali zanjabilli qora choy choynakda.", image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=500&q=80" },
    { id: 606, name: "Kapuchino", category: "Ichimliklar", price: 19000, desc: "Boy espresso va mayin ko'piklangan sut.", image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=500&q=80" },
    { id: 607, name: "Klassik Latte", category: "Ichimliklar", price: 20000, desc: "Yumshoq sutli qahva, ertalabki yoki tushki kayfiyat uchun.", image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500&q=80" },
    { id: 608, name: "Amerika Kofe (Americano)", category: "Ichimliklar", price: 16000, desc: "Toza va tetiklantiruvchi qora espresso qahva.", image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500&q=80" },
    { id: 609, name: "Matcha Latte", category: "Ichimliklar", price: 25000, desc: "Yaponcha yashil matcha choyi va issiq/sovuq sut.", image: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=500&q=80" },
    { id: 610, name: "Qulupnayli Milkshake", category: "Ichimliklar", price: 23000, desc: "Muzqaymoq va yangi qulupnaydan quyuq sutli kokteyl.", image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=500&q=80" },
    { id: 611, name: "Shokoladli Milkshake", category: "Ichimliklar", price: 23000, desc: "Shokoladli muzqaymoq va kakao bilan quyuq kokteyl.", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500&q=80" },
    { id: 612, name: "Vanilli Milkshake", category: "Ichimliklar", price: 22000, desc: "Klassik vanilli muzqaymoq kokteyli.", image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=500&q=80" },
    { id: 613, name: "Apelsinli Fresh Sharbat", category: "Ichimliklar", price: 21000, desc: "Yangi siqilgan tabiiy apelsin sharbati (300 ml).", image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?w=500&q=80" },
    { id: 614, name: "Olma Fresh Sharbat", category: "Ichimliklar", price: 19000, desc: "Tabiiy qizil/yashil olma sharbati.", image: "https://images.unsplash.com/photo-1568909344668-6f14a07b5600?w=500&q=80" },
    { id: 615, name: "Mavsumiy Mevali Kompot", category: "Ichimliklar", price: 14000, desc: "Uy sharoitida tayyorlangan sovuq mevali kompot (0.5 L).", image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=500&q=80" },
    { id: 616, name: "Klyukva / Rezavor Mors", category: "Ichimliklar", price: 15000, desc: "Nordon-shirin rezavor mevalardan tetiklantiruvchi mors.", image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=500&q=80" },
    { id: 617, name: "Tarvuz-Yalpiz Limonad", category: "Ichimliklar", price: 18000, desc: "Sovuq tarvuz va yalpizli yozgi limonad.", image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=500&q=80" },
    { id: 618, name: "Kivi-Limon Limonad", category: "Ichimliklar", price: 18000, desc: "Kivi va limonli vitaminli limonad.", image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=500&q=80" },
    { id: 619, name: "Ayron (Tuzli / Ko'katli)", category: "Ichimliklar", price: 11000, desc: "Sovuq va tetiklantiruvchi milliy ayron.", image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=500&q=80" },
    { id: 620, name: "Coca-Cola (0.5 L)", category: "Ichimliklar", price: 11000, desc: "Sovuq gazlangan ichimlik.", image: "https://images.unsplash.com/photo-1554866585-cd94860890b7?w=500&q=80" },
    { id: 621, name: "Fanta / Sprite (0.5 L)", category: "Ichimliklar", price: 11000, desc: "Sovuq gazlangan ichimlik.", image: "https://images.unsplash.com/photo-1624517452488-04869289c4ca?w=500&q=80" },
    { id: 622, name: "Ice Tea (Shaftoli / Limon)", category: "Ichimliklar", price: 13000, desc: "Sovutilgan choy ichimligi.", image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=500&q=80" },
    { id: 623, name: "Mineral Suv (Gazli / Gazsiz)", category: "Ichimliklar", price: 8000, desc: "Toza ichimlik suvi (0.5 L).", image: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=500&q=80" },
    { id: 624, name: "Issiq Shokolad (Kakao)", category: "Ichimliklar", price: 21000, desc: "Quyuq va issiq shokolad ichimligi.", image: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=500&q=80" }
];

let menu = JSON.parse(localStorage.getItem('smart_menu_v4')) || defaultMenu;
let orders = JSON.parse(localStorage.getItem('smart_orders_v4')) || [];
let cart = [];
let currentCategory = 'Hammasi';

function saveData() {
    localStorage.setItem('smart_menu_v4', JSON.stringify(menu));
    localStorage.setItem('smart_orders_v4', JSON.stringify(orders));
}

// Menyuni ekranga chiqarish (Qidiruv va Kategoriya bilan)
function renderMenu() {
    const grid = document.getElementById('menuGrid');
    const searchQuery = document.getElementById('searchInput').value.toLowerCase();
    grid.innerHTML = '';

    const filtered = menu.filter(item => {
        const matchCat = currentCategory === 'Hammasi' || item.category === currentCategory;
        const matchSearch = item.name.toLowerCase().includes(searchQuery) ||
                            (item.desc && item.desc.toLowerCase().includes(searchQuery));
        return matchCat && matchSearch;
    });

    if (filtered.length === 0) {
        grid.innerHTML = `<p style="color: var(--text-muted); grid-column: 1/-1; text-align: center; padding: 40px;">Bunday taom topilmadi 😔</p>`;
        return;
    }

    filtered.forEach(item => {
        const imgUrl = item.image || 'https://via.placeholder.com/300x200?text=Taom';
        const inCart = cart.find(c => c.id === item.id);
        const priceNum = Number(item.price) || 0;

        const actionButton = inCart
            ? `<div class="card-qty-box">
                    <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
                    <span style="font-weight: 700; min-width: 18px; text-align: center;">${inCart.qty}</span>
                    <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
               </div>`
            : `<button class="add-btn" onclick="addToCart(${item.id})">+ Qo'shish</button>`;

        grid.innerHTML += `
            <div class="food-card">
                <div class="img-wrapper">
                    <img src="${imgUrl}" alt="${item.name}" class="food-img" loading="lazy">
                    <span class="food-cat-badge">${item.category}</span>
                </div>
                <div class="food-info">
                    <div>
                        <h3 class="food-title">${item.name}</h3>
                        <p class="food-desc">${item.desc || "Yangi tayyorlangan mazali taom."}</p>
                    </div>
                    <div class="food-footer">
                        <div class="food-price">${priceNum.toLocaleString()} so'm</div>
                        ${actionButton}
                    </div>
                </div>
            </div>
        `;
    });
}

function filterMenu(category, btn) {
    currentCategory = category;
    document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderMenu();
}

function addToCart(id) {
    const product = menu.find(item => item.id === id);
    if (!product) return;
    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.qty++;
    } else {
        cart.push({ ...product, price: Number(product.price) || 0, qty: 1 });
    }
    renderCart();
    renderMenu();
}

function changeQty(id, delta) {
    const item = cart.find(i => i.id === id);
    if (!item) return;

    item.qty += delta;
    if (item.qty <= 0) {
        cart = cart.filter(i => i.id !== id);
    }
    renderCart();
    renderMenu();
}

function renderCart() {
    const cartContainer = document.getElementById('cartItems');
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    document.getElementById('cartCount').innerText = `${totalCount} ta`;

    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <div class="empty-cart">
                <span>🍽️</span>
                <p>Hozircha savatcha bo'sh</p>
            </div>`;
        updateBill(0);
        return;
    }

    cartContainer.innerHTML = '';
    let subTotal = 0;

    cart.forEach(item => {
        const lineTotal = (Number(item.price) || 0) * item.qty;
        subTotal += lineTotal;
        cartContainer.innerHTML += `
            <div class="cart-item">
                <div>
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-price">${lineTotal.toLocaleString()} so'm</div>
                </div>
                <div class="qty-controls">
                    <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
                    <span style="font-weight: 700;">${item.qty}</span>
                    <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
                </div>
            </div>
        `;
    });

    updateBill(subTotal);
}

function updateBill(subTotal) {
    const service = Math.round(subTotal * 0.10);
    const total = subTotal + service;

    document.getElementById('subTotal').innerText = subTotal.toLocaleString() + " so'm";
    document.getElementById('serviceFee').innerText = service.toLocaleString() + " so'm";
    document.getElementById('grandTotal').innerText = total.toLocaleString() + " so'm";
}

function placeOrder() {
    if (cart.length === 0) {
        alert("Iltimos, avval menyudan taom tanlang!");
        return;
    }

    const table = document.getElementById('tableNumber').value;
    const subTotal = cart.reduce((sum, item) => sum + (Number(item.price) || 0) * item.qty, 0);
    const total = Math.round(subTotal * 1.10);

    const newOrder = {
        id: Date.now(),
        table: table,
        items: [...cart],
        total: total,
        status: 'Tayyorlanmoqda',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    orders.unshift(newOrder);
    saveData();

    const itemsList = cart.map(i => `• ${i.name} — <b>${i.qty} ta</b>`).join('<br>');
    document.getElementById('receiptDetails').innerHTML = `
        <strong>Joy:</strong> ${table}<br>
        <strong>Vaqt:</strong> ${newOrder.time}<br><br>
        <strong>Buyurtma:</strong><br>${itemsList}<br><br>
        <strong style="color: var(--primary-light);">Jami (10% xizmat bilan): ${total.toLocaleString()} so'm</strong>
    `;
    document.getElementById('receiptModal').style.display = 'flex';

    cart = [];
    renderCart();
    renderMenu();
}

function closeModal() {
    document.getElementById('receiptModal').style.display = 'none';
}

function switchView(view) {
    document.getElementById('clientView').style.display = view === 'client' ? 'block' : 'none';
    document.getElementById('adminView').style.display = view === 'admin' ? 'block' : 'none';
    document.getElementById('btnClient').classList.toggle('active', view === 'client');
    document.getElementById('btnAdmin').classList.toggle('active', view === 'admin');

    if (view === 'admin') renderAdmin();
}

function openAdmin() {
    const pass = prompt("Admin parolini kiriting (Parol: 1234):");
    if (pass === "1234") {
        switchView('admin');
    } else if (pass !== null) {
        alert("Noto'g'ri parol!");
    }
}

function renderAdmin() {
    const ordersTable = document.getElementById('ordersTable');
    ordersTable.innerHTML = '';
    let revenue = 0;

    orders.forEach(order => {
        revenue += order.total;
        const itemsText = order.items.map(i => `${i.name} (${i.qty})`).join(', ');
        const isDone = order.status === 'Topshirildi';

        ordersTable.innerHTML += `
            <tr>
                <td><strong>${order.table}</strong><br><small style="color: var(--text-muted);">${order.time}</small></td>
                <td>${itemsText}</td>
                <td><strong style="color: var(--primary-light);">${order.total.toLocaleString()} so'm</strong></td>
                <td><span class="status-badge ${isDone ? 'status-done' : ''}">${order.status}</span></td>
                <td>
                    ${!isDone
                        ? `<button class="add-btn" style="padding: 6px 10px; font-size: 0.78rem;" onclick="completeOrder(${order.id})">Yakunlash</button>`
                        : '✔️'}
                </td>
            </tr>
        `;
    });

    document.getElementById('statMenuCount').innerText = `${menu.length} xil`;
    document.getElementById('statOrdersCount').innerText = `${orders.length} ta`;
    document.getElementById('totalRevenue').innerText = `${revenue.toLocaleString()} so'm`;

    const adminMenu = document.getElementById('adminMenuTable');
    adminMenu.innerHTML = '';
    menu.forEach(item => {
        adminMenu.innerHTML += `
            <tr>
                <td><img src="${item.image}" alt="${item.name}" class="admin-food-thumb"></td>
                <td><strong>${item.name}</strong></td>
                <td>${item.category}</td>
                <td>${(Number(item.price) || 0).toLocaleString()} so'm</td>
                <td><button class="del-btn" onclick="deleteFood(${item.id})">O'chirish</button></td>
            </tr>
        `;
    });
}

function addFood(e) {
    e.preventDefault();
    const name = document.getElementById('foodName').value;
    const category = document.getElementById('foodCategory').value;
    const price = Number(document.getElementById('foodPrice').value);
    const desc = document.getElementById('foodDesc').value || "Yangi tayyorlangan mazali taom.";
    const image = document.getElementById('foodImage').value || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&q=80';

    menu.unshift({
        id: Date.now(),
        name,
        category,
        price,
        desc,
        image
    });

    saveData();
    renderMenu();
    renderAdmin();
    e.target.reset();
    alert("Yangi taom menyuga qo'shildi!");
}

function deleteFood(id) {
    if (confirm("Rostdan ham bu taomni o'chirmoqchimisiz?")) {
        menu = menu.filter(item => item.id !== id);
        saveData();
        renderMenu();
        renderAdmin();
    }
}

function completeOrder(id) {
    const order = orders.find(o => o.id === id);
    if (order) {
        order.status = 'Topshirildi';
        saveData();
        renderAdmin();
    }
}

// Ishga tushirish
renderMenu();