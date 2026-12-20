(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e={baich_boat:{seats:1,top:6,cruise:6,draughtM:.3,rangeM:1/0,waveM:.6,unlock:1/0,rent:0},banana_raft:{seats:1,top:2.2,cruise:2.2,draughtM:.15,rangeM:1/0,waveM:.4,unlock:0,rent:0},dingi:{seats:3,top:3.2,cruise:3.2,draughtM:.2,rangeM:1/0,waveM:.5,unlock:0,rent:0},engine_nouka:{seats:10,top:7,cruise:13,draughtM:.5,rangeM:12e3,waveM:.9,unlock:0,rent:0},sampan:{seats:6,top:8,cruise:11,draughtM:.4,rangeM:11e3,waveM:1,unlock:2,rent:800},speedboat:{seats:8,top:16,cruise:34,draughtM:.5,rangeM:14e3,waveM:1.2,unlock:4,rent:2200},moon_boat:{seats:8,top:7,cruise:12,draughtM:.4,rangeM:1e4,waveM:2,unlock:5,rent:900},sea_trawler:{seats:16,top:8,cruise:14,draughtM:1.4,rangeM:22e3,waveM:4.2,unlock:3,rent:1800,sea:!0},haor_houseboat:{seats:18,top:5,cruise:9,draughtM:.6,rangeM:16e3,waveM:.9,unlock:8,rent:1500},bulkhead:{seats:4,top:5,cruise:8,draughtM:2,rangeM:24e3,waveM:1.2,unlock:12,rent:2600,cargoT:400},k_type_ferry:{seats:120,top:6,cruise:10,draughtM:1.5,rangeM:24e3,waveM:1.2,unlock:18,rent:4e3,cargoT:200},passenger_launch:{seats:400,top:9,cruise:15,draughtM:1.4,rangeM:3e4,waveM:2,unlock:25,rent:5200},paddle_steamer:{seats:300,top:8,cruise:13,draughtM:1.6,rangeM:3e4,waveM:1.6,unlock:35,rent:5600}},t=`engine_nouka`,n=`sea_trawler`,r={dry:{level:-.3,rain:.05,wave:.7},pre_monsoon:{level:0,rain:.35,wave:1},monsoon:{level:1.8,rain:.75,wave:1.25},cyclone:{level:.8,rain:.55,wave:1.5}},i=.1,a={averageOfCruise:.72,seaAverageOfCruise:.5,dwellS:{board:14,load:16,deliver:12,reach:4,hold:45,escape:25,search:110,alongside:60,attach:20,gates:0},maxJobS:900,maxRescueS:1200,minLegM:900},o={at:e=>Math.min(4.6,1+.85*Math.log(1+e/2.8)),breatherEvery:5,breather:.6,offers:[.6,.9,1.15],maxModifiers:3},s={shooters:4,aimWarnS:.6,bulletMps:26,waveShareOfBoat:.95,slackMin:1.3,slackMax:2,fuelReserve:.12,seaFuelReserve:.2,fuelCanM:2500,maxCans:2},c={stretches:4,types:2,sites:6},l={perRealKm:2,personHome:50,nearMiss:[40,100],streakStart:1,streakCap:3,streakJob:.1,streakNearMiss:.01,failPenalty:.3,boats:3,jobPerMinute:70,heatBonus:.22},u={perRealKm:9,perPerson:14,heatBonus:.25,rescuePerson:260,round:10},d={roundsPerSoldier:30,burst:3,shotGapS:.11,reloadS:1.6,rangeM:60,bulletMps:40,spreadDeg:{steady:2.5,fast:7,hardTurn:11},assistDeg:14,suppress:{nearM:2.5,perRound:.34,holdS:3},gangBoatHull:100,gangBoatHit:12,lookoutGivesUpAfter:3,patrolBacksOffM:40,patrolBacksOffS:8,patrolPenalty:.2,holdFireM:3,scoreStalled:80},f={everyS:20,keepRuns:50,version:1},p=`Thirteen Rivers`,m=1/60,h={viewM:70,cruiseM:110,wideM:160,leanM:26,shadowPx:2048,phoneShadowPx:1024,followPerS:3},g={clearM:120,cruiseAfterS:1.5,slipPerS:2.5,slidePerS:1.6,reverseRatio:.42,rowMps:1.5,maxCurrentMps:1.2,brakePerS:6},_=Object.fromEntries(Object.entries({banana_raft:[50,1],dingi:[80,1],engine_nouka:[70,1.8],sampan:[75,1.6],sea_trawler:[45,3],speedboat:[95,1.2],moon_boat:[60,2],haor_houseboat:[35,3],bulkhead:[18,8],k_type_ferry:[25,6],passenger_launch:[22,6],paddle_steamer:[20,7],baich_boat:[30,4]}).map(([e,[t,n]])=>[e,{turnDegS:t,accel90S:n}])),v={passenger_launch:1.35,paddle_steamer:1.35,k_type_ferry:1.35,bulkhead:1.25,coastal_ship:1.4},y={spawnM:220,dropM:320,invulnerableS:1,reactS:3,closeM:3,minPassMps:3,hullScale:.8,cutS:4,stemsM:33,warningS:5,trackM:100,tagS:1.3,trafficIntervalM:152,launchMps:6,smallMps:2.6,crashLoss:.25,scrapeLoss:.035},b={waterS:900,foodS:1440,dayS:1440,startHour:8,nightLaunchTk:350,towTk:120,moorM:28,fillS:1.6,boardS:3,attachS:5,loadS:4,deliverS:1,boardMps:2,canTk:90,pricesTk:{fuel:240,water:20,food:120,hull:600},emptyFoodRatio:.8,emptyWaterRatio:.5,marketTk:[30,40,70]},x={seenM:150,fastMps:3,hailS:4,warningS:10,aimAfterS:5,freeM:400,beamS:3,beamRadiusM:6,hitLoss:.065,duckS:4,ammo:60,campM:135,holdM:4,escapeM:420,quietS:5,enemyRangeM:80,burstDelayS:3,enemySpeedMps:7,standoffM:24,poolSize:48,transferS:3,graceS:3};function S(e){let{sites:t,links:n,stretches:a}=e,o=e=>e.type===`place`||e.type===`ghat`,s=n.map(e=>e.map(([e,n,r])=>({to:t[e],m:n,depthM:r/10}))),c=t.map((e,t)=>new Map(n[t].map(([e,t,n])=>[e,[t,n/10]])));return{sites:t,stretches:a,isDock:o,byKey:Object.fromEntries(t.map(e=>[e.key,e])),linksFrom:e=>s[e.id],leg(e,t){let n=c[e.id].get(t.id)||c[t.id].get(e.id);return n?{m:n[0],depthM:n[1]}:null},deepEnough:(e,t,n)=>e+r[n].level>=t+i-1e-9}}var C={version:1,scale:{realMetresPerGameMetre:10,cellGameM:8,chunkCells:256,chunkGameM:2048,gutterCells:1},chunksX:29,chunksZ:38,worldM:[59392,77824],projection:{type:`equirectangular`,lon0:87.6,lat0:26.6,degLonPerCell:.0007827533772802145,degLatPerCell:.0007194562909796304,note:`x east, z south. lon = lon0 + (x/8)*degLonPerCell; lat = lat0 - (z/8)*degLatPerCell`},chunkFile:{ext:`.rvc`,encoding:`gzip`,layout:`planar uint8 [R,G,B][258][258], row-major, 1-cell gutter on every side`,planes:{R:`signed distance to shore: metres = (R-128)/2, positive = water, clamped to +-64 m`,G:`water cell: depth at mean level in decimetres. land cell: elevation in game metres * 2`,B:`water cell: waterType id. land cell: biome id. Test R>128 to know which`}},regionFile:{file:`region.rvr`,encoding:`gzip`,width:1856,height:2432,pixelGameM:32,planes:[`country`,`borderDist`,`riverId`,`waterType`,`exposure`,`flowX`,`flowZ`,`flowSpeed`],notes:{borderDist:`game metres / 8 to the nearest other country, clamped at 2040 m`,exposure:`open-sea exposure 0..255, drives wave height`,flowX:`(v-128)/127 unit vector`,flowZ:`(v-128)/127 unit vector`,flowSpeed:`v/80 m/s at mean season`}},countries:{1:`BD`,2:`IN`,3:`MM`},biomes:{1:`paddy`,2:`grove`,3:`hill_forest`,4:`mangrove`,5:`reed_wetland`,6:`sand_char`,7:`grass`,8:`town`,9:`beach`,10:`flood_field`},waterTypes:{1:`city_dark`,2:`silt_brown`,3:`haor_green`,4:`delta_grey_green`,5:`sundarbans_olive`,6:`hill_clear`,7:`estuary`,8:`open_sea`,9:`coral_turquoise`,10:`hooghly`,11:`naf`},openSeaChunks:`every chunk whose letter is s in chunkMap: R=255,G=250,B=8, no file`,chunkMap:`..ww.wwwwwww.wwwww.w..wwwww..,..ww..w.wwwwwwwwwwww.www.....,.ww....wwwwwwwwwwwwwwwwwww...,.ww.....wwwwww.....w.....ww..,www.....wwww..............w..,www....w.ww..............w...,www.......w.............w....,www.w...www....wwww.w.w......,wwwww....wwwwwwwwwwwwwwww....,.w.w.ww..wwwww..wwwwwwwwwww.w,.www.ww..www..w.wwwwwww.wwwww,..ww..wwwwww..w.wwwwww..w..w.,..wwww..wwww..wwwwwww...w..w.,..wwwwww.ww.wwwwwwww.........,wwwww..wwwww.wwwwww.w........,..www...wwwwwwww.w...........,wwwww....w.wwwwwwwwwww.......,...ww....ww.wwww....ww.......,ww.ww....wwwwwwww............,ww..w...wwww.www...ww.ww.....,ww.w..w.wwwwwwwww.ww..ww..w..,.w.w.wwwwwwwwwwwwwwww.ww..w..,.www.wwwwwwwwwwwwwwwwwww..w..,www..wwwwwwwwwwwwwwwwww...w..,wwww.wwwwwwwwwwwwwwswwww..w..,.wwwwwwwwwwwwwwwwwwsww.w..w..,wwwwwwwwwwwwwwwwwssswwww.ww..,wwwwwwwwwwwssssssssswww..w...,sswwwwwssssssssssssswww...w..,ssssssssssssssssssssswww..w.w,ssssssssssssssssssssswwww.w.w,sssssssssssssssssssssswww.w.w,sssssssssssssssssssssswwwwwww,sssssssssssssssssssssswwwwwww,sssssssssssssssssssssssswwwww,sssssssssssssssssssssssswwwww,ssssssssssssssssssssssssswwww,sssssssssssssssssssssssssswww`.split(`,`)},w=JSON.parse(`[{"key":"sadarghat","en":"Sadarghat, Dhaka","bn":"সদরঘাট","lon":90.411,"lat":23.7055,"kind":"port","country":"BD","x":28729.4,"z":32185.4,"mooring":[28752.0,32208.0],"fuel":true,"food":true,"water":true,"boats":true,"repair":true,"note":"Wall of white launches, hundreds of dingis, near-black water"},{"key":"narayanganj","en":"Narayanganj","bn":"নারায়ণগঞ্জ","lon":90.5056,"lat":23.6167,"kind":"port","country":"BD","x":29696.2,"z":33172.8,"mooring":[29712.0,33200.0],"fuel":true,"food":true,"water":true,"boats":false,"repair":true,"note":"River port town of jute, cement and oil depots"},{"key":"daudkandi","en":"Daudkandi","bn":"দাউদকান্দি","lon":90.7152,"lat":23.5373,"kind":"ghat","country":"BD","x":31838.4,"z":34055.7,"mooring":[31824.0,34064.0],"fuel":true,"food":true,"water":true,"boats":false,"repair":false,"note":"Mouth of the Gumti route toward Tripura"},{"key":"chandpur","en":"Chandpur","bn":"চাঁদপুর","lon":90.6486,"lat":23.2332,"kind":"port","country":"BD","x":31157.7,"z":37437.2,"mooring":[31152.0,37456.0],"fuel":true,"food":true,"water":true,"boats":true,"repair":true,"note":"Padma and Meghna meet in two colours, hilsa market, whirlpool"},{"key":"mawa","en":"Mawa","bn":"মাওয়া","lon":90.2537,"lat":23.47,"kind":"ghat","country":"BD","x":27121.7,"z":34804.1,"mooring":[27152.0,34832.0],"fuel":true,"food":true,"water":true,"boats":false,"repair":false,"note":"Hilsa stalls under the Padma Bridge"},{"key":"paturia","en":"Paturia","bn":"পাটুরিয়া","lon":89.809,"lat":23.7893,"kind":"ghat","country":"BD","x":22576.7,"z":31253.6,"mooring":[22576.0,31280.0],"fuel":true,"food":true,"water":true,"boats":false,"repair":false,"note":"Main ro-ro ferry ghat"},{"key":"daulatdia","en":"Daulatdia","bn":"দৌলতদিয়া","lon":89.7873,"lat":23.7698,"kind":"ghat","country":"BD","x":22354.9,"z":31470.4,"mooring":[22384.0,31472.0],"fuel":true,"food":true,"water":true,"boats":true,"repair":false,"note":"Ferry queues, trucks and a fish market"},{"key":"aricha","en":"Aricha","bn":"আরিচা","lon":89.785,"lat":23.84,"kind":"ghat","country":"BD","x":22331.4,"z":30689.8,"mooring":[22256.0,30704.0],"fuel":true,"food":true,"water":true,"boats":false,"repair":false,"note":"Old ferry port where Padma and Jamuna join"},{"key":"rajshahi","en":"Rajshahi","bn":"রাজশাহী","lon":88.5921,"lat":24.36,"kind":"port","country":"BD","x":10139.6,"z":24907.7,"mooring":[10160.0,24912.0],"fuel":true,"food":true,"water":true,"boats":false,"repair":true,"note":"Embankment city facing empty chars and the border"},{"key":"godagari","en":"Godagari","bn":"গোদাগাড়ী","lon":88.3331,"lat":24.4598,"kind":"ghat","country":"BD","x":7492.5,"z":23798.0,"mooring":[7504.0,23824.0],"fuel":true,"food":true,"water":true,"boats":false,"repair":false,"note":"Border river port"},{"key":"sirajganj","en":"Sirajganj","bn":"সিরাজগঞ্জ","lon":89.72,"lat":24.4572,"kind":"port","country":"BD","x":21667.1,"z":23826.9,"mooring":[21680.0,23856.0],"fuel":true,"food":true,"water":true,"boats":false,"repair":true,"note":"Hard-point embankment, Jamuna Bridge to the south"},{"key":"bahadurabad","en":"Bahadurabad","bn":"বাহাদুরাবাদ","lon":89.72,"lat":25.1662,"kind":"ghat","country":"BD","x":21667.1,"z":15943.2,"mooring":[21680.0,15952.0],"fuel":false,"food":true,"water":true,"boats":false,"repair":false,"note":"Old rail-ferry ghat among shifting chars"},{"key":"chilmari","en":"Chilmari","bn":"চিলমারী","lon":89.7,"lat":25.5563,"kind":"port","country":"BD","x":21462.7,"z":11605.4,"mooring":[21488.0,11632.0],"fuel":true,"food":true,"water":true,"boats":true,"repair":false,"note":"Historic northern river port in char country"},{"key":"bhairab","en":"Bhairab Bazar","bn":"ভৈরব বাজার","lon":90.9849,"lat":24.0441,"kind":"port","country":"BD","x":34594.8,"z":28420.4,"mooring":[34608.0,28432.0],"fuel":true,"food":true,"water":true,"boats":true,"repair":true,"note":"Twin bridges and the dried-fish trade"},{"key":"ashuganj","en":"Ashuganj","bn":"আশুগঞ্জ","lon":91.005,"lat":24.0369,"kind":"port","country":"BD","x":34800.2,"z":28500.4,"mooring":[34832.0,28496.0],"fuel":true,"food":true,"water":true,"boats":false,"repair":false,"note":"Power station, silo and transit port"},{"key":"sunamganj","en":"Sunamganj","bn":"সুনামগঞ্জ","lon":91.3986,"lat":25.07,"kind":"port","country":"BD","x":38823.0,"z":17012.8,"mooring":[38832.0,17008.0],"fuel":true,"food":true,"water":true,"boats":true,"repair":false,"note":"Gateway to the haors"},{"key":"tanguar","en":"Tanguar Haor","bn":"টাঙ্গুয়ার হাওর","lon":91.0549,"lat":25.1484,"kind":"wonder","country":"BD","x":35310.2,"z":16141.1,"mooring":[35312.0,16144.0],"fuel":false,"food":true,"water":true,"boats":false,"repair":false,"note":"Mirror-flat water under the Meghalaya hills"},{"key":"hakaluki","en":"Hakaluki Haor","bn":"হাকালুকি হাওর","lon":92.068,"lat":24.6602,"kind":"wonder","country":"BD","x":45664.4,"z":21569.6,"mooring":[45680.0,21584.0],"fuel":false,"food":false,"water":true,"boats":false,"repair":false,"note":"Largest haor, winter birds"},{"key":"chhatak","en":"Chhatak","bn":"ছাতক","lon":91.6618,"lat":25.0337,"kind":"ghat","country":"BD","x":41512.9,"z":17416.5,"mooring":[41520.0,17424.0],"fuel":true,"food":true,"water":true,"boats":false,"repair":false,"note":"Cement works, stone and limestone boats"},{"key":"sylhet","en":"Sylhet","bn":"সিলেট","lon":91.8681,"lat":24.8874,"kind":"port","country":"BD","x":43621.4,"z":19043.3,"mooring":[43632.0,19056.0],"fuel":true,"food":true,"water":true,"boats":false,"repair":true,"note":"Red iron Keane Bridge and the clock tower"},{"key":"zakiganj","en":"Zakiganj","bn":"জকিগঞ্জ","lon":92.3699,"lat":24.8775,"kind":"border","country":"BD","x":48750.0,"z":19153.4,"mooring":[48752.0,19184.0],"fuel":true,"food":true,"water":true,"boats":false,"repair":false,"note":"Town bank facing India across the Kushiyara"},{"key":"barishal","en":"Barishal","bn":"বরিশাল","lon":90.3735,"lat":22.7015,"kind":"port","country":"BD","x":28346.1,"z":43349.4,"mooring":[28368.0,43376.0],"fuel":true,"food":true,"water":true,"boats":true,"repair":true,"note":"Second launch city, river markets"},{"key":"jhalokathi","en":"Jhalokathi","bn":"ঝালকাঠি","lon":90.199,"lat":22.6426,"kind":"ghat","country":"BD","x":26562.6,"z":44004.3,"mooring":[26576.0,44048.0],"fuel":true,"food":true,"water":true,"boats":false,"repair":false,"note":"Canal town near the guava markets"},{"key":"bhimruli","en":"Bhimruli floating market","bn":"ভীমরুলি ভাসমান বাজার","lon":90.164,"lat":22.7037,"kind":"market","country":"BD","x":26204.9,"z":43324.9,"mooring":[26224.0,43152.0],"fuel":false,"food":true,"water":true,"boats":true,"repair":false,"note":"Floating guava market, mid-July to mid-September"},{"key":"swarupkathi","en":"Swarupkathi","bn":"স্বরূপকাঠি","lon":90.1014,"lat":22.7473,"kind":"market","country":"BD","x":25565.1,"z":42840.1,"mooring":[25552.0,42864.0],"fuel":false,"food":true,"water":true,"boats":true,"repair":true,"note":"Timber rafts and boat builders"},{"key":"hizla","en":"Hizla","bn":"হিজলা","lon":90.5,"lat":22.91,"kind":"ghat","country":"BD","x":29639.0,"z":41031.0,"mooring":[29808.0,40976.0],"fuel":false,"food":true,"water":true,"boats":false,"repair":false,"note":"Shoals where vessels wait for the tide"},{"key":"bhola","en":"Bhola","bn":"ভোলা","lon":90.6066,"lat":22.6786,"kind":"ghat","country":"BD","x":30728.5,"z":43604.0,"mooring":[30736.0,43600.0],"fuel":true,"food":true,"water":true,"boats":true,"repair":false,"note":"Biggest island, eroding east bank, buffalo"},{"key":"monpura","en":"Monpura","bn":"মনপুরা","lon":90.9575,"lat":22.2007,"kind":"island","country":"BD","x":34314.8,"z":48918.1,"mooring":[34480.0,49040.0],"fuel":false,"food":true,"water":true,"boats":false,"repair":false,"note":"Quiet island with a deer forest"},{"key":"hatiya","en":"Hatiya","bn":"হাতিয়া","lon":91.1405,"lat":22.35,"kind":"island","country":"BD","x":36185.1,"z":47257.9,"mooring":[36272.0,47280.0],"fuel":true,"food":true,"water":true,"boats":false,"repair":false,"note":"Mudflats and sea trucks"},{"key":"nijhum","en":"Nijhum Dwip","bn":"নিঝুম দ্বীপ","lon":90.9751,"lat":22.0426,"kind":"island","country":"BD","x":34494.6,"z":50676.0,"mooring":[34480.0,50736.0],"fuel":false,"food":false,"water":true,"boats":false,"repair":false,"note":"Spotted deer, mangrove and beach"},{"key":"sandwip","en":"Sandwip","bn":"সন্দ্বীপ","lon":91.4675,"lat":22.4859,"kind":"island","country":"BD","x":39527.1,"z":45746.8,"mooring":[39216.0,45904.0],"fuel":true,"food":true,"water":true,"boats":false,"repair":false,"note":"Strong-tide crossing"},{"key":"patuakhali","en":"Patuakhali","bn":"পটুয়াখালী","lon":90.3311,"lat":22.359,"kind":"port","country":"BD","x":27912.8,"z":47157.8,"mooring":[27920.0,47120.0],"fuel":true,"food":true,"water":true,"boats":false,"repair":false,"note":"Delta town with a launch terminal"},{"key":"kuakata","en":"Kuakata","bn":"কুয়াকাটা","lon":90.1226,"lat":21.8131,"kind":"island","country":"BD","x":25781.8,"z":53228.0,"mooring":[25808.0,53264.0],"fuel":true,"food":true,"water":true,"boats":true,"repair":false,"note":"Beach with sunrise and sunset over the sea"},{"key":"payra","en":"Payra Port","bn":"পায়রা বন্দর","lon":90.2777,"lat":21.9888,"kind":"port","country":"BD","x":27367.0,"z":51274.3,"mooring":[27376.0,51280.0],"fuel":true,"food":false,"water":true,"boats":false,"repair":true,"note":"New deep-water port"},{"key":"khulna","en":"Khulna","bn":"খুলনা","lon":89.5638,"lat":22.8172,"kind":"port","country":"BD","x":20070.7,"z":42062.9,"mooring":[20080.0,42064.0],"fuel":true,"food":true,"water":true,"boats":true,"repair":true,"note":"Shipyards, jute mills and shrimp plants"},{"key":"mongla","en":"Mongla","bn":"মোংলা","lon":89.5919,"lat":22.491,"kind":"port","country":"BD","x":20357.9,"z":45690.1,"mooring":[20368.0,45712.0],"fuel":true,"food":true,"water":true,"boats":false,"repair":true,"note":"Seaport and gate to the Sundarbans"},{"key":"angtihara","en":"Angtihara","bn":"আংটিহারা","lon":89.3402,"lat":22.2197,"kind":"border","country":"BD","x":17785.4,"z":48706.8,"mooring":[17808.0,48720.0],"fuel":false,"food":true,"water":true,"boats":false,"repair":false,"note":"Remote customs post on the India cargo route"},{"key":"hiron","en":"Hiron Point","bn":"হিরণ পয়েন্ট","lon":89.4647,"lat":21.815,"kind":"wonder","country":"BD","x":19057.9,"z":53206.8,"mooring":[19088.0,53232.0],"fuel":false,"food":false,"water":true,"boats":false,"repair":false,"note":"Forest station, tiger country, sea beyond"},{"key":"dublar","en":"Dublar Char","bn":"দুবলার চর","lon":89.5732,"lat":21.7834,"kind":"island","country":"BD","x":20166.8,"z":53558.2,"mooring":[20304.0,53680.0],"fuel":false,"food":true,"water":true,"boats":false,"repair":false,"note":"Seasonal dried-fish camp"},{"key":"chattogram","en":"Chattogram","bn":"চট্টগ্রাম","lon":91.8308,"lat":22.3247,"kind":"port","country":"BD","x":43240.2,"z":47539.2,"mooring":[43248.0,47568.0],"fuel":true,"food":true,"water":true,"boats":true,"repair":true,"note":"Container cranes, sampans, ships at anchor"},{"key":"kaptai","en":"Kaptai","bn":"কাপ্তাই","lon":92.22,"lat":22.4941,"kind":"ghat","country":"BD","x":47217.9,"z":45655.6,"mooring":[47216.0,45680.0],"fuel":false,"food":true,"water":true,"boats":true,"repair":false,"note":"Dam portage between river and lake"},{"key":"rangamati","en":"Rangamati","bn":"রাঙ্গামাটি","lon":92.19,"lat":22.645,"kind":"lake","country":"BD","x":46911.3,"z":43977.7,"mooring":[46928.0,43984.0],"fuel":true,"food":true,"water":true,"boats":true,"repair":false,"note":"Lake town among drowned hills"},{"key":"kutubdia","en":"Kutubdia","bn":"কুতুবদিয়া","lon":91.852,"lat":21.8172,"kind":"island","country":"BD","x":43456.9,"z":53182.4,"mooring":[43408.0,53136.0],"fuel":false,"food":true,"water":true,"boats":false,"repair":false,"note":"Salt pans and a lighthouse"},{"key":"maheshkhali","en":"Maheshkhali","bn":"মহেশখালী","lon":91.9786,"lat":21.5171,"kind":"island","country":"BD","x":44750.7,"z":56519.3,"mooring":[44752.0,56528.0],"fuel":false,"food":true,"water":true,"boats":false,"repair":false,"note":"Hill island with a long jetty"},{"key":"coxsbazar","en":"Cox's Bazar","bn":"কক্সবাজার","lon":91.967,"lat":21.4655,"kind":"port","country":"BD","x":44632.2,"z":57093.1,"mooring":[44656.0,57104.0],"fuel":true,"food":true,"water":true,"boats":true,"repair":true,"note":"Fishing fleet, moon boats and the long beach"},{"key":"teknaf","en":"Teknaf","bn":"টেকনাফ","lon":92.2987,"lat":20.8685,"kind":"border","country":"BD","x":48022.3,"z":63731.5,"mooring":[48080.0,63760.0],"fuel":true,"food":true,"water":true,"boats":false,"repair":false,"note":"Naf-side town of wooden trawlers"},{"key":"shahporir","en":"Shah Porir Dwip","bn":"শাহপরীর দ্বীপ","lon":92.336,"lat":20.768,"kind":"border","country":"BD","x":48403.5,"z":64849.0,"mooring":[48432.0,64880.0],"fuel":false,"food":true,"water":true,"boats":false,"repair":false,"note":"Southern tip of the mainland"},{"key":"saintmartin","en":"Saint Martin's","bn":"সেন্ট মার্টিন","lon":92.327,"lat":20.6113,"kind":"island","country":"BD","x":48311.5,"z":66591.4,"mooring":[48368.0,66608.0],"fuel":true,"food":true,"water":true,"boats":false,"repair":false,"note":"Coral-fringed island in clear blue water"},{"key":"kolkata","en":"Kolkata","bn":"কলকাতা","lon":88.3408,"lat":22.5681,"kind":"port","country":"IN","x":7571.2,"z":44832.7,"mooring":[7600.0,44848.0],"fuel":true,"food":true,"water":true,"boats":false,"repair":true,"note":"Howrah Bridge, bathing ghats, wooden ferries"},{"key":"haldia","en":"Haldia","bn":"হলদিয়া","lon":88.07,"lat":22.03,"kind":"port","country":"IN","x":4803.6,"z":50816.2,"mooring":[4848.0,50832.0],"fuel":true,"food":false,"water":true,"boats":false,"repair":true,"note":"Oil jetties on a wide brown estuary"},{"key":"sagar","en":"Sagar Island","bn":"সাগর দ্বীপ","lon":88.1217,"lat":21.7562,"kind":"island","country":"IN","x":5331.9,"z":53860.7,"mooring":[5840.0,53872.0],"fuel":false,"food":true,"water":true,"boats":false,"repair":false,"note":"Pilgrim beach at the river mouth"},{"key":"namkhana","en":"Namkhana","bn":"নামখানা","lon":88.2343,"lat":21.7585,"kind":"ghat","country":"IN","x":6482.8,"z":53835.1,"mooring":[6512.0,53840.0],"fuel":true,"food":true,"water":true,"boats":false,"repair":false,"note":"Fishing harbour"},{"key":"gosaba","en":"Gosaba","bn":"গোসাবা","lon":88.8147,"lat":22.1691,"kind":"ghat","country":"IN","x":12414.6,"z":49269.4,"mooring":[12464.0,49264.0],"fuel":false,"food":true,"water":true,"boats":false,"repair":false,"note":"Embankment island at the forest edge"},{"key":"hemnagar","en":"Hemnagar","bn":"হেমনগর","lon":88.98,"lat":22.19,"kind":"border","country":"IN","x":14104.1,"z":49037.0,"mooring":[14128.0,49040.0],"fuel":false,"food":false,"water":true,"boats":false,"repair":false,"note":"Check post on the cargo route"},{"key":"farakka","en":"Farakka Barrage","bn":"ফারাক্কা বাঁধ","lon":87.9336,"lat":24.8048,"kind":"wonder","country":"IN","x":3409.5,"z":19961.7,"mooring":[3440.0,19984.0],"fuel":false,"food":false,"water":true,"boats":false,"repair":false,"note":"Long gated barrage at the map edge"},{"key":"maia","en":"Maia","bn":"মায়া","lon":88.25,"lat":24.42,"kind":"border","country":"IN","x":6643.2,"z":24240.5,"mooring":[6800.0,23984.0],"fuel":false,"food":true,"water":true,"boats":false,"repair":false,"note":"Stone barges and char fields"},{"key":"dhubri","en":"Dhubri","bn":"ধুবড়ি","lon":89.96,"lat":26.0189,"kind":"border","country":"IN","x":24120.0,"z":6461.5,"mooring":[24144.0,6512.0],"fuel":true,"food":true,"water":true,"boats":true,"repair":false,"note":"Assam river port with big country ferries"},{"key":"jogighopa","en":"Jogighopa","bn":"যোগীঘোপা","lon":90.5731,"lat":26.2223,"kind":"ghat","country":"IN","x":30386.1,"z":4199.8,"mooring":[30416.0,4208.0],"fuel":true,"food":true,"water":true,"boats":false,"repair":false,"note":"Rail-road bridge and river terminal"},{"key":"guwahati","en":"Guwahati","bn":"গুয়াহাটি","lon":91.7451,"lat":26.1966,"kind":"port","country":"IN","x":42364.3,"z":4485.6,"mooring":[42384.0,4496.0],"fuel":true,"food":true,"water":true,"boats":false,"repair":true,"note":"Hills on the river and a temple island"},{"key":"karimganj","en":"Karimganj","bn":"করিমগঞ্জ","lon":92.355,"lat":24.868,"kind":"border","country":"IN","x":48597.7,"z":19259.0,"mooring":[48688.0,19216.0],"fuel":true,"food":true,"water":true,"boats":false,"repair":false,"note":"Ghats facing Zakiganj, also named Sribhumi"},{"key":"sonamura","en":"Sonamura","bn":"সোনামুড়া","lon":91.2653,"lat":23.4758,"kind":"border","country":"IN","x":37460.6,"z":34739.6,"mooring":[37552.0,34736.0],"fuel":false,"food":true,"water":true,"boats":false,"repair":false,"note":"Small jetty on the Gumti"},{"key":"maungdaw","en":"Maungdaw","bn":"মংডু","lon":92.3661,"lat":20.8269,"kind":"border","country":"MM","x":48711.1,"z":64194.0,"mooring":[48656.0,64240.0],"fuel":false,"food":true,"water":true,"boats":false,"repair":false,"note":"Low town across the Naf with hills behind"},{"key":"sittwe","en":"Sittwe","bn":"সিতওয়ে","lon":92.8971,"lat":20.1392,"kind":"port","country":"MM","x":54138.1,"z":71840.9,"mooring":[54192.0,71888.0],"fuel":true,"food":true,"water":true,"boats":false,"repair":false,"note":"Harbour at the Kaladan mouth"}]`),T=JSON.parse(`[{"id":1,"key":"padma","en":"Padma","bn":"পদ্মা","waterType":2,"flow":2.2,"biwtaClass":2,"lines":[[[4445.7,21718.8],[4663.9,21728.2],[5207.7,22397.8],[5657.7,22493.7],[5723.0,23165.0],[5898.5,23443.0],[5964.0,23927.7],[6102.9,23950.0],[6330.7,23853.2],[6712.9,23510.0],[7086.2,23348.0],[7166.9,23398.3],[7453.8,24029.0],[8410.8,25006.9],[8678.8,25029.0],[9196.4,24872.0],[9677.5,24955.1],[9916.3,24913.1],[10624.6,25095.7],[10997.7,25119.0],[11291.1,25349.9],[11608.3,25874.4],[11644.4,26494.5],[11706.8,26611.4]],[[22222.0,31225.8],[22692.8,31481.0],[23049.8,31959.7],[23146.5,32129.7],[23089.3,32564.9],[23258.1,32907.9],[23599.6,33011.8],[24031.6,33479.4],[25036.1,33759.2],[25501.7,34360.1],[26045.5,34880.0],[26909.5,34910.7],[27377.1,35046.4],[27762.0,35003.2],[28032.6,35079.3],[28295.8,35575.5],[28243.8,35658.6],[28776.3,36320.9],[29060.5,36445.3],[29701.8,36486.6],[30334.7,36726.3],[30881.7,37148.4],[30947.0,37452.7]],[[17990.1,30039.0],[18277.2,30126.8],[18590.5,30352.9],[18988.3,30398.3],[19389.6,30723.1],[19575.1,30739.7],[19753.2,30882.8],[20259.8,31061.8],[21039.7,31213.8],[21186.5,31298.4],[21959.8,31129.2],[22222.0,31225.8]],[[13469.7,27688.4],[13603.1,27485.8],[14028.0,27141.5],[14310.5,27072.3],[14570.2,27302.2],[14544.7,27867.9]],[[12264.5,27283.0],[12587.9,27596.8],[12909.2,27771.9],[13333.8,27763.6],[13469.7,27688.4]],[[16111.9,29634.4],[17113.6,29767.7],[17990.1,30039.0]]]},{"id":2,"key":"jamuna","en":"Jamuna","bn":"যমুনা","waterType":2,"flow":2.4,"biwtaClass":2,"lines":[[[21267.1,15572.4],[21643.2,15845.3],[21816.8,16142.4],[21799.4,16290.2],[21490.6,16435.0],[21403.3,16613.8],[21439.2,16745.4],[21640.7,16917.7],[21763.0,17138.3],[21704.9,17369.4],[21500.6,17566.0],[21464.7,17821.3],[21146.5,17833.6],[20942.1,18213.8],[20784.4,18149.1],[20726.0,18196.7],[20568.1,18577.0],[20396.6,19302.9],[20398.9,19882.3],[20663.8,20329.0],[20763.8,20629.2],[20691.0,20865.5],[20758.9,21152.5],[21053.9,21580.6],[21107.2,21866.7],[21038.8,22132.2],[21155.9,22679.0],[21787.3,23443.7],[21925.7,24181.9],[22162.5,24266.7],[22484.0,24746.9],[22487.9,25186.4],[22197.1,25492.9],[22194.7,25816.5],[22035.3,26178.1],[21857.9,26438.1],[21489.3,26611.3],[21438.8,26821.4],[21615.6,27081.7],[21173.9,27488.3],[21242.3,27942.0],[21036.6,28173.1],[21007.5,28479.2],[21159.4,29222.3],[21032.6,29601.2],[21045.8,29972.9],[21332.2,30401.0],[21723.8,30536.9],[21902.2,30670.8],[22058.4,30837.8],[22222.0,31225.8]],[[23625.6,8347.4],[23551.0,8707.8],[23106.5,8902.8],[23169.8,9189.1],[23084.7,9655.1],[22198.5,9706.9],[21929.6,9909.4],[21908.3,10292.0],[22074.6,10776.2],[21789.4,11042.0],[21712.7,11198.0],[21893.4,11612.2],[22018.9,11737.4],[21865.9,12358.8],[21902.0,12852.7],[21582.2,13197.6],[21626.0,13477.7],[21569.4,13586.4],[21261.2,13937.3],[21088.9,13955.0],[21112.8,14322.7],[21039.6,14471.4],[21172.9,14779.8],[21018.8,15087.6],[21045.0,15316.9],[21267.1,15572.4]],[[20763.8,20629.2],[21145.8,20827.8],[21184.8,21087.5],[21394.9,21314.3],[21560.1,21786.3],[21632.9,21839.2],[21661.6,22113.6],[21774.3,22123.7],[21812.2,22204.5],[21905.3,22155.3],[21957.2,22199.1],[21998.4,22352.0],[21845.6,22388.6],[21829.3,22529.1],[22104.8,22698.5],[22111.6,22771.2],[21981.6,22995.8],[22056.5,23168.2],[21872.5,23288.0],[21930.5,23387.1],[22102.9,23455.4],[22030.4,23749.6],[22162.5,24266.7]],[[22049.9,24524.5],[21938.0,24701.5],[21686.0,24686.5],[21745.6,25081.4],[21621.0,25210.0],[21671.5,25574.9],[21512.7,25862.4],[21621.4,26362.0]],[[22799.0,8341.1],[22450.2,8397.5],[22356.7,8592.2],[22386.8,8721.5],[21961.5,9102.2]],[[21952.6,25402.7],[21753.7,25518.6],[21695.2,25818.3],[21513.3,26045.8]]]},{"id":3,"key":"brahmaputra","en":"Brahmaputra","bn":"ব্রহ্মপুত্র","waterType":2,"flow":2.4,"biwtaClass":2,"lines":[[[60277.7,-1457.2],[59982.9,-1820.3],[59515.8,-1781.5],[59281.5,-1830.5],[59035.1,-1671.2],[58693.8,-1694.9],[58388.6,-1616.6],[58272.0,-1504.0],[58250.0,-1257.7],[58085.4,-899.1],[57673.6,-900.0],[57170.8,-472.6],[56912.0,-617.2],[56567.9,-637.7],[56213.9,-813.5],[55907.8,-452.7],[55349.0,-520.9],[55128.0,-313.1],[54363.1,-188.8],[54014.0,-208.4],[53590.9,-33.1],[52831.8,-153.9],[52582.5,47.4],[52391.3,45.0],[52251.0,220.4],[51952.0,136.1],[51451.9,285.2],[51273.7,270.1],[50764.0,27.6]],[[50764.0,27.6],[50469.0,215.5],[50206.8,118.4],[49970.5,139.1],[49497.5,549.1],[49050.5,721.8],[48727.1,749.9],[48529.0,1043.5],[48508.5,1185.7],[48309.8,1260.4],[48180.8,1492.5],[47311.2,1697.4],[47227.4,1875.6],[46925.7,1902.5],[46843.5,2116.2],[46445.2,2316.9],[46447.0,2750.4],[46308.3,2923.2],[45720.7,3171.2],[45519.3,3200.3],[45318.0,3131.9],[44824.9,3279.0],[44457.0,3479.6],[44260.1,3712.5],[43870.2,3817.3],[43662.9,4030.3],[43335.2,4020.8],[43118.4,4100.7],[42921.8,4047.9],[41505.2,4718.8],[41031.8,4690.7]],[[41031.8,4690.7],[40879.3,4721.9],[39952.9,5291.2],[39712.5,5330.6],[39441.5,5277.4],[38063.4,4687.2],[37492.8,4607.9],[37221.2,4367.7],[36049.2,4328.8],[35927.3,4091.2],[35544.1,3950.0],[35022.1,3996.1],[34619.8,4394.3],[34441.4,4463.7],[34044.4,4471.6],[33474.2,4351.1],[33277.7,4606.0],[32981.2,4610.1],[32776.0,4823.0],[31885.6,4480.2],[31571.5,4616.5],[30935.1,4524.4],[30263.3,4311.3]],[[28315.3,4624.7],[27974.7,4636.8],[27831.1,5151.4],[27386.8,5337.5],[27301.3,5504.6],[26946.4,5501.4],[26761.9,5710.6],[26285.9,5804.5],[25762.6,6099.1],[25392.8,6184.3],[25176.7,6105.7],[24884.1,6365.3],[24527.7,6436.1],[24163.4,6840.1],[24204.2,7153.1],[24068.7,7316.7],[24110.4,7473.3],[23919.2,7818.0]],[[23919.2,7818.0],[23732.7,7959.7],[23127.5,8013.4],[22790.9,8349.0],[22450.2,8397.5],[22356.7,8592.2],[22386.8,8721.5],[21961.5,9102.2]],[[23919.2,7818.0],[23688.4,8140.9],[23551.0,8707.8],[23106.5,8902.8],[23169.8,9189.1],[23084.7,9655.1],[22198.5,9706.9],[21945.0,9880.1],[21908.3,10292.0],[22074.6,10776.2],[21742.7,11101.6]]]},{"id":4,"key":"ganges","en":"Ganges","bn":"গঙ্গা","waterType":2,"flow":2.2,"biwtaClass":2,"lines":[[[4445.7,21718.8],[4663.9,21728.2],[5207.7,22397.8],[5657.7,22493.7],[5723.0,23165.0],[5898.5,23443.0],[5964.0,23927.7],[6102.9,23950.0],[6330.7,23853.2],[6712.9,23510.0],[6935.7,23375.8],[7130.5,23359.6]],[[-3817.6,14795.3],[-3512.7,14229.6],[-3540.2,13805.9],[-3443.0,13069.1],[-3176.8,12890.8],[-2667.7,12719.2],[-1959.0,12817.0],[-1365.4,13326.3],[-913.6,13369.5],[54.8,13653.1],[117.5,13793.7],[101.8,14054.3],[605.4,14958.1],[876.3,15029.8],[1745.0,14716.4],[2193.2,14879.2],[2307.5,14984.4],[2351.0,15293.0],[2218.8,15568.9],[1859.8,15990.7],[1830.4,16149.9],[2056.0,16817.6],[2466.3,17095.5],[2786.5,17116.5]],[[3305.5,19986.3],[3494.0,20186.0],[3605.4,20422.5],[3532.6,21092.7],[3939.6,21647.2],[4324.0,21723.8]],[[2786.5,17116.5],[3527.3,17470.5],[3780.0,17909.1],[3348.6,18650.0],[3337.7,19135.1],[3251.0,19428.7],[3305.5,19986.3]],[[4324.0,21723.8],[4445.7,21718.8]]]},{"id":5,"key":"meghna_upper","en":"Upper Meghna","bn":"মেঘনা","waterType":3,"flow":1.0,"biwtaClass":1,"lines":[[[30972.7,33145.6],[30885.6,33267.6],[30636.5,33355.0],[30468.8,33531.2],[30490.2,35501.5],[30843.0,36555.8]],[[35958.6,26228.6],[35927.5,26090.3],[35637.0,25774.5],[35490.2,25671.4],[35339.8,25675.3],[35175.7,25849.7],[35299.2,26127.1],[35124.1,26582.5]],[[34469.9,29203.3],[34433.1,29334.0],[34168.2,29496.3],[34203.3,29843.5],[33952.4,29991.8],[33873.0,30125.5],[33845.3,30407.2],[33554.1,30466.7],[33304.6,30266.3],[33003.0,30382.3]],[[30745.9,33135.2],[30887.5,32984.1],[30999.1,32963.0]],[[33003.0,30382.3],[32748.2,30484.1],[32286.7,30410.1],[32098.0,30481.2],[32035.2,30614.1],[32094.6,31202.7]],[[30743.2,33136.8],[30570.1,33192.7],[30530.3,33277.2]]]},{"id":6,"key":"meghna_lower","en":"Lower Meghna","bn":"মেঘনা","waterType":7,"flow":1.8,"biwtaClass":1,"lines":[[[30947.0,37452.7],[30998.3,38242.2],[30885.9,39612.6],[31097.4,41592.6],[31359.7,41824.8],[31748.3,41979.7],[32218.5,42431.4],[32378.7,42507.1],[32469.7,42669.0],[32495.7,43036.5],[32853.6,43767.3],[33229.1,44324.0],[33692.2,44634.1],[34566.8,44921.5],[34729.1,45060.7],[34919.5,45376.8]],[[34919.5,45376.8],[35279.4,45908.8],[35530.0,46135.5],[36682.7,46819.4]],[[31050.1,36943.2],[31097.8,37274.7],[30947.0,37452.7]]]},{"id":7,"key":"surma","en":"Surma","bn":"সুরমা","waterType":3,"flow":1.2,"biwtaClass":2,"lines":[[[37708.5,18023.9],[37409.3,17826.4],[37181.9,17883.7],[37143.0,17739.6],[36785.4,17894.2],[36788.8,18014.2],[36708.2,18124.5],[36560.8,18096.1],[36392.6,18227.1],[36447.0,18389.0],[36362.9,18855.6],[36406.8,19205.4],[36246.4,19474.9],[36256.8,19585.6],[35930.9,19883.9],[35951.3,20033.9],[35565.3,20646.6],[35611.4,20950.0],[35820.2,21164.4],[35869.9,21315.2],[35743.6,21664.9],[35814.9,21673.5],[35902.6,21873.3],[36063.9,21952.1],[35872.9,22835.9],[35726.0,22990.0],[35398.8,23034.7],[35377.0,23215.8],[35219.5,23278.1],[35178.1,23381.1],[35535.0,23476.2],[35569.7,23721.7],[35477.2,24044.3],[35584.6,24118.2],[35390.4,24249.5],[35337.7,24180.5],[35168.9,24224.2],[35230.3,24400.0],[35048.3,24407.9],[35087.3,24542.1],[34835.3,24784.6]],[[38498.5,19722.7],[38376.2,19639.5],[38284.7,19726.6],[38145.8,19652.1],[38063.7,19882.7],[37854.4,19827.8],[37744.6,19941.1],[37781.4,20024.8],[37664.1,20275.5],[37418.8,20261.0],[37594.2,20334.5],[37416.7,20436.5],[37416.4,20598.9],[37357.0,20408.0],[37100.6,20619.3],[37123.9,20686.6],[37005.9,20712.5],[36991.9,20822.3],[37096.1,20868.0],[37010.3,21111.3],[37057.2,21191.4],[36910.9,21259.7],[36874.3,21210.6],[36720.4,21356.5],[36687.5,21236.6],[36608.1,21252.2],[36456.2,21392.8],[36451.8,21463.0],[36576.4,21339.6],[36601.6,21518.1],[36701.4,21508.4],[36704.3,21628.2],[36627.8,21608.0],[36755.2,21718.8],[36723.5,21812.2]],[[43528.0,19046.5],[43329.4,19012.2],[43331.5,18894.9],[43125.2,18778.5],[43053.0,18773.2],[43038.0,18846.0],[42917.1,18769.7],[42838.3,18830.0],[42743.4,18783.0],[42260.3,18865.2],[42230.1,18683.4],[41946.7,18626.8],[41852.8,18484.0],[42037.8,18355.2],[41914.1,18322.3],[42012.7,18141.1],[41862.2,18045.4],[41922.5,17972.8],[41544.6,17797.2],[41553.2,17748.7],[41750.8,17834.9],[41883.0,17776.5],[41767.8,17757.7],[41721.9,17653.1],[41555.5,17551.7],[41718.5,17501.7],[41606.8,17343.0],[41058.7,17756.0],[40956.6,17745.2],[40936.3,17579.1]],[[47995.1,17462.3],[47738.2,17544.2],[47760.6,17726.1],[47609.8,17759.4],[47711.2,17910.6],[47587.6,18071.2],[47422.3,18110.1],[47423.7,18283.5],[47234.1,18167.8],[47146.9,18191.4],[47277.1,18340.2],[47162.8,18444.3],[47060.6,18422.7],[46775.4,18552.1],[46639.3,18322.4],[46557.6,18399.3],[46573.3,18573.5],[46447.4,18716.8],[46436.8,18826.8],[46305.2,18779.4],[46121.5,18849.1],[46012.6,18989.6],[45916.9,18883.6],[45792.5,18932.6],[45708.4,18843.6]],[[49968.5,19171.0],[50068.5,18837.6],[50003.2,18771.2],[50019.2,18683.7],[49927.3,18629.1],[49961.9,18362.1],[49561.8,18460.4],[49579.0,18329.5],[49769.0,18227.7],[49648.8,18109.6],[49544.2,18182.0],[49263.8,18174.4],[49271.6,17885.3],[48973.1,17931.1],[48747.1,17630.9],[48370.5,17750.5],[48282.8,17579.4],[47995.1,17462.3]],[[40936.3,17579.1],[40856.8,17511.2],[40581.1,17543.6],[40471.2,17286.6],[40306.7,17348.3],[40416.5,17172.9],[40311.0,17132.6],[40127.7,17215.0],[40031.0,16934.0],[39924.4,16835.9],[39859.5,16836.2],[39730.7,17017.9],[39442.6,17009.1],[39411.4,16967.7],[39539.7,16825.8],[39509.5,16765.7],[39062.9,16773.7],[38911.8,16975.6],[38659.5,17005.6],[38698.5,17284.7],[38373.1,17523.2],[38283.5,17735.4],[37903.2,17841.3],[37862.4,17895.1],[37943.0,17948.3],[37708.5,18023.9]]]},{"id":8,"key":"kushiyara","en":"Kushiyara","bn":"কুশিয়ারা","waterType":3,"flow":1.2,"biwtaClass":3,"lines":[[[46794.2,19383.1],[46631.2,19301.0],[46567.3,19396.2],[46348.7,19416.2],[46335.6,19332.8],[46156.5,19263.3],[45916.7,19315.6],[45911.0,19432.7],[45672.6,19777.5],[45744.7,19938.2],[45680.3,19950.8],[45711.8,20058.5],[45630.6,20039.4],[45483.1,20155.4],[45467.4,20371.9],[45565.9,20400.4],[45385.7,20539.6],[45484.8,20631.0],[45345.5,20815.4],[45252.9,20742.8],[44983.2,20932.5],[44878.2,20861.2],[44748.4,21032.1],[44582.0,21002.5],[44129.9,21221.1],[44103.9,21381.4],[43994.2,21514.6],[43996.7,21646.1],[43907.0,21721.0]],[[49968.5,19171.0],[49910.0,19318.0],[49634.3,19191.6],[49470.7,19239.6],[49457.3,19386.5],[49297.2,19420.0],[49122.5,19355.5],[49045.2,19471.3],[48898.4,19424.3],[48805.6,19198.4],[48674.6,19206.4],[48519.7,18971.7],[48448.4,19148.0],[48309.4,18940.4],[48200.1,18960.3],[48010.2,18717.4],[47850.7,18835.0],[47494.9,18801.4],[47335.6,18903.9],[47267.9,18869.5],[47099.4,19075.2],[46931.2,19007.9],[46959.1,19109.9],[46817.2,19201.3],[46794.2,19383.1]],[[40185.3,21090.8],[40094.7,21077.5],[39902.4,21233.5],[39876.4,21104.2],[39648.8,21138.9],[39369.2,21294.7],[39231.1,21231.6],[39064.3,21292.5],[39102.2,21185.8],[38678.0,21237.5],[38590.1,21153.0],[38533.6,21265.5],[38287.9,21219.0],[38134.7,21606.9],[38031.0,21615.3],[37812.3,21847.2],[37894.2,21962.5],[37769.3,22002.2],[37804.4,22178.3],[37704.7,22382.6],[37661.8,22405.8],[37625.1,22321.4],[37304.1,22508.6],[37203.6,22502.5]],[[42144.7,22292.3],[41840.9,22141.1],[41617.4,21782.9],[41357.3,21772.9],[41144.2,21485.9],[41026.5,21453.9],[41043.8,21365.9],[40914.3,21367.2],[40815.9,21455.6],[40748.1,21373.0],[40567.9,21380.4],[40661.6,21247.8],[40637.3,21188.2],[40352.3,21232.1],[40185.3,21090.8]],[[43907.0,21721.0],[43847.3,21726.5],[43772.4,21578.1],[43607.4,21592.4],[43583.3,21668.9],[43429.6,21736.9],[43215.8,21648.3],[42940.9,21827.5],[42842.7,21734.6],[42733.5,21791.9],[42761.9,21945.8],[42623.5,21941.3],[42634.8,22011.2],[42383.5,22264.6],[42299.3,22225.9],[42144.7,22292.3]],[[36787.6,24138.7],[36740.1,24304.2],[36262.6,24706.5],[36218.9,24916.0],[36345.2,25008.3],[36372.3,25121.5]]]},{"id":9,"key":"barak","en":"Barak","bn":"বরাক","waterType":6,"flow":1.2,"biwtaClass":3,"lines":[[[63421.5,12645.5],[63218.3,12824.5],[63196.3,12960.5],[63079.7,13048.9],[63108.5,13115.7],[62766.2,13305.8],[62685.1,13540.7],[62489.6,13664.9],[62440.7,13810.7],[62195.2,13783.0],[62148.7,14133.5],[61971.5,14174.9],[62009.7,14326.7],[61905.1,14409.3],[61933.1,14465.7],[61772.5,14719.3],[61783.4,14822.3],[61607.1,15024.6],[61365.0,15610.0],[61175.6,15716.9],[61021.1,15931.7],[60423.0,16057.3],[60328.2,16213.6],[60210.8,16232.7],[60083.5,16392.7],[59987.5,16595.1],[60048.6,16727.1],[60003.6,16821.9],[60080.4,16834.3],[60037.1,17094.2],[59947.6,17142.1],[59905.3,17362.3],[59801.7,17304.6],[59715.1,17556.6],[59784.9,17602.5],[59665.7,17663.7],[59657.8,17872.5],[59558.3,17908.3],[59555.6,18065.2],[59480.5,18065.0],[59417.2,18280.1],[59364.1,18242.3],[59329.3,18439.4],[59267.9,18435.1],[59206.1,18546.1],[59177.8,18777.4],[59283.9,18899.9],[59172.8,19097.8],[59297.5,19261.1],[59251.5,19564.4],[59349.7,19694.0],[59282.9,19734.8],[59257.4,19882.2],[59117.4,19779.0],[58901.4,19797.4],[58840.6,20008.8],[58874.6,20136.8],[58794.4,20265.4],[58862.1,20397.3],[58731.6,20463.8],[58557.0,20406.4],[58610.7,20606.9],[58445.7,20787.6],[58592.5,20815.5],[58611.2,20908.3],[58519.4,20941.6],[58399.0,21130.6],[58210.9,21068.5],[58198.3,21373.8],[57993.7,21493.6],[57813.5,21478.2],[57541.6,21335.1],[57448.5,21045.7],[57322.4,21023.8],[57288.3,21122.7]],[[56943.3,23128.5],[56825.8,23395.1],[56929.2,23431.7],[56878.4,23610.6],[56921.2,23680.2],[56852.6,23716.0],[56872.2,23809.4],[56746.7,24118.2],[56529.6,24413.3],[56451.5,24752.9],[56247.7,24843.0],[56033.3,25282.0],[55803.4,25557.5],[55728.2,25805.4],[55424.1,26077.1],[55449.8,26224.8],[55348.6,26285.1],[55221.8,26036.4],[55310.9,25896.3],[55255.0,25769.8],[55502.8,25399.3],[55602.6,25114.5],[55368.4,25027.1],[55379.1,24633.9],[55448.6,24560.1],[55274.7,24319.0],[55335.2,24270.9],[55356.4,24365.8],[55438.0,24382.4],[55621.0,24295.0],[55522.8,24126.3],[55551.6,23787.4],[55650.5,23759.9],[55653.0,23608.2],[55510.8,23404.7],[55616.2,23310.0],[55569.9,23219.4],[55697.0,23139.7],[55662.3,23031.2],[55747.1,22760.1],[55850.0,22827.9],[55912.5,22695.9],[55777.6,22526.6],[56039.4,22562.8],[56258.2,22417.7],[56138.0,22327.9],[56001.7,22345.9],[55912.4,22237.3],[56048.8,22083.8],[55966.5,21962.8],[56075.3,21935.0],[56045.4,21690.4],[56161.2,21659.1],[56256.7,21400.3],[56236.7,21345.2],[56107.5,21377.5],[56125.1,21270.3],[55941.9,21050.3],[55975.3,20986.0]],[[57288.3,21122.7],[57403.8,21137.1],[57281.6,21401.5],[57433.2,21451.0],[57317.2,21540.3],[57460.8,21812.7],[57443.0,21916.0],[57334.7,21928.9],[57410.2,22304.8],[57258.7,22388.1],[57296.6,22578.3],[57139.8,22566.0],[57207.0,22632.9],[57020.7,22869.0],[56943.3,23128.5]],[[54261.1,20558.4],[53880.5,20317.1],[53562.9,20566.0],[53463.9,20348.8],[53484.8,20160.3],[53301.4,20183.1],[53289.7,20027.9],[53370.6,19933.3],[53452.1,20066.0],[53511.7,20058.8],[53636.7,19737.7],[53783.7,19687.9],[53512.8,19624.4],[53354.4,19758.1],[53215.3,19743.4],[53206.3,19654.2],[53315.0,19538.6],[53246.5,19496.3],[53090.0,19642.6],[52985.8,19636.7],[52961.9,19463.6],[52811.3,19419.3],[52830.4,19256.4],[52711.9,19358.8],[52550.2,19189.3],[52436.4,18943.5],[52443.6,18761.3],[52380.2,18725.0]],[[51998.5,19610.8],[51778.9,19503.5],[51636.3,19672.3],[51497.7,19713.9],[51517.9,19518.3],[51456.5,19390.2],[51102.0,19242.0],[51088.9,19112.9],[50862.6,19183.8],[50634.8,19148.9],[50360.8,19315.5],[50255.1,19109.1],[49968.5,19171.0]],[[52380.2,18725.0],[52285.9,18777.0],[52137.3,19108.3],[52180.3,19198.3],[52332.5,19173.7],[52427.9,19257.2],[52303.3,19342.7],[52141.2,19247.3],[52010.6,19299.0],[51930.0,19455.1],[52101.2,19608.3],[51998.5,19610.8]]]},{"id":10,"key":"kalni","en":"Kalni","bn":"কালনী","waterType":3,"flow":0.9,"biwtaClass":3,"lines":[[[38052.0,21183.0],[38042.3,21032.9],[37941.9,21194.1],[37933.8,21034.4],[37862.8,21046.7],[37926.3,20946.0],[37872.5,20928.7]],[[37405.3,20659.4],[37311.1,20692.3],[37290.9,20810.7]]]},{"id":11,"key":"old_brahmaputra","en":"Old Brahmaputra","bn":"পুরাতন ব্রহ্মপুত্র","waterType":3,"flow":0.6,"biwtaClass":4,"lines":[[[27479.0,19841.8],[27879.9,19971.1],[27908.7,20048.7],[28170.1,20196.4],[28676.0,20382.2],[29001.2,20798.9],[29278.9,20986.1],[29422.4,21303.9],[29226.4,21502.2],[29221.0,21710.4],[29376.3,21765.2],[29329.6,21895.1],[29382.3,21962.6],[29661.0,21966.9],[29794.4,22037.3],[29851.0,22291.7],[29795.0,22569.7],[29834.8,23241.1],[30396.8,24042.7],[30602.8,24096.6],[30899.9,24012.5],[31019.2,24080.9],[30989.8,25084.8]],[[23563.4,18126.1],[23748.3,18093.3],[23958.2,18222.9],[23991.3,18412.5],[24159.9,18637.7],[24347.5,18731.1],[24348.2,18840.7],[24489.2,18885.6],[24459.2,18989.5],[24654.6,19062.4],[24651.6,19160.5],[24729.2,19200.2],[24902.2,19194.6],[25119.3,19054.7],[25346.8,19161.5],[25499.8,18994.5],[25566.7,19226.6],[26095.7,19204.9],[26576.6,18943.0],[26762.4,18999.6],[26732.9,19155.2],[26933.2,19186.3],[26996.3,19264.2],[27180.4,19179.7],[27286.2,19219.7],[27300.3,19350.3],[27076.7,19498.8],[27411.6,19639.7],[27482.1,19598.6],[27479.0,19841.8]],[[21895.7,15569.1],[22000.3,15698.0],[22116.7,15589.7],[22436.3,15570.2],[22384.7,15758.9],[22418.9,16051.3],[22575.9,15969.2],[22633.5,16002.2],[22637.7,16159.0],[22483.2,16213.8],[22635.3,16517.9],[22740.6,16585.1],[22723.3,16688.3],[22585.4,16740.5],[22560.9,16954.9],[22758.9,17053.8],[22814.1,17205.3],[22967.9,17232.3],[22866.0,17534.7],[23009.4,17835.2],[23117.9,17917.9],[23266.9,17899.9],[23320.1,17692.6],[23420.9,17674.9],[23521.4,17764.2],[23563.4,18126.1]],[[32683.0,26224.0],[32930.7,26238.8],[32971.3,26466.8],[33150.3,26530.6],[33155.0,26643.8],[32966.8,26847.1],[32955.0,27111.7],[33188.3,27312.1],[33443.6,27342.5],[33413.1,27471.2],[33200.1,27568.2],[33178.2,27657.8]],[[33286.4,27741.5],[33627.9,27834.9],[33884.8,28045.1],[34187.8,27959.2],[34263.3,28137.6],[34391.6,28212.3],[34335.4,28482.7],[34608.0,28510.4]],[[30989.8,25084.8],[30883.4,25088.5],[30868.1,25150.2],[31093.3,25661.4],[31104.5,25899.3]]]},{"id":12,"key":"teesta","en":"Teesta","bn":"তিস্তা","waterType":2,"flow":1.8,"biwtaClass":4,"lines":[[[9414.6,-6364.9],[9523.7,-6281.0],[9487.0,-6190.8],[9539.8,-6118.7],[9237.6,-5963.1],[9180.0,-5830.3],[8957.7,-5815.4],[8874.0,-5742.1],[8774.4,-5442.9],[8499.6,-5315.0],[8437.5,-5147.8],[8454.7,-4875.3],[8553.1,-4618.8],[8660.1,-4552.1],[8532.2,-4408.8],[8617.2,-4322.4],[8597.5,-4209.5],[8463.2,-4108.3],[8580.0,-4013.8],[8641.8,-3856.6],[8608.6,-3759.4],[8724.9,-3726.5],[8838.0,-3506.5],[8942.6,-3476.2],[8899.2,-3438.9],[9041.5,-2851.8],[9402.1,-2592.1],[9774.0,-2065.2],[9965.2,-1990.6],[10168.4,-1638.1],[10445.1,-1345.5],[10803.8,-716.2],[11016.8,-521.9]],[[19827.4,10441.7],[19798.4,10581.9],[19874.8,10609.1],[19872.2,10731.1],[20108.3,10948.3],[20178.6,11127.8],[20205.2,11410.7],[20122.3,11629.3],[20348.8,11782.9],[20695.4,11710.2],[21012.5,12149.1],[20955.3,12284.4],[21168.7,12326.5],[21068.4,12654.6],[21252.9,12706.4],[21332.2,12801.7],[21238.4,13038.1],[21274.1,13359.2]],[[14814.2,4688.9],[15053.5,4773.3],[15275.8,5180.2],[15436.0,5284.3],[15446.1,5516.2],[15532.0,5556.9],[15544.1,5895.5],[15625.9,5986.3],[15600.8,6354.1],[15664.1,6869.2],[15610.1,7061.4],[15659.3,7176.0],[16223.2,7692.7],[16461.2,7727.8]],[[18231.5,8401.0],[18443.8,8470.5],[18490.5,8718.3],[18701.1,8861.9],[18971.3,9259.0],[19131.1,9283.7],[19310.0,9474.3]],[[19310.0,9474.3],[19384.4,9550.0],[19572.3,9552.1],[19645.3,9679.6],[19687.2,9946.0],[19925.7,10262.9],[19827.4,10441.7]],[[11808.7,1569.4],[12132.6,1989.3],[12283.2,2088.4],[12497.6,2446.2],[12678.9,2529.2],[13083.0,2938.7]]]},{"id":13,"key":"dharla","en":"Dharla","bn":"ধরলা","waterType":2,"flow":1.4,"biwtaClass":4,"lines":[[[21129.6,8111.0],[21101.7,8279.8],[20973.5,8398.6],[21349.7,8996.0],[21326.0,9073.2],[21022.9,9175.8],[21035.5,9243.1],[21202.1,9365.6],[21554.0,9295.5],[21618.9,9559.4],[21756.3,9715.1]]]},{"id":14,"key":"mahananda","en":"Mahananda","bn":"মহানন্দা","waterType":2,"flow":0.8,"biwtaClass":4,"lines":[[[6788.0,19063.7],[6691.8,19246.8],[6822.9,19323.0],[6933.3,19536.1],[7218.0,19652.1],[6750.4,20423.0],[6754.4,20512.9],[6949.4,20676.5],[7003.5,20851.5],[6619.7,21259.6],[6798.2,21379.8],[7050.1,21250.5],[7128.3,21310.4],[7077.1,21540.4],[6793.3,21909.0],[6839.1,21972.8],[7075.2,21930.2],[7078.9,22051.5],[6998.4,22179.4],[6418.7,22307.3],[6295.0,22488.0],[6350.3,22578.8],[6512.3,22590.8],[6779.2,22771.5],[6849.5,22755.7],[6909.5,22597.3],[7138.9,22614.0],[7187.6,22766.9],[7154.8,22938.4],[6899.1,23065.4],[7002.2,23245.2],[7183.6,23345.2],[7189.3,23455.3]],[[2064.9,9697.1],[2229.9,9719.1],[2372.3,10069.4],[2320.9,10136.7],[2081.7,10090.7],[2143.9,10422.9],[1962.2,10645.6],[1908.2,10900.1],[2032.9,11133.9],[2158.7,11209.1],[2175.0,11487.1],[2295.8,11644.5],[2035.4,11806.7],[1918.5,11971.6],[1888.7,12275.9],[1517.3,12132.8],[1268.1,12316.3],[1361.5,12512.4],[1626.9,12515.0],[1683.8,12579.9],[1695.2,12710.2],[1548.4,12885.4],[1746.8,12900.3],[1610.7,13394.0],[1761.8,13613.4],[1824.0,13896.2],[1953.1,13979.6]],[[7790.2,-2964.7],[7853.0,-2769.0],[8114.9,-2447.2],[8604.2,-1969.7],[8408.1,-1568.7],[8396.3,-1341.1],[8299.0,-1287.3],[8252.1,-1109.4],[8230.2,-991.3],[8314.8,-831.4],[8180.9,-485.5],[8263.4,-425.7]],[[1953.1,13979.6],[2260.4,13971.2],[2387.4,14642.2],[2596.4,14758.3],[2810.6,14755.9],[2657.7,15144.8],[2636.0,15392.7],[2718.4,15497.9],[2983.2,15467.7],[2935.8,15625.0]],[[8263.4,-425.7],[8275.9,-359.7],[8049.2,-146.0],[8116.0,-18.8],[7966.6,34.7],[7854.2,281.1],[7887.3,406.0],[7739.1,597.2],[7741.5,693.5]],[[3934.3,15749.3],[4035.9,15778.2],[4031.7,15875.7],[4142.3,15978.3],[4235.1,15955.8],[4178.6,16121.0],[4376.9,16174.4],[4504.8,16346.6],[4744.8,16361.7]]]},{"id":15,"key":"atrai","en":"Atrai","bn":"আত্রাই","waterType":3,"flow":0.6,"biwtaClass":4,"lines":[[[11692.9,12363.7],[11673.9,12522.0],[11520.2,12570.6],[11576.0,12679.1],[11415.5,12731.1],[11450.7,12845.6],[11614.5,12931.0],[11522.3,13345.2],[11643.3,13419.7],[11598.0,13536.7],[11664.0,13686.4],[11590.3,13833.4],[11688.6,14000.2],[11833.8,14043.7],[11705.1,14247.2],[11841.8,14508.5],[11824.5,14617.7],[12027.5,14946.6],[11991.1,15319.9],[11816.9,15347.7],[11723.1,15467.9],[11838.9,15732.8],[11760.3,15838.3],[11819.7,15992.7],[11743.0,16136.7],[11965.8,16551.9],[11828.6,16843.3],[11889.8,17019.2],[11723.8,16993.5],[11640.4,17052.1],[11769.2,17215.0],[11671.7,17385.9],[11700.0,17526.8],[11525.9,17594.3],[11488.7,18263.0],[11662.7,18415.5],[11676.9,18679.3],[11759.6,18851.2],[11271.0,19548.1],[11263.1,20207.8],[11366.5,20452.7],[11540.8,20562.2],[11581.0,20766.7],[11704.5,20859.3],[12221.2,21007.0],[12471.6,20969.8],[12489.0,21080.0],[12863.1,21152.0],[13075.5,21268.4],[13110.7,21356.6],[13213.4,21319.8],[13265.2,21443.7],[13492.9,21593.8],[13567.0,21794.1],[13656.4,21783.7]],[[12899.4,23157.7],[13076.9,23192.4],[13242.7,23107.8],[13264.8,23227.8],[13621.1,23099.1],[13712.8,23153.5],[13718.8,23234.8],[14167.6,23444.5],[14174.7,23539.4],[14337.9,23502.9],[14410.2,23601.2],[14511.0,23517.3],[14641.0,23634.0],[14931.5,23711.8],[15022.6,23691.6],[15106.9,23449.4],[15234.0,23432.7]],[[13656.4,21783.7],[13849.6,21920.4],[13964.8,21923.8],[14008.2,22092.7],[14097.6,22102.1],[14234.7,21983.4],[14339.9,22002.9],[14373.9,22174.0],[14548.2,22287.1],[14791.9,22677.3],[14925.4,22759.9],[15068.2,22715.7],[15087.4,22797.4],[15233.6,22874.3],[15244.6,22990.0],[15338.8,22958.4],[15481.9,23067.6],[15583.9,23322.5],[15735.2,23296.7],[15777.3,23534.1],[15963.0,23741.5],[16139.6,23791.4],[16172.9,23915.9],[16545.9,24075.6],[16748.7,24443.9],[16746.6,24554.0],[16903.4,24761.0]],[[11502.3,9171.4],[11622.8,9257.9],[11663.8,9804.8],[11740.8,9896.1],[11702.3,9984.1],[11820.8,10060.3],[11747.6,10230.7],[11815.0,10388.3],[11758.4,10502.3],[11861.0,10518.3],[11917.2,10656.4],[11878.6,10895.8],[11947.9,11013.3],[11881.2,11110.4],[11938.7,11168.0],[11797.0,11390.4],[11905.8,11434.9],[11878.1,11507.1],[11975.6,11570.4],[11889.6,11623.1],[11942.5,11701.3],[11834.1,11743.1],[11849.2,11935.8]],[[11509.4,7862.7],[11439.6,8060.2],[11616.8,8527.2],[11351.1,8956.0],[11502.3,9171.4]],[[10221.3,23768.6],[10418.6,23811.3],[10452.6,23678.8],[10359.3,23511.9],[10644.1,23615.8],[10670.1,23445.8],[10742.9,23382.4]]]},{"id":16,"key":"buriganga","en":"Buriganga","bn":"বুড়িগঙ্গা","waterType":1,"flow":0.5,"biwtaClass":1,"lines":[[[27958.7,31302.3],[27940.4,31414.9],[28039.4,31471.4],[27893.1,31685.4],[28124.4,31813.2],[28243.1,32142.6],[28674.3,32174.7],[29318.7,32859.7],[29335.8,32968.0],[29125.2,33063.0]],[[28092.6,31914.9],[27945.0,31902.6]],[[28202.7,32061.9],[28093.0,31916.2]],[[27790.5,31801.7],[27687.4,31736.1]],[[27869.0,31856.2],[27791.4,31802.1]],[[27686.5,31736.0],[27630.2,31706.2]]]},{"id":17,"key":"turag","en":"Turag","bn":"তুরাগ","waterType":1,"flow":0.4,"biwtaClass":4,"lines":[[[29241.9,30210.6],[29204.6,30080.7],[29024.7,30019.6],[28739.1,30213.0],[28558.0,30241.1],[28470.1,30044.6],[28207.8,30104.4]],[[28104.8,30245.6],[28107.0,30407.9],[27972.3,30615.9],[28030.6,31124.9],[27958.7,31302.3]],[[28080.3,29791.8],[28093.4,30082.6]],[[28207.1,30107.3],[28110.7,30274.0]],[[28093.9,30086.5],[28104.8,30245.6]],[[28207.8,30104.4],[28207.1,30107.3]]]},{"id":18,"key":"balu","en":"Balu","bn":"বালু","waterType":1,"flow":0.4,"biwtaClass":4,"lines":[[[29542.6,29549.0],[29569.4,29785.7],[29458.2,30017.9],[29237.9,30228.8],[29385.3,30448.7],[29357.3,30663.8],[29518.0,30851.0],[29442.2,31217.0],[29340.7,31329.7],[29461.6,31443.5],[29492.2,31697.8],[29581.6,31766.1],[29558.5,31866.3],[29643.9,31930.6],[29642.1,32016.4]]]},{"id":19,"key":"shitalakshya","en":"Shitalakshya","bn":"শীতলক্ষ্যা","waterType":1,"flow":0.6,"biwtaClass":1,"lines":[[[30789.4,29721.7],[30251.3,29886.9],[30337.9,30051.6],[30585.8,30146.0],[30147.5,30451.0],[30071.7,30677.8],[30203.2,30873.5],[30093.6,30918.0],[30080.2,31031.1],[29904.1,31180.9],[29750.9,31440.0],[29770.0,31761.4],[29642.1,32016.4]],[[29642.1,32016.4],[29853.5,32256.8],[29962.4,32532.2],[29852.9,32681.2],[29817.1,32982.0],[29715.2,33151.9],[29722.2,33440.3],[29849.6,33630.6],[30161.8,33706.7]]]},{"id":20,"key":"dhaleshwari","en":"Dhaleshwari","bn":"ধলেশ্বরী","waterType":2,"flow":0.9,"biwtaClass":1,"lines":[[[24129.0,28631.6],[24098.6,28745.5],[23776.3,28860.7],[23752.9,28966.0],[24037.1,29032.3],[24174.8,29493.4],[24125.5,29595.7],[24215.4,29586.9],[24292.8,29755.7],[24063.9,29702.8],[24055.7,29914.5],[23927.0,29949.2],[23897.5,29873.3],[23864.9,30036.7],[23791.1,30040.7],[23850.0,30162.1],[23818.0,30246.3],[23945.4,30316.2]],[[24286.7,29738.1],[24379.3,29658.6],[24366.0,29916.6],[24620.6,29829.5],[24684.0,29970.4],[24805.8,29879.3],[24747.8,30092.6],[24847.7,30144.2],[24784.9,30247.0],[24817.6,30302.9],[25219.6,30322.1],[25004.4,30583.4],[25222.7,30656.2],[25050.8,30821.5],[25068.3,30923.4]],[[25158.9,28463.7],[24904.2,28496.7],[24851.7,28594.4],[24705.1,28498.9],[24249.4,28595.3],[24134.0,28520.2],[24129.0,28631.6]],[[27077.2,31869.3],[27369.8,32116.8],[27290.3,32368.8],[27499.7,32608.0],[27932.2,32752.0],[28200.9,32951.7],[28819.9,33221.0],[29020.6,33171.0],[29125.2,33063.0]],[[25794.9,28205.2],[25856.8,28427.7],[25549.4,28491.6]],[[29125.2,33063.0],[29280.0,33352.6],[29666.5,33635.2],[29906.6,33755.9],[30161.8,33706.7]]]},{"id":21,"key":"kaliganga","en":"Kaliganga","bn":"কালীগঙ্গা","waterType":2,"flow":0.7,"biwtaClass":3,"lines":[[[23945.4,30316.2],[24092.0,30489.4],[24609.3,30649.5],[24558.4,30733.5],[24396.4,30744.7],[24382.1,30923.6],[24497.5,31029.7],[24700.0,30987.4],[24779.8,31560.3],[24854.8,31573.7],[24886.5,31446.9],[24945.9,31433.2],[25015.0,31596.0],[25206.9,31489.3],[25628.7,31835.9],[25862.8,31778.7],[25851.0,31922.4],[26098.2,32152.3],[26196.2,31946.3],[26321.9,32058.5],[26627.6,31943.2],[26766.2,32190.3],[26876.5,32236.7],[27077.2,31869.3]]]},{"id":22,"key":"bangshi","en":"Bangshi","bn":"বংশী","waterType":3,"flow":0.5,"biwtaClass":4,"lines":[[[24534.9,27449.2],[24607.7,27356.4],[24651.1,27526.1],[25029.0,27801.3],[25112.7,27688.4],[25166.6,27789.7],[25512.0,27829.2],[25708.9,28001.8],[25670.0,28126.5],[25752.7,28212.1],[25961.9,28080.5],[26176.4,28137.0],[26241.0,28222.8],[26228.1,28366.3],[26429.1,28479.2],[26490.4,28655.1],[26687.0,28712.8],[26796.5,28955.8],[26703.2,29099.0],[26779.6,29368.4],[26937.4,29390.8],[26820.7,29714.4],[26911.6,30353.5],[27061.9,30808.3],[26955.7,31501.3],[27042.2,31639.1],[27233.0,31590.3]],[[27329.8,31410.1],[27520.4,31284.1],[27941.6,31408.9]]]},{"id":23,"key":"titas","en":"Titas","bn":"তিতাস","waterType":3,"flow":0.6,"biwtaClass":4,"lines":[[[36881.5,28309.7],[36500.0,28418.9],[36125.6,28627.5],[35943.5,28881.5],[35915.4,29116.3],[35994.4,29322.0],[36136.2,29529.6],[36349.4,29577.9]],[[36435.7,27866.4],[36258.4,27656.6],[36196.4,27357.9],[35645.7,27240.8],[35548.4,27156.7],[35503.9,27229.5],[35498.4,27107.7],[35388.1,27050.3],[35208.2,27082.2],[35183.9,27169.4],[35320.1,27377.7],[35250.3,27690.8]],[[36342.5,27826.1],[36716.4,27969.2],[36834.6,27842.0],[36769.5,27807.3],[36775.2,27706.1],[37258.7,27619.4],[37360.5,27660.1],[37274.4,28085.8],[36881.5,28309.7]],[[35494.8,29405.5],[35586.7,29427.3],[35618.3,29517.0],[35542.0,30101.7],[35606.7,30287.8],[35748.0,30421.5],[36109.2,30430.3],[36310.6,30623.3],[36396.8,30604.8]],[[35612.6,29503.6],[36021.2,29349.3]]]},{"id":24,"key":"gumti","en":"Gumti","bn":"গোমতী","waterType":3,"flow":1.0,"biwtaClass":4,"lines":[[[43189.4,35291.3],[43066.3,35264.5],[42917.7,35379.3],[42903.4,35193.4],[42731.5,35287.8],[42564.6,35208.0],[42387.2,35301.4],[42303.9,35166.3],[42205.3,35310.9],[42186.5,35241.4],[42034.9,35201.2],[41942.8,35336.9],[41913.7,35231.9],[41713.3,35309.1],[41653.4,35245.4],[41777.4,35185.8],[41651.8,35067.8],[41686.7,34779.3],[41628.4,34699.4],[41687.3,34570.3],[41611.3,34569.0],[41745.6,34409.2],[41615.6,34435.0],[41498.5,34283.2],[41564.8,34175.7],[41488.9,34168.2],[41487.2,34080.4],[41368.4,34219.7],[41380.8,34139.8],[41260.3,34103.3],[41255.2,34015.1],[41313.8,34028.1],[41244.6,33882.3],[41120.7,33914.6],[41018.2,33810.8],[40926.5,33991.0],[40985.1,34098.7],[40798.4,34080.6],[40824.8,34219.2],[40792.2,34134.9],[40642.2,34118.1],[40562.3,34133.0],[40600.1,34239.5],[40404.3,34147.8],[40229.1,34175.7],[40070.3,34018.1],[40061.6,34083.7],[39929.2,34113.0],[39868.8,33970.2],[39691.0,33951.0],[39531.6,34171.0],[39147.9,34268.8],[39095.9,34343.9],[39017.2,34298.1],[38797.7,34492.6],[38848.4,34566.4],[38760.8,34632.9],[38775.4,34718.9],[38630.7,34618.3],[38510.0,34676.4],[38441.4,34530.4],[38365.3,34687.8],[38276.5,34610.1],[38050.2,34609.0],[38040.1,34709.1],[37911.4,34656.2],[37800.8,34485.3],[37764.9,34586.2],[37719.5,34535.9],[37665.5,34661.4],[37395.4,34797.4],[37385.7,34907.6]],[[36107.7,34660.2],[36048.5,34554.9],[35950.5,34553.4],[35924.0,34407.4],[36008.2,34372.3],[35846.5,34163.4],[35746.4,34149.7],[35631.4,33861.1],[35465.6,33813.5],[35377.9,33860.5],[35313.6,33601.2],[34994.2,33500.5],[34983.2,33357.4],[34785.2,33366.4],[34686.6,33288.9],[34579.2,33004.5],[34429.7,32968.2],[34157.0,33035.3],[33805.4,32867.8],[33613.6,32938.5],[33554.1,32861.3],[33345.7,32973.5],[33310.2,33111.3]],[[43000.9,33019.9],[42976.4,33114.5],[43059.5,33269.1],[42986.9,33349.7],[43116.9,33542.4],[43017.3,33697.2],[43189.0,33884.6],[43164.3,34035.0],[43341.2,34719.0]],[[33309.9,33112.3],[33350.7,33224.2],[33255.6,33390.7],[33138.6,33362.6],[33167.8,33481.1],[33029.2,33607.8],[32974.5,33828.1],[32550.3,33961.2]],[[43103.7,32542.6],[43029.1,32579.0],[42958.7,32786.1],[43000.9,33019.9]],[[43341.2,34719.0],[43268.5,34763.8],[43124.6,34715.1],[43044.5,34827.7],[43189.4,35291.3]]]},{"id":25,"key":"dakatia","en":"Dakatia","bn":"ডাকাতিয়া","waterType":3,"flow":0.6,"biwtaClass":4,"lines":[[[35264.6,38275.2],[35227.9,38210.9],[35068.2,38273.3],[34808.5,38245.8],[34711.9,37905.0],[34046.9,37723.7],[34059.9,37628.4],[33921.4,37650.4],[33671.8,37462.1],[33505.8,37454.8],[33478.0,37267.9],[33349.9,37336.8],[33303.9,37240.8],[33075.4,37342.4],[32959.4,37293.5],[32934.5,37386.3],[32820.8,37391.8],[32833.2,37469.4],[32666.2,37661.3],[32525.4,37565.7],[32448.1,37623.0],[32463.9,37535.0],[32398.5,37627.0],[32358.3,37557.7],[32291.8,37604.8],[32288.8,37440.4],[32167.0,37652.0],[32025.3,37523.3],[32057.9,37458.0],[31878.2,37596.3],[31968.9,37392.1],[31912.2,37382.7],[31839.5,37507.2],[31703.7,37455.8],[31784.3,37651.1]],[[31730.7,38826.8],[31660.3,38696.0],[31796.6,38728.0],[31822.4,38817.3],[31964.8,38814.8],[31898.8,38689.5],[32122.4,38481.8],[31997.3,38457.6],[32026.0,38386.8],[31905.8,38208.2],[32011.1,38278.9],[32099.4,38087.4],[31746.5,38012.6],[31995.1,37859.8],[31856.2,37853.4],[31841.2,37742.6],[31751.3,37883.6],[31653.5,37900.7],[31710.9,37719.0],[31807.3,37652.7],[31669.9,37672.1],[31399.4,37498.8],[31406.4,37793.9],[31323.8,37749.4],[31301.4,37580.0],[30946.6,37472.6]],[[31926.1,40236.5],[31975.7,40150.4],[31917.9,40160.4],[31870.0,40051.7],[31914.3,40021.0],[31876.3,39911.4],[31928.7,39899.6],[31825.7,39668.3],[32045.4,39603.5],[32107.8,39706.7],[32280.6,39704.0],[32343.5,39592.1],[32268.9,39570.0],[32228.1,39435.0],[32080.9,39464.7],[32044.7,39547.5],[31995.7,39503.8],[32096.3,39434.2],[31998.4,39327.0],[32068.3,39193.3],[31949.6,39228.2],[31881.6,39115.6],[31974.3,39084.3],[31961.4,38985.0],[32135.0,38911.8],[31967.9,38871.9],[31855.4,38979.7],[31803.7,38842.3],[31730.7,38826.8]],[[35919.9,37479.2],[35663.0,37609.4],[35418.4,37632.4],[35307.2,37749.5],[35282.5,38142.5],[35339.6,38188.7]],[[35185.8,38703.3],[35485.8,38725.5],[35537.7,38845.8],[35708.3,38870.6],[35772.9,39018.4]],[[37340.8,37427.9],[37387.8,37501.5],[37447.8,37459.2],[37497.5,37498.1],[37307.4,37618.4],[37457.8,37902.0]]]},{"id":26,"key":"arial_khan","en":"Arial Khan","bn":"আড়িয়াল খাঁ","waterType":2,"flow":1.0,"biwtaClass":3,"lines":[[[25791.1,34661.2],[25585.7,34849.9],[25328.3,34753.1],[25467.7,35141.8],[25263.4,35369.8],[25342.7,35728.4],[25403.1,35767.1],[25482.2,35703.4],[25462.1,35492.1],[25640.6,35636.1],[25726.3,35831.4],[25776.2,36291.1],[25891.4,36575.5],[25691.6,36678.1],[25707.1,37010.3],[25961.5,37310.0],[26472.9,37301.8],[26793.1,37583.6],[26821.0,37651.3],[26723.2,37765.4],[26689.7,38062.6],[26878.7,38050.1],[27002.5,37818.4],[27075.6,37827.0],[26955.0,38178.4],[27121.5,38643.2],[27407.4,38589.5],[27578.0,38841.0],[27938.8,38832.0],[27932.0,38913.4],[27692.7,39163.6],[27905.4,39268.1],[27908.8,39385.5],[27639.9,39349.4],[27410.0,39497.3],[27510.9,39610.1],[27717.0,39456.2],[27950.6,39654.9],[27966.4,39728.1],[27755.5,39849.5],[27665.5,40142.8],[27908.3,40103.0],[27997.7,40196.7]],[[27997.7,40196.7],[28025.8,40407.1],[28162.2,40535.6],[28476.3,40420.7],[28617.4,40483.9],[28519.1,41069.5],[28426.7,41089.0],[28255.2,40932.4],[28136.6,40973.1],[28144.8,41429.4]]]},{"id":27,"key":"gorai","en":"Gorai-Madhumati","bn":"গড়াই-মধুমতী","waterType":2,"flow":0.9,"biwtaClass":3,"lines":[[[19997.0,34432.7],[20481.2,34726.8],[20533.9,34866.9],[20479.3,35383.7],[20669.2,35983.2],[20275.3,35899.6],[20244.0,36027.4],[20563.5,36163.2],[20633.7,36268.8],[20656.3,36731.7],[21047.1,36680.7],[20983.3,37046.1],[20723.0,37041.2],[20721.9,37300.5],[20805.6,37366.6],[21196.1,37373.4],[21228.1,37458.0],[21126.8,37577.4],[21171.7,37704.6],[21261.3,37725.6],[21367.3,37630.3],[21432.1,37694.9],[21398.8,37837.4],[21136.7,38172.4],[21632.0,38145.2],[21977.5,38285.7],[21895.4,38448.9],[21494.7,38736.7],[21372.6,38683.7],[21277.8,38492.3],[21210.5,38497.4],[21187.7,38729.0],[21320.6,38993.7]],[[15439.0,29370.0],[15523.2,29811.8],[16140.8,30091.1],[16165.3,30548.4],[16270.0,30590.5],[16698.7,30520.5],[16930.9,30980.7],[17115.8,31076.7],[17144.3,31334.2],[17042.7,31444.1],[16846.1,31494.9],[16858.0,31625.7],[17193.5,31844.4],[17479.4,31863.2],[17506.7,32057.1],[17968.6,32584.8],[18189.8,32622.6],[18425.3,32415.5],[18518.5,32416.4],[18678.0,32630.0],[18840.9,32699.1],[18872.0,32761.6],[18767.5,32848.6],[18823.6,32932.3],[19117.6,32935.3],[19327.2,33055.4],[19360.5,33125.1],[19306.1,33236.3],[19107.8,33360.1],[19116.6,33420.2],[19300.4,33425.2]]]},{"id":28,"key":"kirtankhola","en":"Kirtankhola","bn":"কীর্তনখোলা","waterType":4,"flow":0.9,"biwtaClass":1,"lines":[[[28977.8,42434.0],[29000.1,42695.9],[28816.6,42892.5],[28975.3,43017.7],[28971.7,43080.3],[28720.6,43129.1],[28531.1,42887.9],[28462.0,42997.1],[28531.6,43227.3],[28498.0,43318.8],[28371.0,43399.2],[28061.9,43949.3],[27992.5,43961.3],[27836.6,43780.6]],[[28385.6,43318.9],[28384.3,43318.8]]]},{"id":29,"key":"tentulia","en":"Tentulia","bn":"তেঁতুলিয়া","waterType":4,"flow":1.2,"biwtaClass":3,"lines":[[[29488.6,49762.5],[30125.5,48707.1],[30413.2,48436.8],[30572.7,48371.1]]]},{"id":30,"key":"bishkhali","en":"Bishkhali","bn":"বিষখালী","waterType":4,"flow":1.0,"biwtaClass":3,"lines":[[[26482.9,45786.8],[26281.0,46127.6],[26277.2,46382.5],[25911.9,46708.9],[25683.3,47128.5],[25493.8,47309.9],[25673.7,47924.4],[25650.9,48063.3],[25345.3,48294.4],[25233.4,48766.6],[24747.6,48967.5],[24787.4,49180.4],[25135.6,49281.1],[25185.0,49363.1],[24887.1,49606.8],[24753.9,49810.6]],[[24753.9,49810.6],[24808.3,50178.8],[24775.3,50395.6],[24712.7,50517.3],[24416.8,50652.8],[24318.2,50811.7],[24351.4,51047.5],[24531.8,51420.5]],[[26336.8,44185.3],[26464.8,44650.1],[26617.4,44745.2],[26412.6,45197.8],[26402.1,45439.3],[26638.5,45374.9],[26688.6,45423.1],[26684.2,45517.4],[26505.2,45653.1],[26482.9,45786.8]]]},{"id":31,"key":"payra","en":"Payra-Burishwar","bn":"পায়রা-বুড়ীশ্বর","waterType":4,"flow":1.0,"biwtaClass":3,"lines":[[[28229.9,45640.9],[28036.6,45978.2],[27635.7,45945.4],[27598.1,46261.3],[27251.6,46661.1],[27155.2,47321.2],[27023.9,47394.9],[26707.7,47375.2],[26588.4,47568.6],[26701.2,48102.7],[26715.0,48583.0],[26913.8,48982.3],[26751.3,49356.5],[26686.7,49797.6],[26500.0,49872.6],[26163.0,49813.7],[25840.8,50232.2],[25512.3,50491.4],[25262.5,50940.0],[25163.0,51448.9]]]},{"id":32,"key":"bhairab","en":"Bhairab","bn":"ভৈরব","waterType":4,"flow":0.6,"biwtaClass":3,"lines":[[[18616.2,36596.9],[18735.0,36613.9],[18834.0,37127.4],[18711.6,37177.6],[18583.9,37129.9],[18574.8,37239.6],[18484.2,37313.8],[18766.9,37444.2],[18779.6,38139.9],[18994.6,38435.1],[18808.1,38589.4],[18395.7,38605.4],[18240.9,38730.6],[18262.1,38974.7],[18109.2,39185.7],[18270.8,39393.7],[18310.4,39588.6],[18563.0,39903.4],[19009.2,39932.3],[19190.8,40277.4],[19254.0,40565.2],[19559.0,40834.3],[19696.5,41465.4],[19940.2,41486.4],[20017.4,41738.1],[19967.8,41885.4],[20149.9,42055.8]],[[18240.6,38697.0],[18108.7,38489.7],[17934.9,38543.0],[17956.4,38697.8],[17826.8,38648.3],[17787.8,38557.3],[17892.4,38546.3],[17896.6,38477.5],[17603.4,38408.4],[17663.3,38362.3],[17586.6,38183.7],[17392.7,38114.3],[17401.1,37985.8],[17277.8,38062.6],[17329.9,38226.4],[17185.2,38195.7],[17306.3,38517.2],[17270.5,38608.7],[17112.8,38489.3],[16903.3,38509.4],[16707.0,38384.9],[16652.6,38243.8]]]},{"id":33,"key":"rupsha","en":"Rupsha","bn":"রূপসা","waterType":4,"flow":1.0,"biwtaClass":1,"lines":[[[20149.9,42055.8],[20267.2,42221.6],[20239.6,42632.1],[19681.8,42935.6]]]},{"id":34,"key":"pasur","en":"Pasur","bn":"পশুর","waterType":5,"flow":1.2,"biwtaClass":1,"lines":[[[20829.9,47209.7],[20350.2,48007.1],[20316.8,48492.5],[19917.1,48837.4],[19920.8,49007.1],[20341.8,49633.4],[20376.1,49856.1],[19985.7,50753.8],[19752.3,51542.0],[19237.4,54086.4]],[[19681.8,42935.6],[19644.0,43039.6],[19767.7,43427.8],[19654.9,44274.2],[20141.8,45032.5],[20271.9,45517.8],[20334.6,46140.0],[20639.2,46711.6],[20745.9,47250.6]],[[20780.9,45160.0],[20837.6,45406.2],[20597.0,45483.0],[20495.4,45862.0],[20315.8,45908.9]],[[21258.6,45031.0],[21261.2,44953.1],[21117.6,45067.6],[20850.7,44966.8],[20780.9,45160.0]],[[20745.9,47250.6],[20748.0,47262.4]]]},{"id":35,"key":"sibsa","en":"Sibsa","bn":"শিবসা","waterType":5,"flow":1.1,"biwtaClass":2,"lines":[[[17889.9,41998.9],[17756.7,42073.9],[17764.0,42378.1],[17978.8,42562.9],[18066.5,42854.7],[18204.2,42875.0],[18178.4,43023.5],[18372.5,43083.6],[18403.2,43359.7],[18504.9,43485.1],[18385.5,43656.7],[18390.3,43764.6],[18613.6,44242.1],[18400.6,44759.0],[18634.6,45032.5],[18487.3,45317.2],[18624.7,45684.4],[18660.8,46016.2]],[[19080.1,46041.9],[18949.1,46271.4],[19038.9,46383.4],[18908.9,46431.4],[19028.8,46648.0],[18877.6,46549.0]],[[18877.6,46549.0],[18750.7,46577.8]],[[18660.8,46016.2],[18661.1,46018.6]]]},{"id":36,"key":"kobadak","en":"Kobadak","bn":"কপোতাক্ষ","waterType":4,"flow":0.5,"biwtaClass":4,"lines":[[[15468.4,39145.8],[15447.5,39304.3],[15275.6,39521.1],[15354.8,39685.5],[15253.7,39714.0],[15006.4,40106.5],[15063.6,40285.8],[15362.6,40123.1],[15533.9,40159.1],[15529.8,40323.3],[15419.1,40328.9],[15431.1,40425.6],[15245.5,40420.0],[15279.5,40522.5],[15106.8,40700.8],[15352.9,40881.5],[15410.1,40776.9],[15328.5,40709.0],[15479.3,40643.6],[15425.4,40730.4],[15593.9,40830.7],[15719.8,41087.8],[15744.6,41233.1],[15527.6,41100.0],[15423.4,41255.7],[15624.1,41449.5],[15557.0,41691.7],[15637.3,41883.1],[15785.7,41966.6],[15818.9,41856.8],[15933.0,41956.0],[15921.6,42119.0],[15763.0,42190.5],[15846.5,42299.9]],[[16058.6,42305.5],[16001.1,42582.2],[16129.8,42741.4],[16233.9,42672.1],[16296.0,42842.8],[16697.0,43066.5],[16894.5,42767.7],[17008.5,43050.7],[17440.9,43356.5],[17453.4,43460.8],[17367.8,43562.8],[17224.8,43395.7],[17071.0,43381.5],[16965.7,43182.1],[16970.2,43699.4],[17413.7,43894.9],[17332.0,43980.0]],[[17332.0,43980.0],[17040.5,44142.6],[17245.7,44175.6],[17239.8,44412.4],[17433.0,44698.6],[17446.1,44856.7],[17534.7,44816.6],[17656.6,44928.9],[18022.4,44884.5],[18040.6,45300.9],[18228.4,45391.1],[18437.8,45375.6]],[[16919.4,46653.7],[16909.4,46821.5],[16696.0,46958.3],[16777.4,47047.8],[16913.1,46939.7],[17006.9,46984.1],[17123.9,47304.2],[16908.9,47284.9]],[[16942.3,45957.8],[16963.0,46110.0],[16826.9,46153.6],[16759.3,46374.6],[16919.4,46653.7]],[[16908.9,47284.9],[16881.5,47405.7],[17145.8,47722.1],[17172.8,47881.9]]]},{"id":37,"key":"ichamati","en":"Ichamati","bn":"ইছামতী","waterType":4,"flow":0.7,"biwtaClass":3,"lines":[[[11440.7,37197.5],[11741.3,37327.0],[11793.4,37419.8],[11369.6,37387.3],[11354.4,37558.1],[11270.0,37649.2],[11395.6,37640.2],[11487.6,37733.7],[11797.3,37710.6],[11844.2,37775.9],[11892.8,37707.1],[11919.5,37922.6],[11788.0,37946.4],[11917.2,38058.3],[11905.0,38186.6],[12054.8,38320.3],[11912.3,38381.5],[12217.1,38642.2],[12006.6,38676.5],[11983.0,38743.0],[12006.4,38835.9],[12167.6,38877.0],[12080.3,38971.9],[12141.6,39021.1],[12078.3,39044.4],[12059.4,39289.3],[12135.2,39307.0],[12193.5,39224.3]],[[13271.0,41159.7],[12788.1,41376.7],[12692.3,41645.4],[12770.7,41799.3],[12601.0,41841.6],[12685.1,42039.2],[12775.8,42046.8],[12554.4,42179.9],[12591.8,42281.8],[12646.9,42317.0],[12692.1,42206.2],[12830.6,42326.9],[12601.1,42620.4],[12596.2,42765.7],[12766.4,42803.4],[12693.0,42964.9],[12620.5,42833.7],[12558.2,42949.7],[12401.4,42904.0],[12475.0,42818.4],[12340.0,42795.7],[12387.5,42908.3],[12327.4,42989.2],[12351.4,43253.7],[12763.4,43298.1]],[[12763.4,43298.1],[12754.4,43443.4],[12890.5,43451.8],[12912.8,43756.7],[13380.9,43615.8],[13605.0,43991.7],[13637.3,44275.1],[13898.9,44282.0],[13869.9,44395.6],[13689.2,44576.9],[13671.2,44915.9],[13913.9,45034.2],[14048.6,45616.8],[14272.8,45925.0],[14212.5,46192.4],[14303.8,46385.7],[14036.2,46596.3],[14214.0,46808.5],[14142.6,46972.9],[14198.7,47100.3],[14152.2,47531.6],[14327.9,47561.6],[14547.9,47815.2],[14541.9,47882.5],[14295.6,47857.1],[14261.6,47973.1],[14511.2,48146.9],[14472.2,48315.6],[14656.0,48266.1],[14722.4,48611.7],[15030.7,48932.0]],[[12834.6,39955.6],[12727.2,39908.2],[12794.3,40008.1],[12934.1,40024.6],[12924.8,40166.4],[12990.1,40265.3],[12836.1,40412.1],[12868.5,40661.3],[12971.1,40570.9],[13212.4,40554.6],[13213.3,40712.4],[13154.5,40757.3]],[[15030.7,48932.0],[14958.7,49275.1],[15020.2,49463.2],[15092.8,49503.8],[15232.8,49366.4],[15315.3,49463.2],[14846.8,49863.2]],[[13272.5,40862.7],[13370.1,40941.0],[13239.3,40988.6],[13300.2,41073.0],[13271.0,41159.7]]]},{"id":38,"key":"raimangal","en":"Raimangal","bn":"রায়মঙ্গল","waterType":5,"flow":1.1,"biwtaClass":2,"lines":[[[13999.8,48911.9],[14451.3,48891.8],[14504.0,48951.0],[14527.1,49377.2],[14859.2,49649.7],[14846.8,49863.2]]]},{"id":39,"key":"matla","en":"Matla","bn":"মাতলা","waterType":5,"flow":1.1,"biwtaClass":3,"lines":[[[10992.4,47552.5],[11039.0,47924.9],[10879.0,48157.9],[10805.1,48427.2],[10542.4,48692.8],[10623.9,48820.5],[10941.1,48776.5],[11024.9,48891.1],[10727.6,49286.6],[10631.6,49613.4],[10481.2,49851.9],[10486.7,49968.3],[10721.0,50288.4],[10741.9,50606.3],[10651.2,50840.5],[10443.3,51101.6],[10374.7,51344.2],[10424.0,51675.9],[10527.6,51850.4],[10969.7,51979.6],[11053.0,52146.0],[10892.6,53367.7],[10710.8,53716.1],[10780.8,54743.8],[10758.1,56045.1]]]},{"id":40,"key":"hooghly","en":"Hooghly","bn":"হুগলী","waterType":10,"flow":1.2,"biwtaClass":1,"lines":[[[6663.6,26024.7],[6598.7,26139.5],[6744.2,26247.4],[6817.9,26461.5],[6707.4,26602.5],[6830.2,26909.0],[6802.1,27147.5],[6607.3,27532.5],[6505.7,28062.2],[6246.0,28546.8],[6323.9,28983.9],[6092.7,29002.7],[6066.3,29088.1],[6212.5,29111.3],[6237.2,29172.7],[6007.4,29249.4],[6276.5,29733.0],[6148.4,29830.3],[6132.2,29946.6],[6392.9,30412.2],[6277.7,30414.9],[6175.8,30551.2],[6186.4,30636.8],[6499.5,30763.2],[6593.2,30921.1],[6592.8,31055.1],[6482.9,31158.2],[6474.4,31254.8]],[[5191.0,24341.9],[5461.1,24436.7],[5817.5,24391.6],[5805.0,24500.6],[5566.1,24658.3],[5838.9,24939.1],[6355.9,25150.8],[6374.0,25286.1],[6206.2,25422.4],[6345.5,25484.1],[6598.0,25379.5],[6708.8,25400.7],[6625.6,25539.3],[6378.5,25577.2],[6699.3,25931.2],[6663.6,26024.7]],[[6618.8,33307.5],[6700.2,33347.6],[6586.0,33438.8],[6572.6,33558.5],[6712.6,33733.7],[6853.0,33766.9],[6984.6,33676.0],[7172.3,33749.0],[7066.4,33880.1],[6786.3,33942.0],[6775.8,34066.2],[6863.0,34140.7],[7193.5,33912.8],[7481.1,33997.9],[7762.9,33918.5],[7971.8,34350.1],[7877.6,34638.6],[7635.4,34640.7],[7926.3,34939.3],[7857.2,35238.5],[7999.9,35335.4],[7974.1,35403.8]],[[7957.9,35473.9],[7724.9,36052.0],[7779.3,36180.0],[7955.3,36300.4],[7954.8,36399.6],[7893.3,36422.5],[7510.9,36113.0],[7442.4,36141.0],[7724.8,36692.7],[7485.4,37116.0],[7852.3,37498.0],[8305.7,37698.4],[8423.2,37707.1],[8712.0,37494.5],[8828.3,37498.5],[8930.0,37594.7],[8960.3,37784.9],[8670.2,38081.6],[8693.1,38538.9],[9098.3,38589.7],[9290.8,38686.4]],[[9290.8,38686.4],[9327.6,38903.3],[9203.1,38998.4],[9049.6,39281.7],[8752.6,39315.9],[8578.7,39848.4],[8337.8,39953.4],[8221.2,40243.9]],[[6091.6,31530.9],[6025.7,31582.2],[6090.9,31835.9],[5909.1,31927.6],[5814.3,32179.2],[5626.7,32264.8],[5453.0,32654.7],[5486.7,32774.9]]]},{"id":41,"key":"haldi","en":"Haldi","bn":"হলদি","waterType":10,"flow":0.8,"biwtaClass":3,"lines":[[[2421.2,49345.2],[2571.6,49336.3],[3000.8,49663.6],[3215.3,49720.9]],[[3692.3,50061.2],[3974.8,50058.0]],[[3215.3,49720.9],[3513.1,49922.6]],[[3513.1,49922.6],[3636.3,50052.5]],[[4147.6,50267.2],[4244.0,50350.8],[4347.2,50701.0],[4675.0,50999.4]],[[2348.7,49341.0],[2421.2,49345.2]]]},{"id":42,"key":"karnaphuli","en":"Karnaphuli","bn":"কর্ণফুলী","waterType":6,"flow":1.0,"biwtaClass":3,"lines":[[[48813.7,40822.5],[48924.2,40958.7],[48965.3,41151.7],[48894.3,41339.0],[49012.0,41504.8],[48936.6,41539.0],[48860.2,41801.1],[48993.4,41940.6],[48924.9,42000.4],[48954.8,42174.6],[48803.2,42133.6],[48993.4,42585.5],[48891.8,42706.5],[49028.7,42784.8],[48983.7,43171.7],[48619.9,43099.9],[48539.1,43003.9],[48412.0,43056.7],[48368.1,42756.6],[48221.5,42573.5],[48097.6,42677.3],[48125.0,42838.5],[47948.7,42809.0],[47919.6,42976.0],[47814.2,42965.1],[47793.8,43042.1]],[[47348.0,45660.0],[47385.9,45781.9],[47478.9,45829.9],[47312.8,45937.8],[47136.6,45835.5],[47145.5,45598.8],[46899.2,45672.5],[46485.1,45501.5],[46364.0,45651.4],[46474.6,45861.3],[46051.8,46111.7],[45748.3,46184.1],[45347.6,46049.0],[45221.9,46150.5],[45166.6,46412.2],[44978.0,46545.7],[44800.8,46558.2],[44476.3,46436.4],[44106.2,46485.8],[43851.8,46713.1],[43639.4,47366.5],[43470.3,47529.1]],[[47793.8,43042.1],[47711.0,43070.5],[47715.0,43228.3],[47482.8,43244.5],[47380.2,43361.4],[47369.9,43582.5],[47485.1,43673.4],[47421.3,43771.4]],[[43465.4,47530.6],[43197.3,47587.3],[42906.4,47831.7],[42924.1,48035.9],[43219.3,48141.9],[43304.3,48254.3],[43228.8,48426.2],[42976.0,48649.2]],[[47616.9,45218.6],[47537.4,45364.5],[47457.7,45309.0],[47386.7,45404.3],[47345.2,45654.7]],[[44776.0,46547.0],[44634.5,46562.5],[44532.6,46456.2]]]},{"id":43,"key":"sangu","en":"Sangu","bn":"সাঙ্গু","waterType":6,"flow":1.0,"biwtaClass":4,"lines":[[[48921.4,52347.5],[48988.7,52273.1],[48900.5,52279.6],[48820.9,52044.4],[48686.2,52100.6],[48595.4,52060.1],[48513.7,51799.7],[48569.3,51753.3],[48635.5,51846.0],[48750.4,51737.1],[48766.9,51506.3],[48882.3,51411.5],[48778.7,51342.4],[49112.1,51119.2],[49084.8,50962.6],[49231.2,50903.2],[49245.0,50808.5],[49067.6,50741.3],[49129.7,50582.4],[48885.4,50513.0],[48822.2,50426.3],[48561.7,50419.0],[48479.1,50481.2],[48454.5,50331.0],[48360.5,50251.9],[48428.6,50123.5],[48364.7,49905.4],[48169.1,50012.1],[48166.7,49799.2],[47998.9,49846.6],[48052.4,49767.2],[47901.3,49588.6],[47847.6,49704.2],[47652.9,49724.1],[47559.0,49298.2],[47332.8,49316.7],[47285.5,48930.8],[47143.4,48991.9],[47088.0,48806.1],[46961.4,48842.4],[46914.6,48732.9],[46758.6,48634.2],[46717.8,48684.5],[46830.4,48840.1],[46763.6,48854.3]],[[51185.2,58442.9],[51094.3,58381.2],[51076.9,58247.7],[51150.2,58222.5],[51104.1,58112.2],[51110.1,58004.1],[51186.3,57958.4],[51167.5,57834.1],[51119.9,57715.1],[51094.3,57775.2],[50937.7,57712.5],[51034.8,57676.3],[50893.0,57701.8],[50868.6,57564.8],[50940.1,57606.3],[50952.7,57530.3],[50851.5,57518.1],[50838.4,57401.3],[51007.8,57319.8],[50960.5,57162.4],[50916.9,57186.9],[50842.3,57084.9]],[[51177.8,59239.2],[51286.8,59211.8],[51318.9,59082.2],[51253.0,59022.6],[51361.5,58844.1],[51271.7,58782.1],[51275.5,58661.7],[51159.3,58655.4],[51246.0,58537.0],[51185.2,58442.9]],[[50842.3,57084.9],[50724.7,56901.3],[50821.0,56838.8],[50763.4,56715.8],[50830.7,56612.5],[50650.6,56515.7],[50596.7,56238.9],[50716.3,56262.4],[50815.1,56141.6],[50745.3,55982.6],[50821.6,55865.6],[50601.4,55849.8]],[[46763.6,48854.3],[46595.5,48860.1],[46586.8,48773.2],[46457.4,48792.5],[46538.7,48993.4],[46431.9,48856.7],[46299.7,48892.5],[46279.3,48984.0],[46393.8,49242.4],[46229.5,49171.1],[46169.9,49279.9],[46246.6,49714.8],[46157.6,49692.2],[46018.6,49368.7],[45663.8,49378.2]],[[49432.9,53272.9],[49429.4,53097.5],[49353.3,53184.5],[49370.2,53098.8],[49198.7,52891.8],[49287.6,52848.7],[49278.8,52790.4],[49015.4,52573.7],[49088.9,52476.2],[48921.4,52347.5]]]},{"id":44,"key":"matamuhuri","en":"Matamuhuri","bn":"মাতামুহুরী","waterType":6,"flow":1.0,"biwtaClass":4,"lines":[[[50027.4,58094.9],[50047.2,57831.8],[49805.5,57684.0],[49811.8,57427.8],[49629.0,57281.8],[49627.7,57178.1],[49570.1,57185.2],[49560.0,56982.8],[49456.9,56926.9],[49447.6,56784.0],[49362.9,56759.1],[49393.7,56688.0],[49308.0,56655.6],[49363.2,56543.1],[49238.6,56530.1],[49274.7,56220.7],[49171.1,56212.8],[49249.4,56180.4],[49248.0,56107.8],[49063.3,55988.5],[49049.1,55866.5],[48863.8,55813.5],[48762.5,55551.2],[48751.2,55646.9],[48549.9,55572.3],[48542.4,55446.4],[48427.6,55477.7],[48364.7,55397.8],[48436.6,55337.9],[48367.0,55296.4],[48227.2,55358.0],[48243.4,55142.4],[48170.1,55115.4]]]},{"id":45,"key":"bakkhali","en":"Bakkhali","bn":"বাঁকখালী","waterType":6,"flow":0.7,"biwtaClass":4,"lines":[[[47540.5,56411.9],[47493.9,56375.9],[47395.4,56496.9],[47544.4,56655.6],[47503.4,56829.0],[47420.5,56786.3],[47315.1,56977.6],[47211.5,56954.5],[47244.5,57001.3],[47187.5,57059.9],[47139.9,56994.2],[47152.1,57086.3],[47007.6,57313.5],[46841.8,57278.3],[46755.9,57334.1],[46654.9,57253.3],[46679.2,57416.2],[46568.5,57359.4],[46518.8,57474.1],[46247.0,57588.7],[46112.8,57424.3],[46108.7,57702.8],[45732.7,57623.8],[45732.5,57533.8],[45486.2,57598.5],[45435.9,57530.9],[45380.9,57597.9],[45376.8,57515.3],[45323.7,57577.0],[45256.9,57520.3],[45290.1,57412.2],[45123.0,57402.6],[45085.7,57289.9],[44926.2,57258.7],[44925.2,57335.3],[44705.5,57239.9]],[[47423.2,55740.6],[47496.2,55792.7],[47498.8,55934.7],[47633.4,56168.6],[47540.5,56411.9]]]},{"id":46,"key":"feni","en":"Feni","bn":"ফেনী","waterType":3,"flow":0.8,"biwtaClass":4,"lines":[[[43175.3,39096.0],[43089.1,39114.9],[43116.6,39220.0],[43052.9,39214.8],[42991.9,39323.5],[42869.6,39337.3],[42815.7,39231.5],[42659.7,39261.9],[42759.2,39607.8],[42670.7,39730.4],[42609.3,39569.2],[42632.9,39660.3],[42490.9,39757.4]],[[44224.2,40570.1],[43924.6,40577.9],[43831.2,40488.6],[43678.6,40509.6],[43560.1,40424.6],[43496.4,40467.3],[43428.9,40373.3]],[[42114.0,40169.2],[42006.2,40159.4],[41990.7,40231.5],[41873.4,40152.8],[41777.6,40251.4],[41691.7,40283.5],[41659.5,40225.5],[41603.6,40289.0],[41466.6,40234.3],[41417.2,40295.0],[41343.8,40198.0],[41246.6,40461.2],[41133.9,40452.4],[41141.9,40641.8],[41075.1,40723.5]],[[42658.9,37027.3],[42715.4,37203.4],[42682.8,37328.0],[42755.0,37325.6],[42833.2,37504.9],[42823.3,37722.0]],[[42759.7,36413.8],[42565.8,36581.4],[42538.7,36689.0],[42528.5,36949.7],[42658.9,37027.3]],[[43015.9,38301.4],[43067.5,38413.8],[43013.8,38534.8],[43075.9,38548.3],[43043.0,38671.8],[43109.7,38783.6],[43064.7,38939.3],[43184.3,38930.1]]]},{"id":47,"key":"naf","en":"Naf","bn":"নাফ","waterType":11,"flow":1.0,"biwtaClass":3,"lines":[[[46813.9,60499.1],[46998.6,60468.7],[47060.7,60625.3],[47255.9,60735.3],[47312.3,61116.6],[47658.1,61505.4],[47559.3,61919.2],[47767.3,62499.8],[47736.0,62900.9],[47890.7,63222.0],[48117.7,63448.9],[48364.1,63975.8],[48659.9,65079.7],[48625.0,65212.9]]]},{"id":48,"key":"mayu","en":"Mayu","bn":"মায়ু","waterType":6,"flow":0.9,"biwtaClass":3,"lines":[[[48946.7,59570.3],[49066.6,59571.3],[49102.2,59734.6],[49200.0,59804.6],[49150.8,59889.3],[49198.2,59895.1],[49263.1,60121.8],[49224.3,60192.3],[49291.6,60301.8],[49221.8,60352.7],[49239.8,60438.0],[49293.8,60542.7],[49374.9,60515.4],[49399.5,60627.3],[49344.3,60649.6],[49535.3,61018.7],[49582.6,61300.2]],[[50784.2,64658.2],[50870.0,64978.2],[51001.9,65034.9],[50898.4,65214.7],[51063.7,65230.4],[50892.0,65360.2],[51069.7,65705.5],[51208.5,65780.9],[51407.1,65612.0],[51518.3,65631.6],[51948.6,66436.6],[52268.6,66684.4],[52488.4,67186.1],[52426.9,67805.4],[52677.0,68307.9],[52775.2,68951.8],[52682.2,70095.5],[52815.6,70577.1],[52736.6,70949.6]],[[49582.6,61300.2],[49500.0,61342.9],[49513.4,61556.7],[49797.2,61882.6],[49751.5,61977.2]],[[50223.6,62361.1],[50172.9,62391.8],[50264.6,62570.8],[50150.5,62569.5],[50181.1,62771.6],[50326.7,62782.7],[50360.8,62966.1],[50454.9,62881.0],[50470.9,63136.2]],[[49751.5,61977.2],[49838.6,62053.3],[49890.1,61971.1],[49886.9,62048.3],[50148.9,62226.8],[50085.7,62288.4],[50223.6,62361.1]],[[50470.9,63136.2],[50362.5,63214.3],[50336.7,63341.5],[50495.4,63394.0],[50421.0,63721.3],[50640.8,63902.9],[50577.2,64325.8],[50740.4,64450.9],[50719.9,64591.2],[50784.2,64658.2]]]},{"id":49,"key":"kaladan","en":"Kaladan","bn":"কালাদান","waterType":6,"flow":1.0,"biwtaClass":3,"lines":[[[56160.2,42403.5],[56016.3,42267.8],[56086.9,42122.4],[56076.4,41945.0],[55858.2,41580.3],[55829.0,41401.2],[55658.2,41224.6],[55477.5,41165.2],[55423.4,40968.2],[55230.8,40917.8],[54994.5,40707.3],[54832.6,40886.3],[54517.4,40948.6],[54451.6,41226.0],[54532.3,41395.7],[54397.4,41601.1],[54378.1,41759.5],[54238.2,41871.6],[54325.1,42392.3],[54502.1,42501.4],[54349.6,42638.8],[54298.1,43083.2],[54535.6,43263.7],[54484.6,43780.2],[54540.1,44002.2],[54635.5,44047.5],[54677.5,44164.1],[54629.6,44744.8],[54484.9,44964.7],[54566.3,45195.1],[54489.9,45757.2],[54630.3,45968.9],[54528.5,46053.6],[54612.8,46475.2],[54691.7,46679.9],[54808.2,46727.8],[54831.6,46807.9],[54708.3,47011.9],[54499.8,46904.2],[54560.1,46782.3],[54409.3,46775.2],[53923.9,47205.0],[53763.3,47590.6],[53651.7,47595.2],[53589.3,47469.2],[53400.2,47430.8],[53351.3,47522.1],[53425.9,47620.1],[53379.6,47733.0],[53528.7,47903.7],[53452.5,48317.7],[53523.0,48583.0],[53562.0,49829.4],[53676.0,50474.9]],[[53676.0,50474.9],[53683.2,51236.9],[53634.2,51355.6],[53751.7,51615.8],[53751.7,51863.6],[53823.6,51934.4],[53762.2,52116.8],[53793.8,52439.2],[53862.2,52517.1],[53793.8,52623.4],[53771.0,53996.9],[53713.1,54074.8],[53386.7,54158.2],[53069.1,54094.4],[53067.4,54229.2],[52874.5,54270.0],[52899.0,54519.9],[52767.5,54578.5],[52823.6,54780.7],[52734.2,54931.5],[52725.4,55241.9],[52921.8,55584.4],[52830.6,55618.2],[52767.5,55547.2],[52546.4,55602.2],[52413.0,55840.1],[52528.8,56030.0],[52495.5,56204.0],[52604.3,56324.8],[52604.3,56845.0],[52816.5,56894.7],[52832.4,57017.3],[52974.4,57182.5],[53316.6,58357.2],[53448.2,58417.7],[53549.9,58803.5],[53730.6,58803.9],[53746.4,58968.9],[53923.6,59105.9],[54074.6,59815.6],[54192.1,59851.2],[54263.9,60075.5],[54442.9,60273.0],[54375.6,60385.5],[54411.3,60490.1],[54667.5,60696.6],[54790.3,60988.6],[54760.5,61193.4],[54951.8,61391.1],[54841.2,61569.3],[55028.8,61774.0],[54946.3,62089.3],[55151.6,62226.5],[55193.7,62338.9],[55060.4,62488.5],[55272.7,63387.0],[55220.0,63602.8],[54865.3,63704.9],[55034.0,64025.6],[55064.4,64368.5],[54779.3,65291.4],[54821.0,65361.2],[55327.5,65527.1],[55346.4,65751.4],[55230.2,66203.8],[55535.9,66683.8],[56004.5,66892.3],[56041.2,67162.8],[55924.4,67689.2],[55509.5,68660.3],[55428.9,69924.5],[55299.0,70291.4],[54583.1,71143.9],[54356.8,72131.2]]]}]`),E=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),D=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),O=(e,t,n=0)=>{let r=e*374761393+t*668265263+n*0x7fffffff|0;return(((r=Math.imul(r^r>>>13,0x4bf19f61))^r>>>16)>>>0)/4294967296},k=(e,t)=>{let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a);return(O(n,r)*(1-o)+O(n+1,r)*o)*(1-s)+(O(n,r+1)*(1-o)+O(n+1,r+1)*o)*s},A=(e,t,n)=>{let r=D((n-e)/(t-e));return r*r*(3-2*r)};function j(e,t){let n=1/0,r=w[0];for(let i of w){if(!i.mooring)continue;let a=Math.hypot(i.mooring[0]-e,i.mooring[1]-t);a<n&&(n=a,r=i)}return r}async function ee(e,t){let n=await fetch(`./world/`+e);if(!n.ok||!n.body)throw Error(e+` unavailable`);let r=new Uint8Array(await n.arrayBuffer());if(r.length===t)return r;let i=new Uint8Array(await new Response(new Blob([r]).stream().pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer());if(i.length!==t)throw Error(`Incomplete `+e);return i}var M=66564,te=new Uint8Array(3*M);te.fill(255,0,M),te.fill(250,M,2*M),te.fill(8,2*M);var ne=C.regionFile.planes,re=Object.fromEntries(ne.map((e,t)=>[e,t*65536])),ie=class{season=`pre_monsoon`;chunks=new Map;regions=new Map;pending=new Map;cx=-1;cz=-1;dir=-1;load(e,t,n=!1){if(!C.chunkMap[t]?.[e])return;n&&(e>>=2,t>>=2);let r=e+t*32,i=n?this.regions:this.chunks,a=n?r+2048:r;if(i.has(r))return;if(this.pending.has(a))return this.pending.get(a);let o=e+`_`+t,s=(n?ee(`region/`+o+`.rvr`,65536*ne.length):C.chunkMap[t][e]===`s`?Promise.resolve(te):ee(`chunks/`+o+`.rvc`,3*M)).then(e=>{i.set(r,e)}).finally(()=>this.pending.delete(a));return this.pending.set(a,s),s}async prepare(e,t){let n=Math.floor(e/2048),r=Math.floor(t/2048),i=[];for(let e=n-1;e<=n+1;e++)for(let t=r-1;t<=r+1;t++)i.push(this.load(e,t),this.load(e,t,!0));await Promise.all(i)}stream(e,t,n){let r=e>>11,i=t>>11,a=Math.round(n*4/Math.PI);if(this.cx===r&&this.cz===i&&this.dir===a)return;this.cx=r,this.cz=i,this.dir=a;for(let e of this.chunks.keys())Math.max(Math.abs((e&31)-r),Math.abs((e>>5)-i))>3&&this.chunks.delete(e);for(let e of this.regions.keys())Math.max(Math.abs((e&31)-(r>>2)),Math.abs((e>>5)-(i>>2)))>1&&this.regions.delete(e);let o=()=>{setTimeout(()=>{this.dir=1/0},3e3)};this.prepare(e,t).catch(o);for(let e=2;e<=3;e++){let t=r+Math.round(e*Math.sin(n)),a=i+Math.round(e*Math.cos(n));this.load(t,a)?.catch(o),this.load(t,a,!0)?.catch(o)}}reg(e,t,n){return this.regions.get((t>>13)+(n>>13)*32)?.[re[e]+(n>>5&255)*256+(t>>5&255)]??0}cell(e,t,n){return this.chunks.get((e>>11)+(t>>11)*32)?.[n*M+((t>>3&255)+1)*258+(e>>3&255)+1]??0}sample(e,t){let n=(e[t]-128)*.5;return this.season===`monsoon`&&n<=0&&e[2*M+t]===10&&e[t+M]<=3?5:this.season===`dry`&&n>0&&e[t+M]<3?-2:n}shore(e,t){let n=e/8-.5,r=t/8-.5,i=Math.floor(n),a=Math.floor(r),o=n-i,s=r-a,c=this.chunks.get((e>>11)+(t>>11)*32);if(!c||e<0||t<0||e>=C.worldM[0]||t>=C.worldM[1])return-64;let l=(a-(t>>11)*256+1)*258+i-(e>>11)*256+1,u=(this.sample(c,l)*(1-o)+this.sample(c,l+1)*o)*(1-s)+(this.sample(c,l+258)*(1-o)+this.sample(c,l+259)*o)*s;return Math.abs(u)>=40?u:u+((k(e*.045,t*.045)-.5)*9+(k(e*.15+9,t*.15)-.5)*3)*(1-Math.abs(u)/40)}depth(e,t){if(this.shore(e,t)<=0)return 0;let n=this.cell(e,t,1);return this.cell(e,t,0)<=128?this.season===`monsoon`&&this.cell(e,t,2)===10&&n<=3?.7:0:n/10+r[this.season].level}afloat(e,t,n){if(this.depth(e,t)>=n+.1&&this.shore(e,t)>2)return{x:e,z:t};for(let r=4;r<=512;r+=4)for(let i=0;i<32;i++){let a=e+r*Math.sin(i*Math.PI/16),o=t+r*Math.cos(i*Math.PI/16);if(this.depth(a,o)>=n+.1&&this.shore(a,o)>5)return{x:a,z:o}}throw Error(`No deep water nearby`)}},ae=1856,oe=2432,se;async function ce(){se=await ee(`region/guide.rvr`,ae*oe)}function le(e,t,n){if(!se||E(e,t)<80)return[e,t];let r=(e.z>>5)*ae+(e.x>>5),i=(t.z>>5)*ae+(t.x>>5),a=new Map([[r,0]]),o=new Map,s=[{id:r,f:0}],c=e=>Math.hypot(e%ae-i%ae,Math.floor(e/ae)-Math.floor(i/ae));for(let i=0;s.length&&i<1e5;i++){let{id:i}=s[0],l=s.pop();if(s.length){let e=0;for(;e*2+1<s.length;){let t=e*2+1;if(t+1<s.length&&s[t+1].f<s[t].f&&t++,s[t].f>=l.f)break;s[e]=s[t],e=t}s[e]=l}if(c(i)<=1.5){let n=[t];for(let e=i;e!==r;e=o.get(e))n.push({x:e%ae*32+16,z:Math.floor(e/ae)*32+16});return n.push({x:e.x,z:e.z}),n.reverse()}for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let r=i+e+t*ae;if(!se[r]||!e&&!t)continue;let l=a.get(i)+(e&&t?1.414:1)*(se[r]<n*10?6:1+1/se[r]);if((a.get(r)??1/0)<=l)continue;a.set(r,l),o.set(r,i);let u={id:r,f:l+c(r)*1.08},d=s.length;for(;d>0&&u.f<s[d-1>>1].f;)s[d]=s[d-1>>1],d=d-1>>1;s[d]=u}}return[e,t]}var ue=class{path=[];target;index=0;plot(e,t,n){this.target=t,this.index=1,this.path=t?le(e,t,n):[]}next(e){let t=this.path;for(;this.index<t.length-1&&E(e,t[this.index])<50;)this.index++;return t[this.index]}};function de(e){let t=0x811c9dc5;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}function fe(e){let t=de(e),n=de(e+``),r=de(e+``),i=1,a=()=>{let e=(t+n|0)+i|0;return i=i+1|0,t=n^n>>>9,n=r+(r<<3)|0,r=r<<21|r>>>11,r=r+e|0,(e>>>0)/4294967296};for(let e=0;e<12;e++)a();return{next:a,range:(e,t)=>e+(t-e)*a(),int:(e,t)=>e+Math.floor((t-e+1)*a()),chance:e=>a()<e,pick:e=>e[Math.floor(a()*e.length)],weighted(e,t){let n=e.map(e=>Math.max(0,t(e))),r=n.reduce((e,t)=>e+t,0);if(!(r>0))return null;let i=a()*r;for(let t=0;t<e.length;t++)if((i-=n[t])<0)return e[t];return e[e.length-1]},shuffle(e){let t=e.slice();for(let e=t.length-1;e>0;e--){let n=Math.floor(a()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t}}}var pe=[`ilish`,`nodi`,`kash`,`pal`,`jowar`,`shapla`,`boitha`,`majhi`,`char`,`haor`,`bhati`,`ujan`,`nouka`,`golui`,`lebu`,`doel`,`batash`,`srabon`,`poush`,`magh`];function me(e=Math.random){return pe[Math.floor(e()*pe.length)]+`-`+String(Math.floor(e()*1e4)).padStart(4,`0`)}var he={night:{w:3,cost:.35,not:[`race`,`relief`]},fog:{w:3,cost:.5,seasons:[`dry`],not:[`race`]},squall:{w:3,cost:.5,seasons:[`pre_monsoon`,`monsoon`,`cyclone`],not:[`sea_rescue`,`race`]},strong_current:{w:3,cost:.3,seasons:[`monsoon`,`cyclone`],not:[`sea_rescue`]},hyacinth:{w:2,cost:.25,seasons:[`monsoon`,`cyclone`,`dry`],not:[`sea_rescue`,`race`]},heavy_traffic:{w:3,cost:.4,not:[`sea_rescue`,`race`]},net_season:{w:2,cost:.3,seasons:[`monsoon`,`cyclone`,`dry`],not:[`race`]},low_water:{w:3,cost:.35,seasons:[`dry`],not:[`sea_rescue`,`race`]},short_fuel:{w:2,cost:.3,not:[`race`,`sea_rescue`]},rough_engine:{w:1,cost:.35,not:[`race`,`patient`,`sea_rescue`,`hostage_rescue`]},patrol_alert:{w:4,cost:.6,only:[`hostage_rescue`]},split_hostages:{w:3,cost:.6,only:[`hostage_rescue`]},decoy_camp:{w:3,cost:.45,only:[`hostage_rescue`]},gang_boats:{w:4,cost:.5,only:[`hostage_rescue`]},wounded:{w:3,cost:.3,only:[`hostage_rescue`,`sea_rescue`]},storm_rising:{w:4,cost:.6,only:[`sea_rescue`]},dark_soon:{w:4,cost:.4,only:[`sea_rescue`]},second_raft:{w:3,cost:.5,only:[`sea_rescue`]}},ge=[[`night`,`dark_soon`],[`fog`,`squall`],[`split_hostages`,`decoy_camp`],[`fog`,`night`],[`low_water`,`strong_current`]],_e={passengers:{w:5,base:.3,from:0,build:function(t){let n=t.world.sites[t.ctx.siteId],r=t.rng.weighted(xe(t,n,a.minLegM,Se(t.ctx)),e=>e.to.type===`place`?2:1);if(!r)return null;let i=t.rng.int(2,Math.max(2,Math.min(e[t.ctx.boat].seats-1,24)));return{stages:[N(n,`board`,{n:i,who:`people`}),N(r.to,`deliver`)],seats:i+1,people:i,timed:t.rng.chance(.35),p:{people:i,to:r.to.en}}}},cargo:{w:4,base:.4,from:0,build:function(t){let n=t.world.sites[t.ctx.siteId],r=t.rng.weighted(xe(t,n,1200,Se(t.ctx)),e=>e.to.type===`place`?2:1);if(!r)return null;let i=[`rice`,`jute`,`cement`,`bricks`,`timber`,`salt`,`furniture`,`books`].concat(t.ctx.season===`monsoon`?[`guava`]:[],t.ctx.boat===`bulkhead`?[`sand`,`sand`]:[]),a=t.rng.pick(i),o=e[t.ctx.boat].cargoT?t.rng.int(8,20)*10:t.rng.int(1,4);return{stages:[N(n,`load`),N(r.to,`deliver`)],seats:1,extraDraught:.1,timed:a===`guava`,p:{cargo:a,load:`${o} t of ${a}`,to:r.to.en}}}},tow:{w:2,base:.6,from:1,build:function(e){let t=e.world.sites[e.ctx.siteId],n=e.rng.weighted(xe(e,t,900,Se(e.ctx,.5)),()=>1);return n?{stages:[N(n.to,`reach`),N(n.to,`attach`,{},10),N(t,`deliver`)],seats:1,slow:.6,people:e.rng.int(1,5),p:{to:t.en}}:null}},patient:{w:3,base:.7,from:1,build:function(e){let t=e.world.sites[e.ctx.siteId],n=e.rng.weighted(xe(e,t,1200,Se(e.ctx,.9),e=>e.type===`place`),()=>1);if(!n)return null;let r=e.rng.int(1,2);return{stages:[N(t,`board`,{n:r,who:`patient`}),N(n.to,`deliver`)],seats:r+1,people:r,timed:!0,gentle:!0,p:{people:r,to:n.to.en}}}},fish_run:{w:3,base:.6,from:1,build:function(e){let t=e.world.sites[e.ctx.siteId],n=e.rng.weighted(xe(e,t,1800,Se(e.ctx,.95),e=>e.type===`place`),e=>e.to.kind===`port`||e.to.kind===`market`?3:1);return n?{stages:[N(t,`load`),N(n.to,`deliver`)],seats:1,timed:!0,p:{to:n.to.en}}:null}},relief:{w:3,base:.7,from:2,build:function(e){if(e.ctx.season===`dry`)return null;let t=e.world.sites[e.ctx.siteId],n=e.rng.int(2,4),r=[N(t,`load`)],i=t,a=Se(e.ctx,1.1,12e3),o=new Set([t.id]);for(let t=0;t<n;t++){let n=e.rng.weighted(xe({...e,loose:!0},i,700,Math.min(3800,a)),e=>o.has(e.to.id)?0:e.to.kind===`island`||e.to.type===`ghat`?2:1);if(!n)break;r.push(N(n.to,`deliver`,{part:t+1})),o.add(n.to.id),a-=n.m,i=n.to}return r.length<3?null:{stages:r,seats:1,extraDraught:.05,people:6*(r.length-1),p:{stops:r.length-1}}}},race:{w:1.5,base:.6,from:3,build:function(e){if(e.ctx.season!==`monsoon`&&e.ctx.season!==`cyclone`)return null;let t=e.world.sites[e.ctx.siteId];if(t.country!==`BD`||t.type!==`place`)return null;let n=e.rng.int(6,12);return{stages:[{...N(t,`gates`,{n}),radiusM:700}],seats:1,boatGiven:`baich_boat`,flatM:900+n*60,timed:!1,p:{at:t.en,gates:n,rivals:e.rng.int(2,4)}}}},sea_rescue:{w:5,base:1.1,from:1,build:function(t){let{world:i,ctx:o,rng:c}=t,l=i.sites[o.siteId];if(l.country!==`BD`)return null;let u=e[o.boat].sea?o.boat:n,d=e[u].cruise*a.seaAverageOfCruise*420,f=[];for(let t of i.sites)if(t.type===`place`&&t.country===`BD`)for(let n of i.linksFrom(t))n.to.type===`sea`&&n.m>=900&&n.m<=d&&i.deepEnough(n.depthM,e[u].draughtM,o.season)&&f.push({from:t,l:n});let p=i.leg.bind(i),m=c.weighted(f,e=>{let n=e.from.id===l.id?0:p(l,e.from)?.m??1e9;return(n<3e3?6:n<5200?3:.5)*(o.recent.sites.includes(e.l.to.id)?.05:1)*(t.loose?1:.4+e.l.to.exposure)});if(!m)return null;let h=m.l.to,g=c.pick([`engine`,`capsized`,`leaking`,`rudder`,`cargo_ship`]),_=Math.min(e[u].seats-1,g===`cargo_ship`?c.int(7,12):c.int(3,8)),v=e[u].waveM*s.waveShareOfBoat,y=Math.min(v,(.9+.62*t.heat)*(.45+.55*h.exposure)*r[o.season].wave),b=Math.round(Math.min(900,260+130*t.heat)),x=c.range(0,Math.PI*2),S=c.range(.35,.85)*b,C={x:Math.round(h.x+Math.cos(x)*S),z:Math.round(h.z+Math.sin(x)*S)},w=Ce(i,h,o,u,e=>e.type===`place`)||{to:m.from,m:m.l.m,depthM:m.l.depthM},T=[];return m.from.id!==l.id&&T.push(N(m.from,`transfer`)),T.push({kind:`search`,site:h.id,x:h.x,z:h.z,radiusM:b,p:{flareEveryS:14}},{kind:`alongside`,site:h.id,...C,radiusM:9,p:{n:_,maxMps:2.8}},N(w.to,`deliver`)),{stages:T,seats:_+1,people:_,wave:y,sea:!0,boat:u,timed:!0,extraM:b,p:{crew:_,cause:g,waveM:y,where:m.from.en===w.to.en?`off ${m.from.en}`:`between ${m.from.en} and ${w.to.en}`,offshoreKm:Math.round(h.offshoreM/100)}}},big:!0},hostage_rescue:{w:6,base:1.2,from:1,build:function(t){let{world:n,ctx:r,rng:i,heat:a}=t,o=n.sites[r.siteId];if(o.country!==`BD`)return null;let s=r.recent.stretches,l=n.sites.filter(e=>e.type===`hideout`),u=new Map(n.linksFrom(o).filter(e=>e.to.type===`hideout`).map(e=>[e.to.stretch,1]).reverse()),d=i.weighted(Object.keys(n.stretches),e=>s.slice(0,t.loose?2:c.stretches).includes(e)?0:(u.has(e)?1.7:1)*(s.includes(e)?.5:1)*Math.min(1,l.filter(t=>t.stretch===e).length/6+.25));if(!d)return null;let f=e[r.boat].seats>=6&&e[r.boat].top>=6&&e[r.boat].draughtM<=.6?r.boat:`engine_nouka`,p=e[f],m=i.pick(l.filter(e=>e.stretch===d));if(!m)return null;let h=be(f)*520,g=e=>n.deepEnough(e.depthM,p.draughtM,r.season),_=n.linksFrom(m).filter(e=>n.isDock(e.to)&&e.to.country===`BD`&&g(e)&&e.m<=h),v=_.find(e=>e.to.id===o.id),y=null;if(!(y=v&&v.m>=1500?v:i.weighted(_.filter(e=>e.m>=1500&&e.to.id!==o.id),e=>(e.to.type===`place`?2:1)*(e.to.fuel===!0?2:1))||_.filter(e=>e.to.id!==o.id).at(-1)))return null;let b=a<1.6?1:a<2.8?i.int(1,2):i.int(2,3),x=[],S=n.linksFrom(y.to).filter(e=>n.isDock(e.to)&&e.to.country===`BD`&&g(e)).map(e=>{let t=n.leg(e.to,m);return t&&g(t)?{s:e.to,a:e.m,b:t.m,depthM:Math.min(e.depthM,t.depthM)}:null}).filter(e=>!!e&&e.b<y.m*.97&&e.a+e.b<=y.m*1.35+300&&e.b>500).sort((e,t)=>e.a-t.a),C=y.to,w=h*1.25;for(let e of i.shuffle(S).slice(0,b-1).sort((e,t)=>e.a-t.a)){let t=n.leg(C,e.s);t&&g(t)&&(x.push(e.s),C=e.s)}let T=p.seats-1,E=Math.max(2,Math.min(Math.floor(T*.5),i.int(2,2+Math.round(a)))),D=Math.max(2,Math.min(T-E,i.int(2,3+Math.round(a)))),O=[y.to,...x],k=O.map((e,t)=>Math.floor(D/O.length)+ +(t<D%O.length)),A=[];y.to.id!==o.id&&A.push(N(y.to,`transfer`)),O.forEach((e,t)=>{k[t]>0&&A.push(N(e,`board`,{n:k[t],who:`soldiers`}))});let j=Ce(n,m,r,f,e=>e.type===`place`||e.type===`ghat`)||y;return{stages:A,camp:m,hostages:E,soldiers:D,boat:f,seats:1+D+E,people:E,home:j.to,stretch:d,timed:!1,budget:w,p:{hostages:E,soldiers:D,musters:O.length,stretch:n.stretches[d],across:m.across,borderM:m.borderM}}},big:!0}};function ve(e,t){var n;let r=`${t.seed}:${t.jobIndex}:${t.siteId}:${t.reroll||0}`,i=(n=t.jobIndex,o.at(n)*((n+1)%o.breatherEvery===0?o.breather:1)),a=[],s=new Set;for(let n=0;n<3;n++){let c=null;for(let a=0;a<40&&!c;a++){let l=fe(`${r}:${n}:${a}`),u=a>14,d=l.weighted(Object.keys(_e),e=>{let r=_e[e];return t.jobIndex<r.from||s.has(e)||n===0&&r.big||n===2&&!r.big&&a<24?0:n===1&&r.big&&!u?r.w*.25:r.w*(t.recent.types.includes(e)?u?.6:r.big?.5:.12:1)});if(!d)continue;let f=_e[d].build({world:e,ctx:t,rng:l,loose:u,heat:i*o.offers[n]});f&&(c=P(e,t,l,d,f,i*o.offers[n],n,r)),c&&n===0&&!c.boat.ok&&(c=null)}c||=ye(e,t,r,n,i*o.offers[n],a),s.add(c.type),a.push(c)}return a}function ye(t,n,r,i,a,o){let s=t.sites[n.siteId],c=new Set(o.flatMap(e=>e.stages.map(e=>e.site)));for(let o of[0,1,2])for(let l of[n.boat,`dingi`])for(let u of t.linksFrom(s)){if(!t.isDock(u.to)||o<1&&c.has(u.to.id)||o<2&&u.to.country!==s.country||!t.deepEnough(u.depthM,e[l].draughtM,n.season)&&(o!==2||l!==`dingi`))continue;let d=fe(`${r}:${i}:last`),f=i===1?`cargo`:`passengers`,p=P(t,n,d,f,{...f===`cargo`?{stages:[N(s,`load`),N(u.to,`deliver`)],seats:1,p:{cargo:`rice`,load:`2 t`,to:u.to.en}}:{stages:[N(s,`board`,{n:2,who:`people`}),N(u.to,`deliver`)],seats:3,people:2,p:{people:2,to:u.to.en}},plain:!0,boat:l},a,i,r);if(p)return p}throw Error(`no job at all from ${s.key}`)}var N=(e,t,n={},r=14)=>({kind:t,site:e.id,x:e.x,z:e.z,radiusM:r,p:{at:e.en,...n}}),be=t=>e[t].cruise*a.averageOfCruise;function xe({world:t,ctx:n,loose:r},i,a,o,s=()=>!0){let c=e[n.boat].draughtM;return t.linksFrom(i).filter(e=>t.isDock(e.to)&&e.m>=a&&e.m<=o&&e.to.country===i.country&&t.deepEnough(e.depthM,c,n.season)&&(r||!n.recent.sites.includes(e.to.id))&&s(e.to))}var Se=(e,t=1,n=9e3)=>Math.min(n,be(e.boat)*a.maxJobS*.8*t);function Ce(t,n,r,i,a){return t.linksFrom(n).find(n=>t.isDock(n.to)&&n.to.country===`BD`&&a(n.to)&&t.deepEnough(n.depthM,e[i].draughtM,r.season))||null}function we(e,t,n,r,i,a){if(a)return[];let s=[],c=r,l=Math.min(o.maxModifiers,i<1.2?1:i<2.2?2:3);for(;s.length<l;){let r=t.weighted(Object.keys(he),t=>{let r=he[t];return s.includes(t)||r.cost>c||r.only&&!r.only.includes(n)||r.not&&r.not.includes(n)||r.seasons&&!r.seasons.includes(e.season)||ge.some(([e,n])=>e===t&&s.includes(n)||n===t&&s.includes(e))?0:r.w});if(!r||s.length&&t.chance(.3))break;s.push(r),c-=he[r].cost}return s}function P(t,n,r,i,o,c,d,f){let p=we(n,r,i,Math.max(0,c-_e[i].base*.6),c,o.plain),m=o.boatGiven?null:o.boat||n.boat,h=m?e[m]:{seats:1,top:6,cruise:6,draughtM:.3,rangeM:1/0,waveM:.6},g=o.stages.slice();if(i===`hostage_rescue`){let e=p.find(e=>e===`split_hostages`||e===`decoy_camp`),r=null;e&&(r=t.linksFrom(o.camp).find(e=>e.to.type===`hideout`&&e.to.stretch===o.stretch&&e.m>350&&e.m<2600&&t.deepEnough(e.depthM,h.draughtM,n.season))),e&&!r&&(p=p.filter(t=>t!==e));let i=r?[r.to,o.camp]:[o.camp],a=t.leg(t.sites[g.at(-1).site],i[0]);!r||a&&t.deepEnough(a.depthM,h.draughtM,n.season)||(p=p.filter(t=>t!==e),i.splice(0,1));let l=Math.min(s.shooters,1+Math.floor(c/1.1)),u=i.length===2&&e===`split_hostages`?Math.ceil(o.hostages/2):0;i.forEach((e,t)=>{let n=t===i.length-1?o.hostages-u:u;g.push({...N(e,`reach`,{stretch:o.stretch}),radiusM:40}),g.push({...N(e,`hold`,{n,secondsEach:Math.max(5,9-c*.5),shooters:n?l:1,empty:n===0}),radiusM:12})}),g.push({kind:`escape`,site:o.camp.id,x:o.camp.x,z:o.camp.z,radiusM:420,p:{chase:p.includes(`gang_boats`)?Math.min(3,1+Math.floor(c/1.8)):0}}),g.push(N(o.home,`deliver`))}let _=[],v=g[0].kind===`transfer`?g[0].site:n.siteId;_.push(v);for(let e of g)e.site!==_.at(-1)&&_.push(e.site);let y=[],b=!1;for(let e=1;e<_.length;e++){let r=t.sites[_[e-1]],i=t.sites[_[e]],a=t.leg(r,i);if(!a)return null;if(m&&!t.deepEnough(a.depthM,h.draughtM+(o.extraDraught||0),n.season)){if(!o.plain)return null;b=!0}y.push({from:r.id,to:i.id,m:a.m,depthM:a.depthM})}let x=y.reduce((e,t)=>e+t.m,0)+(o.extraM||0)+(o.flatM||0),S=o.sea?h.cruise*a.seaAverageOfCruise:h.cruise*a.averageOfCruise,C=0;y.forEach((e,t)=>{C+=e.m/(S*(o.slow&&t===y.length-1?o.slow:1))}),C+=((o.extraM||0)+(o.flatM||0))/S;for(let e of g)C+=(a.dwellS[e.kind]||0)+(e.kind===`hold`?(e.p.n||0)*e.p.secondsEach-20:0);(p.includes(`fog`)||p.includes(`night`))&&(C*=1.12),p.includes(`strong_current`)&&(C*=1.08),(p.includes(`low_water`)||p.includes(`hyacinth`))&&(C*=1.06),(o.gentle||p.includes(`wounded`))&&(C*=1.12);let w=i===`hostage_rescue`||i===`sea_rescue`?a.maxRescueS:a.maxJobS;if(C>w&&!o.plain)return null;let T=o.timed||p.includes(`dark_soon`),E=Math.min(1,Math.max(0,(c-.6)/4)),D=s.slackMax+(s.slackMin-s.slackMax)*E,O=0;if(m&&Number.isFinite(h.rangeM)){let e=h.rangeM*(o.sea?s.seaFuelReserve:s.fuelReserve),n=n=>{let r=h.rangeM+n*s.fuelCanM;for(let[n,i]of y.entries()){if(r-=i.m*(o.slow&&n===y.length-1?1.3:1),n===0&&(r-=o.extraM||0),r<e)return!1;t.sites[i.to].fuel===!0&&!p.includes(`short_fuel`)&&(r=h.rangeM)}return!0};for(;O<=s.maxCans&&!n(O);)O++;if(O>s.maxCans)return null}if(m&&o.seats>h.seats)return null;let k=o.wave||0;p.includes(`storm_rising`)&&(k*=1.2),m&&(k=Math.min(k,h.waveM*s.waveShareOfBoat));let A={seats:o.seats,waveM:+k.toFixed(2)},j=r=>{let i=e[r];return i.seats>=A.seats&&i.waveM>=A.waveM&&(!o.sea||!!i.sea)&&y.every(e=>t.deepEnough(e.depthM,i.draughtM+(o.extraDraught||0),n.season)||b)},ee=o.boatGiven?!0:j(n.boat)&&(o.boat===void 0||o.boat===n.boat||e[n.boat].cruise>=h.cruise)&&e[n.boat].rangeM>=h.rangeM*.75,M=t.sites[n.siteId].boats?Object.keys(e).filter(t=>t!==n.boat&&e[t].unlock<=n.jobIndex&&e[t].cruise>=h.cruise*.8&&e[t].rangeM>=h.rangeM*.75&&j(t)):[],te=o.boatGiven||(ee?null:m),ne=i===`hostage_rescue`?Math.max(...g.filter(e=>e.kind===`hold`).map(e=>e.p.shooters))+ +!!p.includes(`patrol_alert`):0,re=o.people||0,ie=p.reduce((e,t)=>e+he[t].cost,0),ae=x/100,oe=_e[i].base+ie,se={...o.p};i===`patient`&&(se.night=p.includes(`night`)),i===`sea_rescue`&&(se.waveM=A.waveM);let ce={id:`${f}:${d}`,slot:d,type:i,stages:g,legs:y,totalM:Math.round(x),need:A,boat:{ok:ee,hire:M,loan:te,plan:o.boatGiven||m},mods:p,heat:+oe.toFixed(2),expectedS:Math.round(C),timeLimitS:T?Math.round(C*D/5)*5:null,cans:O,pay:Math.round((ae*u.perRealKm+re*(_e[i].big?u.rescuePerson:u.perPerson))*(1+u.heatBonus*oe)/u.round)*u.round,score:Math.round(C/60*l.jobPerMinute*(1+l.heatBonus*oe)/5)*5,danger:{shooters:Math.min(s.shooters,ne),aimWarnS:+Math.max(s.aimWarnS,.95-.07*c).toFixed(2),waveM:A.waveM},p:se};return o.stretch&&(ce.stretch=o.stretch),re&&(ce.people=re),ce}function Te(e){return{seed:e.seed,season:e.season,majhi:e.majhi||`majhi`,gunfire:e.gunfire||`on`,jobIndex:0,siteId:e.siteId,reroll:0,boat:t,owned:[t],boatsLeft:l.boats,score:0,streak:l.streakStart,bestStreak:l.streakStart,money:600,needs:{fuel:1,water:1,food:1,hull:1},aboard:{soldiers:0,rounds:0,people:0},recent:{stretches:[],types:[],sites:[]},job:null,lent:void 0,stage:0,stageProgress:0,clockS:0,jobClockS:0,pose:null,safePose:null,stats:{jobs:0,home:0,metres:0,nearMisses:0,boatsLost:0,stalled:0,failed:0},track:[],over:null,visited:[e.siteId],startSite:e.siteId,cans:0,lamp:!1,unsafe:!1,waterAboard:0,patrolPenalty:!1,ammoDock:-1}}var Ee=(e,t,n)=>[t,...e.filter(e=>e!==t)].slice(0,n),et=(e,t)=>{let n=Math.round(t*e.streak);return e.score+=n,n},F=(e,t)=>{e.streak=Math.min(l.streakCap,Math.max(l.streakStart,+(e.streak+t).toFixed(2))),e.bestStreak=Math.max(e.bestStreak,e.streak)},tt={reroll(e){e.reroll+=1},take(e,t){e.job=t,e.stage=0,e.stageProgress=0,e.jobClockS=0,t.boat.loan&&(e.lent={back:e.boat},e.boat=t.boat.loan)},stageDone(e){let t=e.job.stages[e.stage],n=t.p;return t.kind===`transfer`&&(e.siteId=t.site),t.kind===`board`&&n.who===`soldiers`?(e.aboard.soldiers+=n.n||0,e.aboard.rounds+=(n.n||0)*d.roundsPerSoldier):(t.kind===`board`||t.kind===`hold`||t.kind===`alongside`)&&(e.aboard.people+=n.n||0),e.stage+=1,e.stageProgress=0,e.stage>=e.job.stages.length?`done`:`next`},complete(e,t){let n=e.job,r=n.timeLimitS&&e.jobClockS>n.timeLimitS,i=et(e,n.score*(r?.5:1)+(n.people||0)*l.personHome);return e.money+=Math.round(n.pay*(r?.5:1)),e.stats.jobs+=1,e.stats.home+=n.people||0,r||F(e,l.streakJob),I(e,n,t),i},fail(e,t){F(e,-l.failPenalty),e.stats.failed+=1,I(e,e.job,t)},nearMiss(e,t){let n=et(e,l.nearMiss[0]+(l.nearMiss[1]-l.nearMiss[0])*Math.min(1,Math.max(0,t)));return F(e,l.streakNearMiss),e.stats.nearMisses+=1,n},stalledGangBoat(e){return e.stats.stalled+=1,et(e,d.scoreStalled)},sail(e,t){let n=Math.floor((e.stats.metres+t)/100)-Math.floor(e.stats.metres/100);e.stats.metres+=t,e.score+=n*l.perRealKm},shoot(e,t=1){return e.aboard.soldiers<1||e.aboard.rounds<t?!1:(e.aboard.rounds-=t,!0)},loseBoat(e,t){return e.stats.boatsLost+=1,--e.boatsLeft,e.streak=l.streakStart,e.job&&I(e,e.job,t),e.siteId=t,e.owned=e.owned.filter(t=>t!==e.boat),e.boat=e.owned.at(-1)||`banana_raft`,e.needs={fuel:.5,water:.6,food:.6,hull:1},e.boatsLeft<=0?(tt.end(e,t),!1):!0},end(e,t){return e.over={siteId:t},L(e)}};function I(e,t,n){e.lent&&=(e.boat=e.lent.back,void 0),t.stretch&&(e.recent.stretches=Ee(e.recent.stretches,t.stretch,8)),e.recent.types=Ee(e.recent.types,t.type,c.types),e.recent.sites=Ee(e.recent.sites,n,c.sites),Object.assign(e,{job:null,stage:0,stageProgress:0,jobClockS:0,jobIndex:e.jobIndex+1,reroll:0,siteId:n}),e.aboard={soldiers:0,rounds:0,people:0}}var L=(e,t=``,n=0)=>({id:`${e.seed}:${e.stats.jobs}:${e.score}:${Math.round(e.stats.metres)}`,seed:e.seed,season:e.season,score:e.score,jobs:e.stats.jobs,home:e.stats.home,km:Math.round(e.stats.metres/100),boatsLost:e.stats.boatsLost,bestStreak:e.bestStreak,endedAt:t,when:n,track:nt(e.track,160)}),nt=(e,t)=>e.length<=t?e:Array.from({length:t},(n,r)=>e[Math.round(r*(e.length-1)/(t-1))]),rt=[`passengers`,`cargo`,`tow`,`patient`,`fish_run`,`relief`,`hostage_rescue`];function it(e,t){let n=[];for(let r=0;r<20&&n.length<3;r++)for(let i of ve(e,{...t,reroll:t.reroll+r}))rt.includes(i.type)&&n.length<3&&n.push(i);return n}function at(e,t){let n=e.sites[0],r=1/0;for(let i of e.sites)e.isDock(i)&&E(i,t)<r&&(r=E(i,t),n=i);return n}function ot(e,t){e.siteId=t.id,e.visited.includes(t.id)||e.visited.push(t.id)}function st(e){return e.job?.stages[e.stage]}function ct(e){return e.kind===`transfer`?x.transferS:e.kind===`hold`?(e.p.n||1)*(e.p.secondsEach||5):e.kind===`board`?(e.p.n||1)*b.boardS:e.kind===`load`?b.loadS:e.kind===`attach`?b.attachS:b.deliverS}function lt(e,t,n){let r=e.job,i=st(e);return!r||!i?!1:(e.jobClockS+=m,(r.type===`patient`||r.mods.includes(`wounded`))&&Math.abs(t.slip)>2&&(e.jobClockS+=m),i.kind===`transfer`?(e.stageProgress+=m,e.stageProgress>=ct(i)):i.kind===`escape`?E(i,t)>=x.escapeM:E(i,t)>(i.kind===`hold`?x.holdM:i.radiusM)?!1:i.kind===`reach`?!0:Math.abs(t.speed)>b.boardMps||!n.brake&&!n.use?!1:(e.stageProgress+=m,e.stageProgress>=ct(i)))}function ut(t,n,r=!1){let i=t.needs,a=n.key===`haor_houseboat`?.5:1;i.water=Math.max(0,i.water-m*a/b.waterS),i.food=Math.max(0,i.food-m*a/b.foodS),i.fuel=Math.max(0,i.fuel-n.moved*(r?1.3:1)/e[n.key].rangeM)}function dt(t){!t.cans||t.needs.fuel>=1||!Number.isFinite(e[t.boat].rangeM)||(t.needs.fuel=Math.min(1,t.needs.fuel+s.fuelCanM/e[t.boat].rangeM),t.cans--)}var ft=e=>(b.startHour+e.clockS*24/b.dayS)%24,pt=e=>!!e.job?.mods.includes(`night`)||ft(e)<5||ft(e)>=19,mt=e=>Math.floor(e/60)+`:`+String(Math.floor(e%60)).padStart(2,`0`);function ht(e,t,n){let r=e.needs,i=Math.min(1-r[t],m/b.fillS,n?e.money/n:1);return i<=0?!1:(r[t]+=i,e.money=Math.max(0,e.money-n*i),!0)}var gt={w:54,h:25,d:`M0 0h6v1h-6zM7 0h2v1h-2zM15 0h2v1h-2zM27 0h1v1h-1zM0 1h6v1h-6zM7 1h2v1h-2zM15 1h2v1h-2zM26 1h2v1h-2zM2 2h2v1h-2zM7 2h2v1h-2zM10 2h3v1h-3zM18 2h2v1h-2zM21 2h2v1h-2zM26 2h2v1h-2zM32 2h5v1h-5zM40 2h5v1h-5zM47 2h2v1h-2zM50 2h3v1h-3zM2 3h2v1h-2zM7 3h7v1h-7zM15 3h2v1h-2zM18 3h6v1h-6zM25 3h5v1h-5zM31 3h7v1h-7zM39 3h7v1h-7zM47 3h7v1h-7zM2 4h2v1h-2zM7 4h2v1h-2zM12 4h2v1h-2zM15 4h2v1h-2zM18 4h3v1h-3zM22 4h1v1h-1zM25 4h5v1h-5zM31 4h2v1h-2zM36 4h2v1h-2zM39 4h2v1h-2zM44 4h2v1h-2zM47 4h2v1h-2zM52 4h2v1h-2zM2 5h2v1h-2zM7 5h2v1h-2zM12 5h2v1h-2zM15 5h2v1h-2zM18 5h2v1h-2zM26 5h2v1h-2zM31 5h7v1h-7zM39 5h7v1h-7zM47 5h2v1h-2zM52 5h2v1h-2zM2 6h2v1h-2zM7 6h2v1h-2zM12 6h2v1h-2zM15 6h2v1h-2zM18 6h2v1h-2zM26 6h2v1h-2zM31 6h7v1h-7zM39 6h7v1h-7zM47 6h2v1h-2zM52 6h2v1h-2zM2 7h2v1h-2zM7 7h2v1h-2zM12 7h2v1h-2zM15 7h2v1h-2zM18 7h2v1h-2zM26 7h2v1h-2zM31 7h2v1h-2zM39 7h2v1h-2zM47 7h2v1h-2zM52 7h2v1h-2zM2 8h2v1h-2zM7 8h2v1h-2zM12 8h2v1h-2zM15 8h2v1h-2zM18 8h2v1h-2zM26 8h4v1h-4zM31 8h7v1h-7zM39 8h7v1h-7zM47 8h2v1h-2zM52 8h2v1h-2zM2 9h2v1h-2zM7 9h2v1h-2zM12 9h2v1h-2zM15 9h2v1h-2zM18 9h2v1h-2zM27 9h3v1h-3zM32 9h5v1h-5zM40 9h5v1h-5zM47 9h2v1h-2zM52 9h2v1h-2zM0 14h6v1h-6zM8 14h2v1h-2zM0 15h7v1h-7zM8 15h2v1h-2zM0 16h2v1h-2zM5 16h2v1h-2zM11 16h2v1h-2zM16 16h2v1h-2zM20 16h5v1h-5zM27 16h2v1h-2zM30 16h2v1h-2zM35 16h4v1h-4zM0 17h2v1h-2zM5 17h2v1h-2zM8 17h2v1h-2zM11 17h2v1h-2zM16 17h2v1h-2zM19 17h7v1h-7zM27 17h6v1h-6zM34 17h6v1h-6zM0 18h6v1h-6zM8 18h2v1h-2zM11 18h2v1h-2zM16 18h2v1h-2zM19 18h2v1h-2zM24 18h2v1h-2zM27 18h3v1h-3zM31 18h1v1h-1zM34 18h2v1h-2zM0 19h5v1h-5zM8 19h2v1h-2zM11 19h2v1h-2zM16 19h2v1h-2zM19 19h7v1h-7zM27 19h2v1h-2zM34 19h5v1h-5zM0 20h2v1h-2zM3 20h2v1h-2zM8 20h2v1h-2zM11 20h3v1h-3zM15 20h3v1h-3zM19 20h7v1h-7zM27 20h2v1h-2zM35 20h5v1h-5zM0 21h2v1h-2zM4 21h2v1h-2zM8 21h2v1h-2zM12 21h5v1h-5zM19 21h2v1h-2zM27 21h2v1h-2zM38 21h2v1h-2zM0 22h2v1h-2zM5 22h2v1h-2zM8 22h2v1h-2zM13 22h3v1h-3zM19 22h7v1h-7zM27 22h2v1h-2zM34 22h6v1h-6zM0 23h2v1h-2zM5 23h2v1h-2zM8 23h2v1h-2zM14 23h1v1h-1zM20 23h5v1h-5zM27 23h2v1h-2zM35 23h4v1h-4z`},_t={tools:`M9 22H7v-2h2v2Zm12-6h2v6h-6v-6h2v-6h2v6Zm-2 2v2h2v-2h-2ZM7 20H5v-8h2v8Zm4 0H9v-8h2v8Zm-6-8H3v-2h2v2Zm8 0h-2v-2h2v2ZM3 10H1V4h2v6Zm12 0h-2V4h2v6Zm4 0h-2V4h2v6Zm4 0h-2V4h2v6ZM7 6h2V2h4v2h-2v4H5V4H3V2h4v4Zm14-2h-2V2h2v2Z`,ship:`M14 8h2v2h-2zm4 8h2v2h-2zM8 4h2v4H8zM6 6h8v2H6zm-4 4h20v2H2zm18 2h2v4h-2zM2 12h2v6H2zm4-4h2v2H6zM0 16h4v2H0zm4 2h4v2H4zm4-2h4v2H8zm4 2h4v2h-4zm4-2h4v2h-4zm4 2h4v2h-4z`,map:`M4 20h2v2H2V6h2v14Zm12 0h2v2h-4v-2h-2v-2h2V8h-2V6h4v14Zm-8 0H6v-2h2v2Zm12 0h-2v-2h2v2ZM10 4h2v2h-2v10h2v2H8V4H6V2h4v2Zm12 14h-2V4h-2V2h4v16ZM6 6H4V4h2v2Zm12 0h-2V4h2v2Z`,anchor:`M10 2h4v2h-4zm0 6h4v2h-4zM8 4h2v4H8zm6 0h2v4h-2zM11 9h2v12h-2zM5 20h14v2H5zm-2-8h2v8H3zm16 0h2v8h-2zM5 12h2v2H5zm12 0h2v2h-2z`,human:`M10 2h4v4h-4zM3 7h18v2H3zm6 2h2v7H9zm4 0h2v7h-2zm-4 7h2v6H9zm4 0h2v6h-2zm-2-2h2v2h-2z`,clock:`M6 2h12v2H6zM2 6h2v12H2zm18 0h2v12h-2zm-2-2h2v2h-2zM4 4h2v2H4zm2 18h12v-2H6zm12-2h2v-2h-2zM4 20h2v-2H4zm7-14h2v7h-2zm2 7h2v2h-2zm2 2h2v2h-2z`,coins:`M6 2h6v2H6zM4 4h2v2H4zm8 0h2v2h-2zm-8 8h2v2H4zm8 0h2v2h-2zm-6 2h6v2H6zM2 6h2v6H2zm12 0h2v6h-2zM14 8h4v2h-4zm-4 10h2v2h-2zm8-8h2v2h-2zm-6 10h2v2h-2zm6-2h2v2h-2zM12 20h6v2h-6zm-4-6h2v4H8zm12-2h2v6h-2zM7 6h4v2H7zM9 6h2v6H9zm6 8h2v4h-2zm-1-2h3v2h-3z`,play:`M15 11h-2V9h2zm0 4h-2v-2h2zm-2 2h-2v-2h2zm0-8h-2V7h2zm-2-2H9V5h2zM9 21H7V3h2zm6-8h2v-2h-2zm-6 4h2v2H9z`,pause:`M10 20H4V4h6v16Zm8-16v16h-6V4h6Zm-4 2v12h2V6h-2ZM6 18h2V6H6v12Z`,flag:`M4 2h2v20H4zM4 4h16v2H4zm12 2h2v2h-2zm-2 2h2v2h-2zm2 2h2v2h-2zM4 12h16v2H4z`,sun:`M13 22h-2v-3h2v3Zm-6-3H5v-2h2v2Zm12 0h-2v-2h2v2Zm-4-2H9v-2h6v2Zm-6-2H7V9h2v6Zm8 0h-2V9h2v6ZM5 13H2v-2h3v2Zm17 0h-3v-2h3v2Zm-7-4H9V7h6v2ZM7 7H5V5h2v2Zm12 0h-2V5h2v2Zm-6-2h-2V2h2v3Z`,cloud:`M22 10h-4v2h4v-2Zm2 2h-2v6h2v-6Zm-2 6H2v2h20v-2ZM2 12H0v6h2v-6Zm2-2H2v2h2v-2Zm4-2H4v2h4V8Zm8-4h-6v2h6V4Zm-6 2H8v2h2V6Zm0 4H8v2h2v-2Zm8-4h-2v2h2V6ZM20 8h-2v4h2V8Zm-2 4h-2v2h2v-2Z`,wind:`M2 7h10v2H2zm10-4h2v4h-2zM7 1h5v2H7zM2 11h18v2H2zm18-4h2v4h-2zm-4-2h4v2h-4zM2 17h12v-2H2zm12 2h2v-2h-2zm-5 2h5v-2H9z`,moon:`M18 22H8v-2h10v2ZM8 20H6v-2h2v2Zm12 0h-2v-2h2v2ZM6 18H4v-2h2v2Zm16 0h-2v-4h-2v-2h2v-2h2v8ZM4 16H2V6h2v10Zm14 0h-6v-2h6v2Zm-6-2h-2v-2h2v2Zm-2-2H8V6h2v6ZM6 6H4V4h2v2Zm8-2h-2v2h-2V4H6V2h8v2Z`,skull:`M7 20h2v2H7zm4 0h2v2h-2zm4 0h2v2h-2zm-6-4h2v4H9zm4 0h2v4h-2zm-8-2h2v6H5zm12 0h2v6h-2zM3 14h4v2H3zM1 4h2v10H1zm20 0h2v10h-2zM3 2h18v2H3zm14 12h4v2h-4zM8 7h2v4H8zm6 0h2v4h-2z`,heart:`M13 22h-2v-2h2v2Zm-2-2H9v-2h2v2Zm4 0h-2v-2h2v2Zm-6-2H7v-2h2v2Zm8 0h-2v-2h2v2ZM7 16H5v-2h2v2Zm12 0h-2v-2h2v2ZM5 14H3v-2h2v2Zm16 0h-2v-2h2v2ZM3 12H1V6h2v6Zm20 0h-2V6h2v6ZM13 8h-2V6h2v2ZM5 6H3V4h2v2Zm6 0H9V4h2v2Zm4 0h-2V4h2v2Zm6 0h-2V4h2v2ZM9 4H5V2h4v2Zm10 0h-4V2h4v2Z`,share:`M20 22H4V20H20V22ZM4 20H2V14H4V20ZM22 20H20V14H22V20ZM13 4H15V6H17V8H13V18H11V8H7V6H9V4H11V2H13V4ZM9 14H4V12H9V14ZM20 14H15V12H20V14Z`,reload:`M16 4h2v6h-2zm-2-2h2v2h-2zm0 2h2v8h-2zM4 8H2v5h2zM4 6h16v2H4zm4 14H6v-6h2zm2 2H8v-2h2zm0-2H8v-8h2zm10-4h2v-5h-2zM20 18H4v-2h16z`,save:`M20 22H4V20H6V14H8V20H16V14H18V20H20V22ZM4 20H2V4H4V20ZM22 20H20V6H22V20ZM16 14H8V12H16V14ZM12 10H6V6H12V10ZM20 6H18V4H20V6ZM18 4H4V2H18V4Z`,volume:`M13 22h-2v-2H9v-2h2V6H9V4h2V2h2v20Zm-4-4H7v-2h2v2Zm10 0h-4v-2h4v2ZM7 10H5v4h2v2H3V8h4v2Zm14 6h-2V8h2v8Zm-4-2h-2v-4h2v4ZM9 8H7V6h2v2Zm10 0h-4V6h4v2Z`,check:`M10 18H8v-2h2v2Zm-2-2H6v-2h2v2Zm4-2v2h-2v-2h2Zm-6 0H4v-2h2v2Zm8 0h-2v-2h2v2Zm2-2h-2v-2h2v2Zm2-2h-2V8h2v2Zm2-2h-2V6h2v2Z`,close:`M7 19H5V17H7V19ZM19 19H17V17H19V19ZM9 15V17H7V15H9ZM17 17H15V15H17V17ZM11 15H9V13H11V15ZM15 15H13V13H15V15ZM13 13H11V11H13V13ZM11 11H9V9H11V11ZM15 11H13V9H15V11ZM9 9H7V7H9V9ZM17 9H15V7H17V9ZM7 7H5V5H7V7ZM19 7H17V5H19V7Z`,target:`M5 1h14v2H5zM3 3h2v2H3zm0 16h2v2H3zm16 0h2v2h-2zm0-16h2v2h-2zm2 2h2v14h-2zM5 21h14v2H5zM1 5h2v14H1zm8 0h6v2H9zM5 9h2v6H5zm4 8h6v2H9zm8-8h2v6h-2zm-6 0h2v2h-2zM7 7h2v2H7zm0 8h2v2H7zm8 0h2v2h-2zm0-8h2v2h-2zm-6 4h2v2H9zm2 2h2v2h-2zm2-2h2v2h-2z`,users:`M5 2h6v2H5zm10 0h4v2h-4zM5 10h6v2H5zm10 0h4v2h-4zm4-6h2v6h-2zm-8 0h2v6h-2zM3 4h2v6H3zM0 18h2v4H0zm14 0h2v4h-2zm8 0h2v4h-2zM4 14h8v2H4zm12 0h4v2h-4zM2 16h2v2H2zm10 0h2v2h-2zm8 0h2v2h-2z`,pin:`M7 2h10v2H7zM5 4h2v2H5zm14 0h-2v2h2zM7 17h2v2H7zm2 2h2v2H9zm6-2h2v2h-2zm-2 2h2v2h-2zm-2 2h2v2h-2zm-6-7h2v3H5zm12 0h2v3h-2zM3 6h2v8H3zm18 0h-2v8h2zM10 6h4v2h-4zM8 8h2v4H8zm2 4h4v2h-4zm4-4h2v4h-2z`,up:`M11 20h2V4h-2zm2-12h2V6h-2zm2 2h2V8h-2zm2 2h2v-2h-2zm-6-4H9V6h2zM15 10H7V8h8zm2 2H5v-2h12z`,right:`M16 13v-2h-2v2h2Zm-2-2V9h-2v2h2Zm0 4v-2h-2v2h2Zm-2-6V7h-2v2h2Zm0 8v-2h-2v2h2ZM10 7V5H8v2h2Zm0 12v-2H8v2h2Z`,left:`M8 13v-2h2v2H8Zm2-2V9h2v2h-2Zm0 4v-2h2v2h-2Zm2-6V7h2v2h-2Zm0 8v-2h2v2h-2Zm2-10V5h2v2h-2Zm0 12v-2h2v2h-2Z`,warn:`M2 10h2v2H2zm0 4h2v-2H2zm20-4h-2v2h2zm0 4h-2v-2h2zM4 8h2v2H4zm0 8h2v-2H4zm16-8h-2v2h2zm0 8h-2v-2h2zM6 6h2v2H6zm0 12h2v-2H6zM18 6h-2v2h2zm0 12h-2v-2h2zM8 4h2v2H8zm0 16h2v-2H8zm8-16h-2v2h2zm0 16h-2v-2h2zM10 2h2v2h-2zm0 20h2v-2h-2zm4-20h-2v2h2zm0 20h-2v-2h2zm-3-5h2v-2h-2zm0-4h2V7h-2z`,zap:`M4 13h8v6h2v2h-2v2h-2v-8H2v-4h2v2Zm12 6h-2v-2h2v2Zm2-2h-2v-2h2v2Zm2-2h-2v-2h2v2Zm-6-6h8v4h-2v-2h-8V5h-2V3h2V1h2v8Zm-8 2H4V9h2v2Zm2-2H6V7h2v2Zm2-2H8V5h2v2Z`,home:`M4 20h16v2H4zm16-10h2v10h-2zM2 10h2v10H2zm2-2h2v2H4zm2-2h2v2H6zm2-2h2v2H8zm2-2h4v2h-4zm4 2h2v2h-2zm2 2h2v2h-2zm2 2h2v2h-2zM8 14h2v6H8zm2-2h4v2h-4zm4 2h2v6h-2z`,download:`M21 15v4h-2v-4zm-2 4v2H5v-2zM5 15v4H3v-4zm8-12v14h-2V3zM7 11v2h10v-2zm2 2v2h2v-2zm4 0v2h2v-2zM15 11v2h2v-2z`,upload:`M19 21H5v-2h14v2ZM5 19H3v-4h2v4Zm16 0h-2v-4h2v4ZM13 5h2v2h2v2h-4v8h-2V9H7V7h2V5h2V3h2v2Z`,lock:`M5 8h14v2H5zm0 12h14v2H5zM3 10h2v10H3zm16 0h2v10h-2zM7 4h2v4H7zm2-2h6v2H9zm6 2h2v4h-2z`,trophy:`M16 17H13V19H15V21H9V19H11V17H8V15H16V17ZM18 5H22V11H20V7H18V11H20V13H18V15H16V5H8V15H6V13H4V11H6V7H4V11H2V5H6V3H18V5Z`,fuel:`M4 0h8v2h-8zM2 2h4v2h-4zM10 2h10v2h-10zM2 4h2v2h-2zM18 4h4v2h-4zM2 6h18v2h-18zM2 8h2v2h-2zM18 8h2v2h-2zM2 10h2v2h-2zM6 10h2v2h-2zM14 10h2v2h-2zM18 10h2v2h-2zM2 12h2v2h-2zM8 12h2v2h-2zM12 12h2v2h-2zM18 12h2v2h-2zM2 14h2v2h-2zM10 14h2v2h-2zM18 14h2v2h-2zM2 16h2v2h-2zM8 16h2v2h-2zM12 16h2v2h-2zM18 16h2v2h-2zM2 18h2v2h-2zM6 18h2v2h-2zM14 18h2v2h-2zM18 18h2v2h-2zM2 20h2v2h-2zM18 20h2v2h-2zM2 22h18v2h-18z`,water:`M10 0h4v2h-4zM10 2h4v2h-4zM8 4h8v2h-8zM8 6h8v2h-8zM6 8h12v2h-12zM4 10h16v2h-16zM4 12h4v2h-4zM10 12h10v2h-10zM4 14h2v2h-2zM8 14h12v2h-12zM4 16h2v2h-2zM8 16h12v2h-12zM4 18h4v2h-4zM12 18h8v2h-8zM6 20h12v2h-12zM8 22h8v2h-8z`,food:`M6 0h2v2h-2zM12 0h2v2h-2zM18 0h2v2h-2zM4 2h2v2h-2zM10 2h2v2h-2zM16 2h2v2h-2zM6 4h2v2h-2zM12 4h2v2h-2zM18 4h2v2h-2zM2 8h20v2h-20zM0 10h24v2h-24zM0 12h24v2h-24zM2 14h20v2h-20zM2 16h20v2h-20zM4 18h16v2h-16zM6 20h12v2h-12zM4 22h16v2h-16z`,hull:`M10 0h2v2h-2zM10 2h4v2h-4zM10 4h6v2h-6zM10 6h8v2h-8zM10 8h2v2h-2zM10 10h2v2h-2zM0 12h24v2h-24zM2 14h20v2h-20zM2 16h20v2h-20zM4 18h16v2h-16zM0 22h4v2h-4zM6 22h4v2h-4zM12 22h4v2h-4zM18 22h4v2h-4z`,rifle:`M14 2h2v2h-2zM20 4h2v2h-2zM6 6h2v2h-2zM20 6h2v2h-2zM0 8h24v2h-24zM0 10h24v2h-24zM2 12h8v2h-8zM12 12h8v2h-8zM0 14h8v2h-8zM12 14h4v2h-4zM0 16h6v2h-6zM12 16h4v2h-4zM0 18h4v2h-4zM14 18h2v2h-2z`,ring:`M6 0h12v2h-12zM2 2h4v2h-4zM8 2h8v2h-8zM18 2h4v2h-4zM2 4h2v2h-2zM8 4h8v2h-8zM20 4h2v2h-2zM0 6h2v2h-2zM6 6h4v2h-4zM14 6h4v2h-4zM22 6h2v2h-2zM0 8h8v2h-8zM16 8h8v2h-8zM0 10h6v2h-6zM18 10h6v2h-6zM0 12h6v2h-6zM18 12h6v2h-6zM0 14h8v2h-8zM16 14h8v2h-8zM0 16h2v2h-2zM6 16h4v2h-4zM14 16h4v2h-4zM22 16h2v2h-2zM2 18h2v2h-2zM8 18h8v2h-8zM20 18h2v2h-2zM2 20h4v2h-4zM8 20h8v2h-8zM18 20h4v2h-4zM6 22h12v2h-12z`,soldier:`M8 0h8v2h-8zM4 2h16v2h-16zM2 4h20v2h-20zM2 6h20v2h-20zM0 8h24v2h-24zM6 10h12v2h-12zM6 12h2v2h-2zM10 12h4v2h-4zM16 12h2v2h-2zM6 14h12v2h-12zM8 16h8v2h-8zM4 18h16v2h-16zM2 20h20v2h-20zM2 22h4v2h-4zM8 22h8v2h-8zM18 22h4v2h-4z`,wave:`M4 2h4v2h-4zM16 2h4v2h-4zM2 4h2v2h-2zM8 4h2v2h-2zM14 4h2v2h-2zM20 4h2v2h-2zM0 6h2v2h-2zM10 6h4v2h-4zM22 6h2v2h-2zM4 10h4v2h-4zM16 10h4v2h-4zM2 12h2v2h-2zM8 12h2v2h-2zM14 12h2v2h-2zM20 12h2v2h-2zM0 14h2v2h-2zM10 14h4v2h-4zM22 14h2v2h-2zM4 18h4v2h-4zM16 18h4v2h-4zM2 20h2v2h-2zM8 20h2v2h-2zM14 20h2v2h-2zM20 20h2v2h-2zM0 22h2v2h-2zM10 22h4v2h-4zM22 22h2v2h-2z`,rain:`M8 0h8v2h-8zM4 2h4v2h-4zM16 2h4v2h-4zM2 4h2v2h-2zM20 4h2v2h-2zM0 6h2v2h-2zM22 6h2v2h-2zM0 8h2v2h-2zM22 8h2v2h-2zM2 10h20v2h-20zM2 14h2v2h-2zM8 14h2v2h-2zM14 14h2v2h-2zM20 14h2v2h-2zM6 18h2v2h-2zM12 18h2v2h-2zM18 18h2v2h-2zM2 22h2v2h-2zM8 22h2v2h-2zM14 22h2v2h-2zM20 22h2v2h-2z`,cyclone:`M12 0h8v2h-8zM6 2h6v2h-6zM4 4h2v2h-2zM10 4h8v2h-8zM2 6h2v2h-2zM8 6h2v2h-2zM18 6h2v2h-2zM2 8h2v2h-2zM6 8h2v2h-2zM12 8h4v2h-4zM20 8h2v2h-2zM2 10h2v2h-2zM6 10h2v2h-2zM10 10h8v2h-8zM20 10h2v2h-2zM2 12h2v2h-2zM6 12h2v2h-2zM10 12h8v2h-8zM20 12h2v2h-2zM2 14h2v2h-2zM8 14h2v2h-2zM14 14h2v2h-2zM20 14h2v2h-2zM4 16h2v2h-2zM14 16h2v2h-2zM18 16h2v2h-2zM6 18h8v2h-8zM18 18h2v2h-2zM12 20h6v2h-6zM4 22h8v2h-8z`,bullet:`M10 2h4v2h-4zM8 4h8v2h-8zM8 6h8v2h-8zM8 8h8v2h-8zM8 10h8v2h-8zM8 12h8v2h-8zM8 16h8v2h-8zM8 18h8v2h-8z`},R={ink:`#0E2A2E`,raise:`#1B464A`,paper:`#F1EDDD`,shade:`#CFC7A6`,muted:`#A3BDB5`,mutedPaper:`#4F6966`,teal:`#1E7A78`,tealD:`#12504F`,red:`#E2502F`,redD:`#9C2F18`,mustard:`#F0B32E`,mustardD:`#B37A12`,glint:`#FFDB80`,mint:`#86C5AE`,mintD:`#4F8F78`,sky:`#58B0D0`},vt=(e,t,n,r=0)=>{let i=n-e-r;return`M${e+2} ${e}H${t-e-2}V${e+1}H${t-e-1}V${e+2}H${t-e}V${i-2}H${t-e-1}V${i-1}H${t-e-2}V${i}H${e+2}V${i-1}H${e+1}V${i-2}H${e}V${e+2}H${e+1}V${e+1}H${e+2}Z`},yt=(e,t,n)=>(r,i)=>[[vt(0,r,i),R.ink],[vt(1,r,i),t],[vt(1,r,i,2),e],...n?[[`M3 2H${r-3}V3H3Z`,n]]:[]],bt={ink:(e,t)=>[[vt(0,e,t),R.ink],[vt(1,e,t),R.paper],[vt(2,e,t),R.ink]],slot:(e,t)=>[[vt(0,e,t),R.ink],[vt(1,e,t),R.raise]],paper:yt(R.paper,R.shade),mustard:yt(R.mustard,R.mustardD,R.glint),red:yt(R.red,R.redD,`#FF8A66`),teal:yt(R.teal,R.tealD,`#3FA39D`),mint:yt(R.mint,R.mintD),pick:(e,t)=>[[vt(0,e,t),R.ink],[vt(1,e,t),R.mustard],[vt(3,e,t),R.ink],[vt(4,e,t),R.paper]],line:(e,t)=>[[vt(0,e,t),R.ink],[vt(1,e,t),R.shade],[vt(2,e,t),R.paper]]},xt=(e,t,n)=>{let r=Math.round(t/2),i=Math.round(n/2);return`<svg xmlns="http://www.w3.org/2000/svg" width="${r*2}" height="${i*2}" viewBox="0 0 ${r} ${i}" shape-rendering="crispEdges">${bt[e](r,i).map(([e,t])=>`<path d="${e}" fill="${t}"/>`).join(``)}</svg>`},St=new Map;function Ct(e,t=22,n=2,r=700){let i=`${e}|${t}|${r}`,a=St.get(i);if(!a){let n=document.createElement(`canvas`),o=n.getContext(`2d`,{willReadFrequently:!0}),s=`${r} ${t}px "Anek Bangla"`;o.font=s;let c=Math.ceil(o.measureText(e).width)+4,l=Math.ceil(t*1.5);n.width=c,n.height=l,o=n.getContext(`2d`,{willReadFrequently:!0}),o.font=s,o.fillText(e,2,Math.round(t*1.06));let u=o.getImageData(0,0,c,l).data,d=(e,t)=>u[(t*c+e)*4+3]>118,f=l,p=0,m=c,h=0;for(let e=0;e<l;e++)for(let t=0;t<c;t++)d(t,e)&&(f=Math.min(f,e),p=Math.max(p,e),m=Math.min(m,t),h=Math.max(h,t));let g=``;for(let e=f;e<=p;e++)for(let t=m;t<=h;){if(!d(t,e)){t++;continue}let n=t;for(;n<=h&&d(n,e);)n++;g+=`M${t-m} ${e-f}h${n-t}v1h-${n-t}z`,t=n}a={d:g,w:h-m+1,h:p-f+1},St.set(i,a)}return`<svg class="bn" aria-label="${e}" data-name="${e}" width="${a.w*n}" height="${a.h*n}" viewBox="0 0 ${a.w} ${a.h}" fill="currentColor" shape-rendering="crispEdges"><path d="${a.d}"/></svg>`}var wt=(e,t=24,n=`currentColor`)=>{if(!_t[e])throw Error(`icon `+e);return`<svg class="ic" data-name="icon ${e}" width="${t}" height="${t}" viewBox="0 0 24 24" fill="${n}" shape-rendering="crispEdges"><path fill-rule="evenodd" d="${_t[e]}"/></svg>`},Tt=(e,t,n=10,r=8,i=12)=>`<span class="bar" style="gap:2px">${Array.from({length:n},(a,o)=>`<i style="width:${r}px;height:${i}px;background:${o<Math.round(e*n)?e<=.2?R.red:t:`rgba(163,189,181,.22)`}"></i>`).join(``)}</span>`;function Et(e,t,n,r,i,a=0){let o=new Set,s=0,c=``,l=``;for(let n=1;n<e.length;n++){let[r,i]=e[n-1].map(e=>e/t),[u,d]=e[n].map(e=>e/t),f=Math.max(1,Math.ceil(Math.max(Math.abs(u-r),Math.abs(d-i))));for(let e=0;e<=f;e++){let t=Math.round(r+(u-r)*e/f),n=Math.round(i+(d-i)*e/f),p=t+`,`+n;o.has(p)||(o.add(p),s++,l+=`M${t-.5} ${n-.5}h2v2h-2z`,(!a||s%(a*2)<a)&&(c+=`M${t} ${n}h1v1h-1z`))}}return`<svg class="abs" data-name="route" style="left:0;top:0" width="${r}" height="${i}" viewBox="0 0 ${r/t} ${i/t}" shape-rendering="crispEdges"><path d="${l}" fill="${R.paper}"/><path d="${c}" fill="${n}"/></svg>`}var en=JSON.parse(`[{"name":"majhi","group":"people","file":"people/majhi.glb","tris":1032,"bytes":81784,"size":{"length_z":1.14,"width_x":0.92,"height_y":2.05},"below_origin":-0.0,"meshNodes":["lower_stand","lower_sit","leg_l","leg_r","torso","gamcha_shoulder","head","hat_gamcha","hat_mathal","arm_l","arm_r"],"sockets":["hand_l","hand_r","label"]},{"name":"majhi_woman","group":"people","file":"people/majhi_woman.glb","tris":1088,"bytes":85784,"size":{"length_z":1.14,"width_x":0.92,"height_y":2.05},"below_origin":-0.0,"meshNodes":["lower_stand","lower_sit","leg_l","leg_r","torso","gamcha_shoulder","head","hat_gamcha","hat_mathal","arm_l","arm_r"],"sockets":["hand_l","hand_r","label"]},{"name":"soldier","group":"people","file":"people/soldier.glb","tris":924,"bytes":73024,"size":{"length_z":1.0,"width_x":0.8,"height_y":1.95},"below_origin":0.01,"meshNodes":["lower_stand","lower_sit","leg_l","leg_r","torso","slung_rifle","head","hat_helmet","arm_l","arm_r"],"sockets":["hand_l","hand_r","label"]},{"name":"fisherman","group":"people","file":"people/fisherman.glb","tris":1032,"bytes":81832,"size":{"length_z":1.14,"width_x":0.92,"height_y":2.05},"below_origin":-0.0,"meshNodes":["lower_stand","lower_sit","leg_l","leg_r","torso","gamcha_shoulder","head","hat_gamcha","hat_mathal","arm_l","arm_r"],"sockets":["hand_l","hand_r","label"]},{"name":"river_gang","group":"people","file":"people/river_gang.glb","tris":844,"bytes":66900,"size":{"length_z":1.0,"width_x":0.8,"height_y":1.93},"below_origin":-0.0,"meshNodes":["lower_stand","lower_sit","leg_l","leg_r","torso","slung_rifle","head","arm_l","arm_r"],"sockets":["hand_l","hand_r","label"]},{"name":"dingi","group":"boats","file":"boats/dingi.glb","tris":608,"bytes":44504,"size":{"length_z":6.8,"width_x":1.78,"height_y":2.27},"below_origin":1.1,"meshNodes":["hull","oar"],"sockets":["seat","cargo_0","cargo_1","wake_l","wake_r","lamp"]},{"name":"engine_nouka","group":"boats","file":"boats/engine_nouka.glb","tris":1239,"bytes":89908,"size":{"length_z":13.92,"width_x":2.76,"height_y":3.05},"below_origin":0.55,"meshNodes":["hull","engine","shaft","prop"],"sockets":["smoke","seat","cargo_0","cargo_1","cargo_2","wake_l","wake_r","lamp"]},{"name":"sampan","group":"boats","file":"boats/sampan.glb","tris":1156,"bytes":85028,"size":{"length_z":9.97,"width_x":2.18,"height_y":3.11},"below_origin":0.75,"meshNodes":["hull","engine","shaft","prop","scull_l","scull_r"],"sockets":["smoke","seat","cargo_0","cargo_1","wake_l","wake_r","lamp"]},{"name":"moon_boat","group":"boats","file":"boats/moon_boat.glb","tris":978,"bytes":71368,"size":{"length_z":10.59,"width_x":2.54,"height_y":3.97},"below_origin":0.55,"meshNodes":["hull","engine","shaft","prop"],"sockets":["smoke","seat","cargo_0","cargo_1","wake_l","wake_r","lamp"]},{"name":"speedboat","group":"boats","file":"boats/speedboat.glb","tris":746,"bytes":54876,"size":{"length_z":7.63,"width_x":2.38,"height_y":2.71},"below_origin":0.53,"meshNodes":["hull","outboard","prop"],"sockets":["seat","cargo_0","wake_l","wake_r","lamp"]},{"name":"baich_boat","group":"boats","file":"boats/baich_boat.glb","tris":1854,"bytes":132972,"size":{"length_z":22.0,"width_x":2.35,"height_y":3.19},"below_origin":0.47,"meshNodes":["hull","oars_l","oars_r"],"sockets":["seat","wake_l","wake_r","lamp","crew_0","crew_1","crew_2","crew_3","crew_4","crew_5","crew_6","crew_7"]},{"name":"sea_trawler","group":"boats","file":"boats/sea_trawler.glb","tris":1135,"bytes":84416,"size":{"length_z":13.5,"width_x":4.56,"height_y":7.05},"below_origin":0.85,"meshNodes":["hull","flags","stack"],"sockets":["seat","cargo_0","cargo_1","cargo_2","wake_l","wake_r","lamp","smoke"]},{"name":"haor_houseboat","group":"boats","file":"boats/haor_houseboat.glb","tris":1452,"bytes":104888,"size":{"length_z":18.22,"width_x":4.18,"height_y":4.92},"below_origin":0.55,"meshNodes":["hull","engine","shaft","prop"],"sockets":["smoke","seat","cargo_0","cargo_1","wake_l","wake_r","lamp","stove"]},{"name":"bulkhead","group":"boats","file":"boats/bulkhead.glb","tris":1002,"bytes":70428,"size":{"length_z":24.0,"width_x":6.24,"height_y":5.7},"below_origin":1.1,"meshNodes":["hull"],"sockets":["seat","cargo_0","cargo_1","cargo_2","wake_l","wake_r","lamp","smoke"]},{"name":"k_type_ferry","group":"boats","file":"boats/k_type_ferry.glb","tris":1170,"bytes":74684,"size":{"length_z":28.92,"width_x":8.78,"height_y":9.5},"below_origin":0.9,"meshNodes":["ramp_aft","ramp_bow","hull"],"sockets":["seat","bay_0","bay_1","wake_l","wake_r","lamp","smoke"]},{"name":"passenger_launch","group":"boats","file":"boats/passenger_launch.glb","tris":2582,"bytes":179308,"size":{"length_z":36.0,"width_x":7.76,"height_y":14.3},"below_origin":1.3,"meshNodes":["hull","nameboard"],"sockets":["seat","name_l","name_r","searchlight","wake_l","wake_r","lamp","smoke"]},{"name":"paddle_steamer","group":"boats","file":"boats/paddle_steamer.glb","tris":1986,"bytes":137772,"size":{"length_z":32.0,"width_x":10.3,"height_y":12.2},"below_origin":1.95,"meshNodes":["hull","paddle_l","paddle_r"],"sockets":["seat","name_l","name_r","searchlight","wake_l","wake_r","lamp","smoke"]},{"name":"banana_raft","group":"boats","file":"boats/banana_raft.glb","tris":192,"bytes":14404,"size":{"length_z":3.4,"width_x":2.4,"height_y":3.9},"below_origin":1.2,"meshNodes":["hull","pole"],"sockets":["seat","wake_l","wake_r"]},{"name":"patrol_boat","group":"boats","file":"boats/patrol_boat.glb","tris":770,"bytes":55652,"size":{"length_z":13.0,"width_x":3.68,"height_y":5.25},"below_origin":0.55,"meshNodes":["hull","searchlight","mount"],"sockets":["muzzle","beam","wake_l","wake_r","lamp"]},{"name":"gang_trawler","group":"boats","file":"boats/gang_trawler.glb","tris":1022,"bytes":74780,"size":{"length_z":13.87,"width_x":2.96,"height_y":2.81},"below_origin":0.55,"meshNodes":["hull","engine","shaft","prop"],"sockets":["smoke","seat","crew_0","crew_1","muzzle","wake_l","wake_r","lamp"]},{"name":"coastal_ship","group":"boats","file":"boats/coastal_ship.glb","tris":1110,"bytes":76872,"size":{"length_z":52.0,"width_x":10.4,"height_y":16.2},"below_origin":1.8,"meshNodes":["hull"],"sockets":["wake_l","wake_r","lamp","smoke"]},{"name":"hyacinth_mat","group":"hazards","file":"hazards/hyacinth_mat.glb","tris":708,"bytes":54640,"size":{"length_z":4.71,"width_x":5.56,"height_y":0.69},"below_origin":-0.0,"meshNodes":["hyacinth_mat_mesh"],"sockets":[]},{"name":"bamboo_stakes","group":"hazards","file":"hazards/bamboo_stakes.glb","tris":226,"bytes":16240,"size":{"length_z":0.31,"width_x":8.23,"height_y":3.24},"below_origin":1.4,"meshNodes":["bamboo_stakes_mesh"],"sockets":[]},{"name":"katha_brush_pile","group":"hazards","file":"hazards/katha_brush_pile.glb","tris":424,"bytes":30500,"size":{"length_z":4.66,"width_x":4.69,"height_y":2.5},"below_origin":1.0,"meshNodes":["katha_brush_pile_mesh"],"sockets":[]},{"name":"net_floats","group":"hazards","file":"hazards/net_floats.glb","tris":532,"bytes":43020,"size":{"length_z":0.54,"width_x":12.44,"height_y":2.3},"below_origin":0.6,"meshNodes":["net_floats_mesh"],"sockets":[]},{"name":"drift_log","group":"hazards","file":"hazards/drift_log.glb","tris":64,"bytes":5268,"size":{"length_z":3.91,"width_x":1.1,"height_y":0.9},"below_origin":0.22,"meshNodes":["drift_log_mesh"],"sockets":[]},{"name":"bamboo_timber_raft","group":"hazards","file":"hazards/bamboo_timber_raft.glb","tris":876,"bytes":58264,"size":{"length_z":12.61,"width_x":3.6,"height_y":1.47},"below_origin":0.04,"meshNodes":["bamboo_timber_raft_mesh"],"sockets":["crew"]},{"name":"buoy_red","group":"hazards","file":"hazards/buoy_red.glb","tris":184,"bytes":13532,"size":{"length_z":1.48,"width_x":1.48,"height_y":3.29},"below_origin":0.4,"meshNodes":["buoy_red_mesh"],"sockets":["lamp"]},{"name":"buoy_green","group":"hazards","file":"hazards/buoy_green.glb","tris":184,"bytes":13540,"size":{"length_z":1.48,"width_x":1.48,"height_y":3.29},"below_origin":0.4,"meshNodes":["buoy_green_mesh"],"sockets":["lamp"]},{"name":"buoy_border","group":"hazards","file":"hazards/buoy_border.glb","tris":180,"bytes":13520,"size":{"length_z":1.48,"width_x":1.48,"height_y":3.29},"below_origin":0.4,"meshNodes":["buoy_border_mesh"],"sockets":["lamp"]},{"name":"channel_marker","group":"hazards","file":"hazards/channel_marker.glb","tris":44,"bytes":4208,"size":{"length_z":0.14,"width_x":0.82,"height_y":4.2},"below_origin":1.2,"meshNodes":["channel_marker_mesh"],"sockets":[]},{"name":"wreck","group":"hazards","file":"hazards/wreck.glb","tris":518,"bytes":37040,"size":{"length_z":14.45,"width_x":4.38,"height_y":4.97},"below_origin":2.07,"meshNodes":["wreck_mesh"],"sockets":[]},{"name":"dredger","group":"hazards","file":"hazards/dredger.glb","tris":218,"bytes":17228,"size":{"length_z":15.45,"width_x":5.2,"height_y":8.7},"below_origin":2.2,"meshNodes":["body","cutter"],"sockets":["pipe_out"]},{"name":"dredge_pipe","group":"hazards","file":"hazards/dredge_pipe.glb","tris":140,"bytes":9732,"size":{"length_z":6.0,"width_x":0.96,"height_y":1.15},"below_origin":0.36,"meshNodes":["dredge_pipe_mesh"],"sockets":[]},{"name":"crocodile","group":"hazards","file":"hazards/crocodile.glb","tris":376,"bytes":27912,"size":{"length_z":5.35,"width_x":0.96,"height_y":0.72},"below_origin":0.28,"meshNodes":["body"],"sockets":[]},{"name":"coral_rocks","group":"hazards","file":"hazards/coral_rocks.glb","tris":396,"bytes":33196,"size":{"length_z":3.43,"width_x":4.2,"height_y":1.12},"below_origin":0.57,"meshNodes":["coral_rocks_mesh"],"sockets":[]},{"name":"shushuk_dolphin","group":"wildlife","file":"wildlife/shushuk_dolphin.glb","tris":145,"bytes":11188,"size":{"length_z":3.05,"width_x":1.1,"height_y":0.69},"below_origin":0.07,"meshNodes":["shushuk_dolphin_mesh"],"sockets":[]},{"name":"swimming_tiger","group":"wildlife","file":"wildlife/swimming_tiger.glb","tris":180,"bytes":14244,"size":{"length_z":3.01,"width_x":0.58,"height_y":0.81},"below_origin":0.18,"meshNodes":["swimming_tiger_mesh"],"sockets":[]},{"name":"spotted_deer","group":"wildlife","file":"wildlife/spotted_deer.glb","tris":232,"bytes":17396,"size":{"length_z":1.52,"width_x":0.43,"height_y":2.01},"below_origin":-0.0,"meshNodes":["spotted_deer_mesh"],"sockets":[]},{"name":"pickup_fuel","group":"pickups","file":"pickups/pickup_fuel.glb","tris":56,"bytes":5008,"size":{"length_z":0.32,"width_x":0.5,"height_y":0.83},"below_origin":-0.07,"meshNodes":["pickup_fuel_mesh"],"sockets":[]},{"name":"pickup_food","group":"pickups","file":"pickups/pickup_food.glb","tris":246,"bytes":16168,"size":{"length_z":0.54,"width_x":0.62,"height_y":0.85},"below_origin":-0.02,"meshNodes":["pickup_food_mesh"],"sockets":[]},{"name":"pickup_water","group":"pickups","file":"pickups/pickup_water.glb","tris":116,"bytes":8968,"size":{"length_z":0.64,"width_x":0.68,"height_y":0.66},"below_origin":0,"meshNodes":["pickup_water_mesh"],"sockets":[]},{"name":"pickup_coconut","group":"pickups","file":"pickups/pickup_coconut.glb","tris":224,"bytes":18732,"size":{"length_z":0.7,"width_x":0.84,"height_y":0.8},"below_origin":0.05,"meshNodes":["pickup_coconut_mesh"],"sockets":[]},{"name":"pickup_hilsa","group":"pickups","file":"pickups/pickup_hilsa.glb","tris":126,"bytes":11032,"size":{"length_z":1.0,"width_x":0.9,"height_y":0.35},"below_origin":0.04,"meshNodes":["pickup_hilsa_mesh"],"sockets":[]},{"name":"pickup_repair","group":"pickups","file":"pickups/pickup_repair.glb","tris":54,"bytes":5036,"size":{"length_z":0.4,"width_x":0.78,"height_y":0.65},"below_origin":-0.04,"meshNodes":["pickup_repair_mesh"],"sockets":[]},{"name":"cargo_crate","group":"pickups","file":"pickups/cargo_crate.glb","tris":36,"bytes":3756,"size":{"length_z":0.62,"width_x":0.82,"height_y":0.62},"below_origin":-0.05,"meshNodes":["cargo_crate_mesh"],"sockets":[]},{"name":"cargo_jute","group":"pickups","file":"pickups/cargo_jute.glb","tris":108,"bytes":8800,"size":{"length_z":1.3,"width_x":1.94,"height_y":1.06},"below_origin":-0.03,"meshNodes":["cargo_jute_mesh"],"sockets":[]},{"name":"coconut_palm","group":"shore","file":"shore/coconut_palm.glb","tris":426,"bytes":32036,"size":{"length_z":5.96,"width_x":6.31,"height_y":8.08},"below_origin":0.01,"meshNodes":["coconut_palm_mesh"],"sockets":[]},{"name":"date_palm","group":"shore","file":"shore/date_palm.glb","tris":426,"bytes":32024,"size":{"length_z":5.95,"width_x":5.89,"height_y":6.22},"below_origin":0.01,"meshNodes":["date_palm_mesh"],"sockets":[]},{"name":"banana_clump","group":"shore","file":"shore/banana_clump.glb","tris":468,"bytes":33996,"size":{"length_z":3.81,"width_x":4.36,"height_y":2.97},"below_origin":-0.0,"meshNodes":["banana_clump_mesh"],"sockets":[]},{"name":"mango_tree","group":"shore","file":"shore/mango_tree.glb","tris":358,"bytes":28972,"size":{"length_z":5.36,"width_x":4.87,"height_y":5.24},"below_origin":-0.0,"meshNodes":["mango_tree_mesh"],"sockets":[]},{"name":"rain_tree","group":"shore","file":"shore/rain_tree.glb","tris":358,"bytes":28968,"size":{"length_z":5.34,"width_x":4.71,"height_y":5.44},"below_origin":-0.0,"meshNodes":["rain_tree_mesh"],"sockets":[]},{"name":"sundari_mangrove","group":"shore","file":"shore/sundari_mangrove.glb","tris":404,"bytes":31788,"size":{"length_z":4.18,"width_x":3.38,"height_y":4.87},"below_origin":0.52,"meshNodes":["sundari_mangrove_mesh"],"sockets":[]},{"name":"keora_mangrove","group":"shore","file":"shore/keora_mangrove.glb","tris":404,"bytes":31780,"size":{"length_z":3.97,"width_x":3.49,"height_y":5.19},"below_origin":0.52,"meshNodes":["keora_mangrove_mesh"],"sockets":[]},{"name":"golpata_nypa","group":"shore","file":"shore/golpata_nypa.glb","tris":108,"bytes":8788,"size":{"length_z":2.87,"width_x":2.58,"height_y":2.86},"below_origin":-0.0,"meshNodes":["golpata_nypa_mesh"],"sockets":[]},{"name":"kash_reeds","group":"shore","file":"shore/kash_reeds.glb","tris":34,"bytes":4688,"size":{"length_z":2.47,"width_x":2.54,"height_y":1.7},"below_origin":0,"meshNodes":["kash_reeds_mesh"],"sockets":[]},{"name":"paddy_plot","group":"shore","file":"shore/paddy_plot.glb","tris":348,"bytes":34772,"size":{"length_z":8.24,"width_x":8.24,"height_y":0.75},"below_origin":0.05,"meshNodes":["paddy_plot_mesh"],"sockets":[]},{"name":"paddy_flooded","group":"shore","file":"shore/paddy_flooded.glb","tris":70,"bytes":8392,"size":{"length_z":7.48,"width_x":7.56,"height_y":0.75},"below_origin":0.05,"meshNodes":["paddy_flooded_mesh"],"sockets":[]},{"name":"house_tin","group":"shore","file":"shore/house_tin.glb","tris":134,"bytes":10392,"size":{"length_z":4.3,"width_x":5.8,"height_y":3.75},"below_origin":-0.0,"meshNodes":["house_tin_mesh"],"sockets":[]},{"name":"house_thatch","group":"shore","file":"shore/house_thatch.glb","tris":134,"bytes":10404,"size":{"length_z":4.3,"width_x":5.8,"height_y":3.75},"below_origin":-0.0,"meshNodes":["house_thatch_mesh"],"sockets":[]},{"name":"stilt_house","group":"shore","file":"shore/stilt_house.glb","tris":200,"bytes":14828,"size":{"length_z":5.18,"width_x":4.6,"height_y":6.2},"below_origin":1.5,"meshNodes":["stilt_house_mesh"],"sockets":[]},{"name":"gang_hideout","group":"shore","file":"shore/gang_hideout.glb","tris":408,"bytes":29140,"size":{"length_z":13.1,"width_x":9.4,"height_y":6.7},"below_origin":2.0,"meshNodes":["gang_hideout_mesh"],"sockets":["mooring","hostage_0","hostage_1","hostage_2","hostage_3","lamp","guard"]},{"name":"town_block_a","group":"shore","file":"shore/town_block_a.glb","tris":448,"bytes":32340,"size":{"length_z":6.65,"width_x":6.7,"height_y":9.3},"below_origin":-0.0,"meshNodes":["town_block_a_mesh"],"sockets":[]},{"name":"town_block_b","group":"shore","file":"shore/town_block_b.glb","tris":688,"bytes":49132,"size":{"length_z":6.65,"width_x":6.7,"height_y":14.5},"below_origin":-0.0,"meshNodes":["town_block_b_mesh"],"sockets":[]},{"name":"town_block_c","group":"shore","file":"shore/town_block_c.glb","tris":328,"bytes":23936,"size":{"length_z":6.65,"width_x":6.7,"height_y":6.7},"below_origin":-0.0,"meshNodes":["town_block_c_mesh"],"sockets":[]},{"name":"godown_warehouse","group":"shore","file":"shore/godown_warehouse.glb","tris":54,"bytes":5072,"size":{"length_z":7.2,"width_x":13.6,"height_y":5.0},"below_origin":-0.0,"meshNodes":["godown_warehouse_mesh"],"sockets":[]},{"name":"brick_kiln","group":"shore","file":"shore/brick_kiln.glb","tris":156,"bytes":10988,"size":{"length_z":9.5,"width_x":13.0,"height_y":16.2},"below_origin":-0.0,"meshNodes":["brick_kiln_mesh"],"sockets":["smoke"]},{"name":"ghat_steps","group":"shore","file":"shore/ghat_steps.glb","tris":172,"bytes":13056,"size":{"length_z":9.94,"width_x":9.3,"height_y":3.07},"below_origin":0.88,"meshNodes":["ghat_steps_mesh"],"sockets":["mooring"]},{"name":"terminal_pontoon","group":"shore","file":"shore/terminal_pontoon.glb","tris":284,"bytes":19952,"size":{"length_z":13.71,"width_x":17.6,"height_y":4.53},"below_origin":0.25,"meshNodes":["terminal_pontoon_mesh"],"sockets":["board","mooring"]},{"name":"fuel_barge","group":"shore","file":"shore/fuel_barge.glb","tris":160,"bytes":11740,"size":{"length_z":10.1,"width_x":5.5,"height_y":5.25},"below_origin":0.25,"meshNodes":["fuel_barge_mesh"],"sockets":["pump","mooring","board"]},{"name":"tea_boat","group":"shore","file":"shore/tea_boat.glb","tris":822,"bytes":58440,"size":{"length_z":7.2,"width_x":2.14,"height_y":2.16},"below_origin":0.28,"meshNodes":["tea_boat_mesh"],"sockets":["keeper","mooring"]},{"name":"guava_boat","group":"shore","file":"shore/guava_boat.glb","tris":1874,"bytes":146656,"size":{"length_z":6.6,"width_x":1.52,"height_y":1.29},"below_origin":0.24,"meshNodes":["guava_boat_mesh"],"sockets":["keeper"]},{"name":"tube_well","group":"shore","file":"shore/tube_well.glb","tris":124,"bytes":9000,"size":{"length_z":1.91,"width_x":1.78,"height_y":1.38},"below_origin":-0.0,"meshNodes":["tube_well_mesh"],"sockets":[]},{"name":"border_watchtower","group":"shore","file":"shore/border_watchtower.glb","tris":300,"bytes":22380,"size":{"length_z":3.7,"width_x":3.65,"height_y":9.92},"below_origin":0.02,"meshNodes":["tower","searchlight"],"sockets":["beam","muzzle"]},{"name":"lighthouse","group":"shore","file":"shore/lighthouse.glb","tris":308,"bytes":19644,"size":{"length_z":4.34,"width_x":4.34,"height_y":15.3},"below_origin":-0.0,"meshNodes":["lighthouse_mesh"],"sockets":["lamp"]},{"name":"port_gantry_crane","group":"shore","file":"shore/port_gantry_crane.glb","tris":154,"bytes":11984,"size":{"length_z":30.0,"width_x":7.8,"height_y":21.5},"below_origin":-0.0,"meshNodes":["port_gantry_crane_mesh"],"sockets":[]},{"name":"bridge_pier","group":"shore","file":"shore/bridge_pier.glb","tris":168,"bytes":12276,"size":{"length_z":4.32,"width_x":8.4,"height_y":15.9},"below_origin":3.0,"meshNodes":["bridge_pier_mesh"],"sockets":["deck"]},{"name":"bridge_span_truss","group":"shore","file":"shore/bridge_span_truss.glb","tris":488,"bytes":35432,"size":{"length_z":32.22,"width_x":7.6,"height_y":5.95},"below_origin":4.3,"meshNodes":["bridge_span_truss_mesh"],"sockets":[]},{"name":"bridge_span_truss_red","group":"shore","file":"shore/bridge_span_truss_red.glb","tris":488,"bytes":35448,"size":{"length_z":32.24,"width_x":7.6,"height_y":6.2},"below_origin":-0.1,"meshNodes":["bridge_span_truss_red_mesh"],"sockets":[]},{"name":"bridge_span_girder","group":"shore","file":"shore/bridge_span_girder.glb","tris":156,"bytes":12192,"size":{"length_z":46.4,"width_x":7.6,"height_y":3.05},"below_origin":1.4,"meshNodes":["bridge_span_girder_mesh"],"sockets":[]},{"name":"bridge_pylon_cable","group":"shore","file":"shore/bridge_pylon_cable.glb","tris":84,"bytes":7184,"size":{"length_z":5.0,"width_x":11.0,"height_y":38.51},"below_origin":3.01,"meshNodes":["bridge_pylon_cable_mesh"],"sockets":["deck","cable_top"]}]`),tn=JSON.parse(`[{"key":"dhaka_barishal","traffic":"launch","stops":["sadarghat","chandpur","barishal"],"lengthGameM":13893,"approxRealKm":139,"points":[[28752.0,32208.0],[28752.0,32240.0],[29136.0,32624.0],[29136.0,32656.0],[29232.0,32752.0],[29232.0,32816.0],[29264.0,32848.0],[29264.0,32976.0],[29200.0,33040.0],[29200.0,33232.0],[29456.0,33488.0],[29488.0,33488.0],[29584.0,33584.0],[29648.0,33584.0],[29680.0,33616.0],[29712.0,33616.0],[29808.0,33680.0],[29872.0,33680.0],[29904.0,33712.0],[30288.0,33712.0],[30448.0,33872.0],[30448.0,34160.0],[30480.0,34192.0],[30480.0,35536.0],[30576.0,35632.0],[30576.0,35760.0],[30608.0,35792.0],[30608.0,35952.0],[30736.0,36080.0],[30736.0,36176.0],[30768.0,36208.0],[30768.0,36912.0],[30864.0,37040.0],[30896.0,37200.0],[31152.0,37456.0],[31120.0,37456.0],[30896.0,37680.0],[30896.0,39728.0],[30864.0,39760.0],[30864.0,40592.0],[30320.0,41136.0],[30064.0,41136.0],[29456.0,41744.0],[29456.0,41872.0],[29424.0,41904.0],[29424.0,41968.0],[29136.0,42256.0],[29136.0,42288.0],[29104.0,42320.0],[29104.0,42576.0],[28528.0,43152.0],[28528.0,43216.0],[28368.0,43376.0]]},{"key":"dhaka_chandpur","traffic":"launch","stops":["sadarghat","chandpur"],"lengthGameM":6651,"approxRealKm":67,"points":[[28752.0,32208.0],[28752.0,32240.0],[29136.0,32624.0],[29136.0,32656.0],[29232.0,32752.0],[29232.0,32816.0],[29264.0,32848.0],[29264.0,32976.0],[29200.0,33040.0],[29200.0,33232.0],[29456.0,33488.0],[29488.0,33488.0],[29584.0,33584.0],[29648.0,33584.0],[29680.0,33616.0],[29712.0,33616.0],[29808.0,33680.0],[29872.0,33680.0],[29904.0,33712.0],[30288.0,33712.0],[30448.0,33872.0],[30448.0,34160.0],[30480.0,34192.0],[30480.0,35536.0],[30576.0,35632.0],[30576.0,35760.0],[30608.0,35792.0],[30608.0,35952.0],[30736.0,36080.0],[30736.0,36176.0],[30768.0,36208.0],[30768.0,36912.0],[30864.0,37040.0],[30896.0,37200.0],[31152.0,37456.0]]},{"key":"dhaka_khulna","traffic":"steamer","stops":["sadarghat","chandpur","barishal","mongla","khulna"],"lengthGameM":30598,"approxRealKm":306,"points":[[28752.0,32208.0],[28752.0,32240.0],[29136.0,32624.0],[29136.0,32656.0],[29232.0,32752.0],[29232.0,32816.0],[29264.0,32848.0],[29264.0,32976.0],[29200.0,33040.0],[29200.0,33232.0],[29456.0,33488.0],[29488.0,33488.0],[29584.0,33584.0],[29648.0,33584.0],[29680.0,33616.0],[29712.0,33616.0],[29808.0,33680.0],[29872.0,33680.0],[29904.0,33712.0],[30288.0,33712.0],[30448.0,33872.0],[30448.0,34160.0],[30480.0,34192.0],[30480.0,35536.0],[30576.0,35632.0],[30576.0,35760.0],[30608.0,35792.0],[30608.0,35952.0],[30736.0,36080.0],[30736.0,36176.0],[30768.0,36208.0],[30768.0,36912.0],[30864.0,37040.0],[30896.0,37200.0],[31152.0,37456.0],[31120.0,37456.0],[30896.0,37680.0],[30896.0,39728.0],[30864.0,39760.0],[30864.0,40592.0],[30320.0,41136.0],[30064.0,41136.0],[29456.0,41744.0],[29456.0,41872.0],[29424.0,41904.0],[29424.0,41968.0],[29136.0,42256.0],[29136.0,42288.0],[29104.0,42320.0],[29104.0,42576.0],[28528.0,43152.0],[28528.0,43216.0],[28368.0,43376.0],[28368.0,43472.0],[28336.0,43504.0],[28304.0,43600.0],[28176.0,43728.0],[28176.0,43760.0],[28048.0,43888.0],[27984.0,43888.0],[27888.0,43792.0],[27568.0,43792.0],[27376.0,44016.0],[27184.0,44016.0],[27088.0,44080.0],[26576.0,44080.0],[26544.0,44112.0],[26448.0,44112.0],[26256.0,43920.0],[26160.0,43920.0],[26064.0,43824.0],[26000.0,43824.0],[25872.0,43728.0],[25744.0,43728.0],[25616.0,43824.0],[25552.0,43824.0],[25456.0,43888.0],[25392.0,43888.0],[25360.0,43920.0],[25328.0,43920.0],[25040.0,44208.0],[25008.0,44304.0],[24816.0,44496.0],[24816.0,44816.0],[24784.0,44848.0],[24784.0,45424.0],[24368.0,45840.0],[24336.0,46064.0],[23600.0,46800.0],[23376.0,46800.0],[23216.0,46640.0],[23216.0,46448.0],[23248.0,46416.0],[23248.0,46224.0],[23088.0,46064.0],[23088.0,45968.0],[22832.0,45712.0],[22512.0,45712.0],[22352.0,45552.0],[22352.0,45520.0],[22032.0,45200.0],[21936.0,45168.0],[21872.0,45104.0],[21840.0,45104.0],[21616.0,44976.0],[21520.0,44976.0],[21456.0,45040.0],[21424.0,45040.0],[21392.0,45072.0],[21328.0,45072.0],[21264.0,45168.0],[21264.0,45264.0],[21136.0,45392.0],[20784.0,45392.0],[20528.0,45648.0],[20528.0,45712.0],[20464.0,45776.0],[20432.0,45776.0],[20304.0,45648.0],[20304.0,45616.0],[20272.0,45584.0],[20272.0,45488.0],[20240.0,45456.0],[20240.0,45360.0],[20208.0,45328.0],[20208.0,45232.0],[20176.0,45200.0],[20176.0,44912.0],[19728.0,44464.0],[19728.0,44432.0],[19696.0,44400.0],[19696.0,43952.0],[19728.0,43920.0],[19728.0,43856.0],[19760.0,43824.0],[19760.0,43312.0],[19728.0,43280.0],[19728.0,43216.0],[19664.0,43120.0],[19664.0,42992.0],[19824.0,42832.0],[19856.0,42832.0],[20016.0,42736.0],[20080.0,42736.0],[20112.0,42704.0],[20144.0,42704.0],[20272.0,42576.0],[20272.0,42160.0],[20176.0,42064.0],[20080.0,42064.0]]},{"key":"chattogram_dhaka","traffic":"lighter","stops":["chattogram","sandwip","chandpur","narayanganj"],"lengthGameM":25901,"approxRealKm":259,"points":[[43248.0,47568.0],[43152.0,47600.0],[42928.0,47824.0],[42928.0,48016.0],[43024.0,48112.0],[43120.0,48112.0],[43248.0,48240.0],[43248.0,48368.0],[42960.0,48656.0],[41552.0,48656.0],[39184.0,46288.0],[39184.0,45936.0],[39216.0,45904.0],[35568.0,45904.0],[31728.0,42064.0],[31696.0,41968.0],[31632.0,41904.0],[31632.0,41808.0],[31600.0,41776.0],[31600.0,41712.0],[31344.0,41456.0],[31344.0,41424.0],[31248.0,41264.0],[31248.0,41136.0],[31216.0,41104.0],[31152.0,40944.0],[31088.0,40880.0],[31088.0,40784.0],[31056.0,40752.0],[31024.0,40592.0],[30960.0,40528.0],[30960.0,37616.0],[31120.0,37456.0],[31152.0,37456.0],[30896.0,37200.0],[30864.0,37040.0],[30768.0,36912.0],[30768.0,36208.0],[30736.0,36176.0],[30736.0,36080.0],[30608.0,35952.0],[30608.0,35760.0],[30576.0,35728.0],[30576.0,35632.0],[30480.0,35536.0],[30480.0,34192.0],[30448.0,34160.0],[30448.0,33872.0],[30288.0,33712.0],[29904.0,33712.0],[29712.0,33520.0],[29712.0,33200.0]]},{"key":"kolkata_narayanganj","traffic":"barge","stops":["kolkata","haldia","namkhana","hemnagar","angtihara","mongla","barishal","chandpur","narayanganj"],"lengthGameM":65071,"approxRealKm":651,"points":[[7600.0,44848.0],[7536.0,44848.0],[7376.0,45008.0],[6960.0,45008.0],[6928.0,44976.0],[6672.0,44976.0],[6544.0,45104.0],[6544.0,45200.0],[6352.0,45392.0],[6256.0,45392.0],[6224.0,45424.0],[6192.0,45424.0],[5936.0,45680.0],[5904.0,45680.0],[5776.0,45808.0],[5648.0,45808.0],[5616.0,45840.0],[5520.0,45840.0],[5360.0,46000.0],[5360.0,46224.0],[5456.0,46352.0],[5456.0,46640.0],[5104.0,46992.0],[5104.0,47024.0],[5072.0,47056.0],[5072.0,47856.0],[4944.0,48080.0],[4944.0,48176.0],[4912.0,48208.0],[4912.0,48432.0],[4816.0,48560.0],[4816.0,48784.0],[4944.0,48912.0],[5232.0,48912.0],[5328.0,48976.0],[5456.0,48976.0],[6064.0,49584.0],[6064.0,49616.0],[6128.0,49680.0],[6128.0,50128.0],[5520.0,50736.0],[5360.0,50768.0],[5296.0,50832.0],[5264.0,50832.0],[5232.0,50832.0],[5200.0,50832.0],[5168.0,50832.0],[5136.0,50832.0],[5104.0,50832.0],[5072.0,50832.0],[5040.0,50832.0],[5008.0,50832.0],[4976.0,50832.0],[4944.0,50832.0],[4912.0,50832.0],[4880.0,50832.0],[4848.0,50832.0],[4848.0,50832.0],[4880.0,50832.0],[4912.0,50832.0],[4944.0,50832.0],[4976.0,50832.0],[5008.0,50832.0],[5040.0,50832.0],[5072.0,50832.0],[5104.0,50832.0],[5136.0,50832.0],[5168.0,50832.0],[5200.0,50832.0],[5232.0,50832.0],[5264.0,50832.0],[5296.0,50832.0],[5520.0,50832.0],[5584.0,50896.0],[5584.0,51824.0],[5648.0,51888.0],[5648.0,52592.0],[5744.0,52688.0],[5744.0,52720.0],[5808.0,52816.0],[5808.0,52880.0],[5904.0,53008.0],[5904.0,53040.0],[6000.0,53200.0],[6032.0,53424.0],[6384.0,53776.0],[6448.0,53776.0],[6512.0,53840.0],[6704.0,53840.0],[6736.0,53872.0],[6832.0,53872.0],[6896.0,53936.0],[6896.0,54160.0],[7120.0,54384.0],[7472.0,54384.0],[7696.0,54608.0],[7920.0,54608.0],[8016.0,54544.0],[8400.0,54544.0],[8560.0,54384.0],[8752.0,54384.0],[9072.0,54064.0],[9072.0,53808.0],[9104.0,53776.0],[9104.0,53680.0],[9136.0,53648.0],[9136.0,53584.0],[9520.0,53200.0],[9680.0,53200.0],[9968.0,52912.0],[9968.0,52848.0],[10064.0,52688.0],[10064.0,52560.0],[10096.0,52528.0],[10096.0,52464.0],[10672.0,51888.0],[10960.0,51888.0],[11312.0,51536.0],[11312.0,51504.0],[11376.0,51440.0],[11376.0,51376.0],[11696.0,51056.0],[11696.0,50416.0],[11728.0,50384.0],[11728.0,50352.0],[12336.0,49744.0],[12496.0,49744.0],[12528.0,49712.0],[12592.0,49712.0],[12656.0,49648.0],[12688.0,49648.0],[12816.0,49520.0],[12816.0,49392.0],[12944.0,49264.0],[13456.0,49264.0],[13520.0,49200.0],[13584.0,49200.0],[13616.0,49168.0],[13648.0,49168.0],[13776.0,49040.0],[14128.0,49040.0],[14224.0,48944.0],[14352.0,48944.0],[14512.0,49104.0],[14512.0,49296.0],[14768.0,49552.0],[15120.0,49552.0],[15152.0,49520.0],[15184.0,49520.0],[15280.0,49424.0],[15536.0,49424.0],[15632.0,49520.0],[15632.0,49680.0],[15568.0,49744.0],[15568.0,49936.0],[15856.0,50224.0],[16080.0,50224.0],[16144.0,50160.0],[16144.0,50000.0],[16304.0,49840.0],[16368.0,49840.0],[16560.0,50032.0],[16880.0,50032.0],[17072.0,49840.0],[17072.0,49680.0],[17136.0,49616.0],[17136.0,49584.0],[17168.0,49552.0],[17168.0,49488.0],[17584.0,49072.0],[17584.0,48944.0],[17808.0,48720.0],[17712.0,48720.0],[17360.0,48368.0],[17360.0,48080.0],[16976.0,47696.0],[16976.0,47024.0],[16944.0,46992.0],[16944.0,46512.0],[16912.0,46480.0],[16912.0,46448.0],[16784.0,46320.0],[16784.0,46192.0],[16944.0,46032.0],[16944.0,46000.0],[17008.0,45936.0],[17104.0,45936.0],[17168.0,45872.0],[17168.0,45840.0],[17104.0,45776.0],[17040.0,45776.0],[16912.0,45648.0],[16912.0,45616.0],[16848.0,45520.0],[16848.0,45168.0],[16880.0,45136.0],[16880.0,45104.0],[17072.0,44944.0],[18160.0,44944.0],[18608.0,45392.0],[18768.0,45392.0],[18832.0,45328.0],[18832.0,45200.0],[18896.0,45136.0],[18896.0,45104.0],[18928.0,45072.0],[18928.0,45008.0],[19056.0,44848.0],[19152.0,44848.0],[19248.0,44752.0],[19344.0,44752.0],[19376.0,44784.0],[19440.0,44784.0],[19664.0,44560.0],[19792.0,44560.0],[20176.0,44944.0],[20176.0,45200.0],[20208.0,45232.0],[20208.0,45328.0],[20240.0,45360.0],[20272.0,45584.0],[20304.0,45616.0],[20304.0,45648.0],[20432.0,45776.0],[20464.0,45776.0],[20528.0,45712.0],[20528.0,45648.0],[20784.0,45392.0],[21136.0,45392.0],[21264.0,45264.0],[21264.0,45168.0],[21328.0,45072.0],[21392.0,45072.0],[21520.0,44976.0],[21616.0,44976.0],[21648.0,45008.0],[21872.0,45104.0],[21936.0,45168.0],[22032.0,45200.0],[22352.0,45520.0],[22352.0,45552.0],[22512.0,45712.0],[22832.0,45712.0],[23088.0,45968.0],[23088.0,46064.0],[23248.0,46224.0],[23248.0,46416.0],[23216.0,46448.0],[23216.0,46640.0],[23376.0,46800.0],[23600.0,46800.0],[24336.0,46064.0],[24368.0,45840.0],[24784.0,45424.0],[24784.0,44848.0],[24816.0,44816.0],[24816.0,44496.0],[25008.0,44304.0],[25040.0,44208.0],[25328.0,43920.0],[25360.0,43920.0],[25392.0,43888.0],[25456.0,43888.0],[25552.0,43824.0],[25616.0,43824.0],[25744.0,43728.0],[25872.0,43728.0],[26000.0,43824.0],[26064.0,43824.0],[26160.0,43920.0],[26256.0,43920.0],[26448.0,44112.0],[26544.0,44112.0],[26576.0,44080.0],[27088.0,44080.0],[27184.0,44016.0],[27376.0,44016.0],[27568.0,43792.0],[27888.0,43792.0],[27984.0,43888.0],[28048.0,43888.0],[28304.0,43600.0],[28304.0,43568.0],[28368.0,43472.0],[28368.0,43376.0],[28528.0,43216.0],[28528.0,43152.0],[29104.0,42576.0],[29104.0,42320.0],[29136.0,42288.0],[29136.0,42256.0],[29424.0,41968.0],[29424.0,41904.0],[29456.0,41872.0],[29456.0,41744.0],[30064.0,41136.0],[30320.0,41136.0],[30864.0,40592.0],[30864.0,39760.0],[30896.0,39728.0],[30896.0,37680.0],[31120.0,37456.0],[31152.0,37456.0],[30896.0,37200.0],[30864.0,37040.0],[30768.0,36912.0],[30768.0,36208.0],[30736.0,36176.0],[30736.0,36080.0],[30608.0,35952.0],[30608.0,35760.0],[30576.0,35728.0],[30576.0,35632.0],[30480.0,35536.0],[30480.0,34192.0],[30448.0,34160.0],[30448.0,33872.0],[30288.0,33712.0],[29904.0,33712.0],[29712.0,33520.0],[29712.0,33200.0]]},{"key":"aricha_dhubri","traffic":"barge","stops":["aricha","sirajganj","chilmari","dhubri"],"lengthGameM":26538,"approxRealKm":265,"points":[[22256.0,30704.0],[22064.0,30512.0],[22064.0,30352.0],[22032.0,30320.0],[22032.0,29840.0],[21936.0,29712.0],[21936.0,29520.0],[21904.0,29488.0],[21904.0,29264.0],[21872.0,29232.0],[21872.0,27856.0],[22128.0,27600.0],[22128.0,27568.0],[22192.0,27472.0],[22192.0,24368.0],[21680.0,23856.0],[21680.0,23536.0],[21616.0,23472.0],[21616.0,23248.0],[21584.0,23216.0],[21584.0,23024.0],[21520.0,22960.0],[21520.0,22896.0],[21488.0,22864.0],[21424.0,22704.0],[21360.0,22640.0],[21360.0,21680.0],[21264.0,21520.0],[21264.0,20976.0],[20720.0,20432.0],[20720.0,20304.0],[20688.0,20272.0],[20688.0,18224.0],[20720.0,18192.0],[20720.0,17200.0],[20752.0,17168.0],[20784.0,17008.0],[21328.0,16464.0],[21328.0,16432.0],[21360.0,16400.0],[21360.0,12848.0],[21392.0,12816.0],[21392.0,11792.0],[21488.0,11664.0],[21488.0,11632.0],[21712.0,11408.0],[21712.0,10736.0],[21744.0,10704.0],[21744.0,10384.0],[22736.0,9392.0],[22736.0,9072.0],[24144.0,7664.0],[24144.0,6512.0]]},{"key":"dhubri_guwahati","traffic":"barge","stops":["dhubri","jogighopa","guwahati"],"lengthGameM":20056,"approxRealKm":201,"points":[[24144.0,6512.0],[24176.0,6544.0],[24496.0,6544.0],[24688.0,6416.0],[24816.0,6416.0],[24912.0,6352.0],[25328.0,6352.0],[25488.0,6192.0],[25776.0,6192.0],[26096.0,5872.0],[26192.0,5872.0],[26416.0,5648.0],[26448.0,5648.0],[26480.0,5616.0],[26640.0,5616.0],[26672.0,5584.0],[26704.0,5584.0],[26736.0,5552.0],[26800.0,5552.0],[26832.0,5520.0],[27472.0,5520.0],[27536.0,5456.0],[27568.0,5456.0],[27728.0,5296.0],[27760.0,5296.0],[27856.0,5232.0],[27920.0,5232.0],[28016.0,5168.0],[28304.0,5168.0],[29072.0,4400.0],[29104.0,4400.0],[29168.0,4336.0],[30288.0,4336.0],[30416.0,4208.0],[30544.0,4336.0],[31152.0,4336.0],[31376.0,4464.0],[31536.0,4464.0],[31568.0,4496.0],[33616.0,4496.0],[33712.0,4400.0],[36400.0,4400.0],[36432.0,4432.0],[36464.0,4432.0],[36624.0,4528.0],[36688.0,4528.0],[36720.0,4560.0],[36848.0,4560.0],[36880.0,4592.0],[37136.0,4592.0],[37168.0,4624.0],[37328.0,4624.0],[37360.0,4656.0],[37616.0,4656.0],[37648.0,4688.0],[37776.0,4688.0],[37968.0,4848.0],[38128.0,4848.0],[38224.0,4912.0],[38384.0,4944.0],[38480.0,5040.0],[38768.0,5040.0],[38800.0,5072.0],[38896.0,5072.0],[38928.0,5104.0],[39248.0,5104.0],[39312.0,5168.0],[39344.0,5168.0],[39504.0,5264.0],[40080.0,5264.0],[40112.0,5232.0],[40272.0,5168.0],[40336.0,5104.0],[40432.0,5072.0],[40528.0,4976.0],[40592.0,4976.0],[40624.0,4944.0],[40656.0,4944.0],[40848.0,4752.0],[40880.0,4752.0],[40944.0,4688.0],[42128.0,4688.0],[42320.0,4496.0],[42384.0,4496.0]]},{"key":"rajshahi_aricha","traffic":"country","stops":["rajshahi","aricha"],"lengthGameM":16117,"approxRealKm":161,"points":[[10160.0,24912.0],[10256.0,25008.0],[10576.0,25008.0],[10704.0,25104.0],[10736.0,25104.0],[10832.0,25200.0],[10992.0,25200.0],[11024.0,25232.0],[11088.0,25232.0],[11440.0,25584.0],[11440.0,25648.0],[11536.0,25776.0],[11536.0,25840.0],[11568.0,25872.0],[11568.0,25904.0],[11600.0,25936.0],[11600.0,26000.0],[11632.0,26032.0],[11632.0,26608.0],[12624.0,27600.0],[12656.0,27600.0],[12720.0,27664.0],[13424.0,27664.0],[13616.0,27472.0],[13648.0,27472.0],[13680.0,27440.0],[14256.0,27440.0],[14320.0,27504.0],[14416.0,27536.0],[14544.0,27664.0],[14544.0,28016.0],[14576.0,28048.0],[14576.0,28112.0],[14608.0,28144.0],[14608.0,28400.0],[14640.0,28432.0],[14640.0,28592.0],[14672.0,28624.0],[14672.0,28688.0],[15184.0,29200.0],[15280.0,29232.0],[15504.0,29424.0],[15536.0,29424.0],[15568.0,29456.0],[15632.0,29456.0],[15792.0,29552.0],[15856.0,29552.0],[15888.0,29584.0],[15952.0,29584.0],[15984.0,29616.0],[16528.0,29616.0],[16560.0,29648.0],[16752.0,29648.0],[16880.0,29744.0],[17424.0,29744.0],[17456.0,29776.0],[17488.0,29776.0],[17520.0,29808.0],[17584.0,29808.0],[17616.0,29840.0],[17776.0,29840.0],[17840.0,29904.0],[17904.0,29904.0],[17936.0,29936.0],[17968.0,29936.0],[18096.0,30064.0],[18192.0,30096.0],[18256.0,30160.0],[18320.0,30160.0],[18416.0,30256.0],[18544.0,30256.0],[18576.0,30288.0],[18672.0,30320.0],[18960.0,30608.0],[19056.0,30608.0],[19088.0,30640.0],[19152.0,30640.0],[19184.0,30672.0],[19280.0,30704.0],[19344.0,30768.0],[19376.0,30768.0],[19664.0,30928.0],[19728.0,30928.0],[19792.0,30992.0],[20048.0,30992.0],[20144.0,31056.0],[20304.0,31056.0],[20336.0,31088.0],[20560.0,31120.0],[20592.0,31152.0],[20624.0,31152.0],[20656.0,31184.0],[20720.0,31184.0],[20752.0,31216.0],[21648.0,31216.0],[22160.0,30704.0],[22256.0,30704.0]]},{"key":"maia_rajshahi","traffic":"barge","stops":["maia","godagari","rajshahi"],"lengthGameM":4543,"approxRealKm":45,"points":[[6800.0,23984.0],[6800.0,23952.0],[6704.0,23856.0],[6704.0,23728.0],[6864.0,23568.0],[7152.0,23568.0],[7408.0,23824.0],[7504.0,23824.0],[7504.0,24048.0],[7664.0,24208.0],[7664.0,24240.0],[7728.0,24304.0],[7728.0,24336.0],[8272.0,24880.0],[8304.0,24880.0],[8336.0,24912.0],[10160.0,24912.0]]},{"key":"bhairab_sunamganj","traffic":"bulkhead","stops":["bhairab","sunamganj"],"lengthGameM":13238,"approxRealKm":132,"points":[[34608.0,28432.0],[34672.0,28432.0],[35216.0,27888.0],[35216.0,27344.0],[35408.0,27152.0],[35408.0,23600.0],[38672.0,20336.0],[38672.0,18480.0],[38864.0,18288.0],[38864.0,17040.0],[38832.0,17008.0]]},{"key":"sunamganj_sylhet","traffic":"bulkhead","stops":["sunamganj","chhatak","sylhet"],"lengthGameM":6510,"approxRealKm":65,"points":[[38832.0,17008.0],[38864.0,16976.0],[38896.0,16976.0],[39056.0,16784.0],[39248.0,16784.0],[39280.0,16752.0],[39888.0,16752.0],[40048.0,16912.0],[40048.0,16976.0],[40176.0,17104.0],[40336.0,17104.0],[40496.0,17264.0],[40592.0,17264.0],[40720.0,17392.0],[40816.0,17392.0],[40848.0,17424.0],[41040.0,17424.0],[41072.0,17456.0],[41424.0,17456.0],[41456.0,17424.0],[41520.0,17424.0],[41552.0,17392.0],[41648.0,17392.0],[41840.0,17616.0],[41872.0,17776.0],[42096.0,18032.0],[42096.0,18256.0],[42288.0,18448.0],[42288.0,18640.0],[42256.0,18672.0],[42256.0,18768.0],[42320.0,18832.0],[42448.0,18832.0],[42480.0,18800.0],[43216.0,18800.0],[43344.0,18928.0],[43344.0,18992.0],[43376.0,19024.0],[43472.0,19024.0],[43504.0,19056.0],[43632.0,19056.0]]},{"key":"bhairab_zakiganj","traffic":"barge","stops":["bhairab","zakiganj"],"lengthGameM":22900,"approxRealKm":229,"points":[[34608.0,28432.0],[34672.0,28432.0],[35216.0,27888.0],[35216.0,27344.0],[35408.0,27152.0],[35408.0,23984.0],[38416.0,20976.0],[39472.0,20976.0],[39632.0,21136.0],[39824.0,21136.0],[39888.0,21200.0],[39984.0,21200.0],[40112.0,21104.0],[40208.0,21104.0],[40336.0,21200.0],[40560.0,21200.0],[40720.0,21392.0],[41008.0,21392.0],[41392.0,21776.0],[41584.0,21776.0],[41712.0,21904.0],[41712.0,21968.0],[41776.0,22032.0],[41776.0,22064.0],[41936.0,22224.0],[41968.0,22224.0],[42000.0,22256.0],[42064.0,22256.0],[42096.0,22288.0],[42192.0,22288.0],[42224.0,22256.0],[42352.0,22256.0],[42672.0,21936.0],[42704.0,21936.0],[42736.0,21904.0],[42736.0,21808.0],[42800.0,21744.0],[43024.0,21776.0],[43056.0,21744.0],[43088.0,21744.0],[43248.0,21584.0],[43792.0,21584.0],[43888.0,21680.0],[43952.0,21680.0],[43984.0,21648.0],[43984.0,21552.0],[44048.0,21488.0],[44048.0,21424.0],[44112.0,21360.0],[44112.0,21264.0],[44176.0,21200.0],[44208.0,21200.0],[44368.0,21104.0],[45232.0,21104.0],[45360.0,20976.0],[45360.0,20752.0],[45456.0,20656.0],[45456.0,20496.0],[45488.0,20464.0],[45488.0,20368.0],[45456.0,20336.0],[45456.0,20208.0],[45680.0,20016.0],[45680.0,19728.0],[45712.0,19696.0],[45712.0,19664.0],[45808.0,19568.0],[45808.0,19536.0],[45904.0,19440.0],[45904.0,19376.0],[46000.0,19280.0],[46192.0,19280.0],[46224.0,19312.0],[46288.0,19312.0],[46384.0,19408.0],[46512.0,19408.0],[46608.0,19312.0],[46768.0,19312.0],[46800.0,19280.0],[46800.0,19216.0],[46896.0,19120.0],[46928.0,19120.0],[46992.0,19056.0],[47120.0,19056.0],[47280.0,18896.0],[47344.0,18896.0],[47440.0,18832.0],[47824.0,18832.0],[47952.0,18736.0],[48016.0,18736.0],[48208.0,18960.0],[48272.0,18960.0],[48400.0,19088.0],[48560.0,19088.0],[48688.0,19184.0],[48752.0,19184.0]]},{"key":"narayanganj_bhairab","traffic":"bulkhead","stops":["narayanganj","bhairab"],"lengthGameM":8798,"approxRealKm":88,"points":[[29712.0,33200.0],[29712.0,33520.0],[29840.0,33648.0],[30288.0,33648.0],[30544.0,33392.0],[30576.0,33392.0],[30640.0,33328.0],[30672.0,33328.0],[31056.0,32944.0],[31056.0,32784.0],[31088.0,32752.0],[31088.0,32720.0],[31536.0,32272.0],[31536.0,32240.0],[31600.0,32176.0],[31600.0,32144.0],[31952.0,31792.0],[31952.0,31632.0],[31984.0,31600.0],[31984.0,31536.0],[32048.0,31440.0],[32048.0,30576.0],[32208.0,30416.0],[32944.0,30416.0],[33040.0,30320.0],[33680.0,30320.0],[34000.0,30000.0],[34032.0,29904.0],[34256.0,29680.0],[34256.0,29232.0],[34352.0,29136.0],[34352.0,29040.0],[34384.0,29008.0],[34384.0,28912.0],[34416.0,28880.0],[34416.0,28816.0],[34480.0,28752.0],[34480.0,28720.0],[34608.0,28496.0],[34608.0,28432.0]]},{"key":"daudkandi_sonamura","traffic":"country","stops":["daudkandi","sonamura"],"lengthGameM":8063,"approxRealKm":81,"points":[[31824.0,34064.0],[31824.0,33936.0],[31888.0,33872.0],[32048.0,33872.0],[32080.0,33904.0],[32304.0,33904.0],[32432.0,34000.0],[32496.0,34000.0],[32528.0,33968.0],[32656.0,33968.0],[32720.0,33904.0],[32784.0,33904.0],[32816.0,33872.0],[32976.0,33872.0],[33040.0,33808.0],[33040.0,33616.0],[33104.0,33552.0],[33104.0,33520.0],[33168.0,33456.0],[33168.0,33424.0],[33328.0,33264.0],[33328.0,33008.0],[33424.0,32912.0],[33456.0,32912.0],[33488.0,32880.0],[33808.0,32880.0],[33872.0,32944.0],[33968.0,32944.0],[34000.0,32976.0],[34096.0,32976.0],[34128.0,33008.0],[34384.0,33008.0],[34416.0,32976.0],[34480.0,32976.0],[34608.0,33104.0],[34608.0,33168.0],[34800.0,33360.0],[34928.0,33360.0],[35024.0,33488.0],[35088.0,33488.0],[35248.0,33616.0],[35312.0,33616.0],[35376.0,33712.0],[35376.0,33808.0],[35408.0,33840.0],[35568.0,33840.0],[35664.0,33936.0],[35664.0,34000.0],[35728.0,34064.0],[35728.0,34096.0],[35920.0,34256.0],[35920.0,34288.0],[35984.0,34352.0],[35984.0,34384.0],[35952.0,34416.0],[35952.0,34544.0],[35984.0,34576.0],[36016.0,34576.0],[36112.0,34672.0],[36144.0,34672.0],[36208.0,34608.0],[36240.0,34640.0],[36528.0,34640.0],[36624.0,34704.0],[36688.0,34704.0],[36784.0,34800.0],[37264.0,34800.0],[37360.0,34896.0],[37456.0,34768.0],[37520.0,34768.0],[37552.0,34736.0]]},{"key":"barishal_bhola","traffic":"launch","stops":["barishal","bhola"],"lengthGameM":5327,"approxRealKm":53,"points":[[28368.0,43376.0],[28528.0,43216.0],[28528.0,43184.0],[28976.0,42736.0],[29168.0,42736.0],[29648.0,43216.0],[29648.0,43248.0],[29744.0,43344.0],[29744.0,43408.0],[29776.0,43440.0],[29776.0,43568.0],[29808.0,43600.0],[29840.0,43760.0],[29904.0,43856.0],[29904.0,44112.0],[30640.0,44816.0],[30800.0,44816.0],[30864.0,44752.0],[30864.0,44624.0],[30768.0,44464.0],[30768.0,44368.0],[30800.0,44336.0],[30800.0,44240.0],[30832.0,44208.0],[30832.0,44048.0],[30800.0,44016.0],[30800.0,43920.0],[30704.0,43792.0],[30704.0,43632.0],[30736.0,43600.0]]},{"key":"barishal_patuakhali","traffic":"launch","stops":["barishal","patuakhali"],"lengthGameM":5062,"approxRealKm":51,"points":[[28368.0,43376.0],[28368.0,43472.0],[28336.0,43504.0],[28304.0,43600.0],[28176.0,43728.0],[28176.0,43760.0],[28112.0,43856.0],[28112.0,44016.0],[28144.0,44048.0],[28144.0,44080.0],[28080.0,44144.0],[28080.0,44400.0],[28208.0,44528.0],[28208.0,44752.0],[28016.0,44944.0],[28016.0,45040.0],[28112.0,45136.0],[28112.0,45264.0],[28208.0,45360.0],[28208.0,45456.0],[28176.0,45488.0],[28176.0,45776.0],[27984.0,45968.0],[27792.0,45968.0],[27632.0,46128.0],[27632.0,46256.0],[27312.0,46576.0],[27312.0,46896.0],[27376.0,46960.0],[27504.0,46960.0],[27600.0,47056.0],[27824.0,47056.0],[27920.0,47120.0]]},{"key":"patuakhali_kuakata","traffic":"trawler","stops":["patuakhali","kuakata"],"lengthGameM":9037,"approxRealKm":90,"points":[[27920.0,47120.0],[27824.0,47056.0],[27600.0,47056.0],[27536.0,46992.0],[27440.0,46992.0],[27056.0,47376.0],[26832.0,47376.0],[26640.0,47568.0],[26640.0,47984.0],[26704.0,48080.0],[26704.0,48528.0],[26736.0,48560.0],[26736.0,48624.0],[26768.0,48656.0],[26768.0,48688.0],[26832.0,48752.0],[26832.0,49232.0],[26768.0,49328.0],[26768.0,49424.0],[26736.0,49456.0],[26736.0,49584.0],[26480.0,49840.0],[26224.0,49840.0],[25360.0,50704.0],[25360.0,50736.0],[25232.0,50960.0],[25232.0,51088.0],[25200.0,51120.0],[25200.0,51280.0],[24688.0,51792.0],[24688.0,52464.0],[25488.0,53264.0],[25808.0,53264.0]]},{"key":"khulna_hiron","traffic":"tourist","stops":["khulna","mongla","hiron"],"lengthGameM":13100,"approxRealKm":131,"points":[[20080.0,42064.0],[20176.0,42064.0],[20272.0,42160.0],[20272.0,42576.0],[20144.0,42704.0],[20112.0,42704.0],[20080.0,42736.0],[20016.0,42736.0],[19984.0,42768.0],[19824.0,42832.0],[19664.0,42992.0],[19664.0,43120.0],[19696.0,43152.0],[19696.0,43184.0],[19728.0,43216.0],[19728.0,43280.0],[19760.0,43312.0],[19760.0,43824.0],[19728.0,43856.0],[19728.0,43920.0],[19696.0,43952.0],[19696.0,44400.0],[19728.0,44432.0],[19728.0,44464.0],[20176.0,44912.0],[20176.0,45200.0],[20208.0,45232.0],[20208.0,45328.0],[20240.0,45360.0],[20272.0,45584.0],[20368.0,45712.0],[20336.0,45744.0],[20336.0,46160.0],[20368.0,46192.0],[20432.0,46352.0],[20560.0,46512.0],[20560.0,46576.0],[20656.0,46736.0],[20656.0,46992.0],[20688.0,47024.0],[20688.0,47536.0],[20592.0,47664.0],[20560.0,47760.0],[20368.0,47952.0],[20368.0,47984.0],[20304.0,48048.0],[20304.0,48432.0],[20272.0,48464.0],[20272.0,48528.0],[19984.0,48816.0],[19984.0,49136.0],[20080.0,49232.0],[20080.0,49264.0],[20144.0,49328.0],[20144.0,49360.0],[20208.0,49424.0],[20208.0,49456.0],[20304.0,49584.0],[20304.0,50128.0],[20240.0,50192.0],[20176.0,50352.0],[20080.0,50480.0],[20080.0,50576.0],[20048.0,50608.0],[20048.0,50704.0],[19984.0,50800.0],[19984.0,50896.0],[19952.0,50928.0],[19952.0,51024.0],[19920.0,51056.0],[19920.0,51120.0],[19888.0,51152.0],[19856.0,51248.0],[19728.0,51376.0],[19728.0,51408.0],[19696.0,51440.0],[19696.0,51600.0],[19664.0,51632.0],[19664.0,52240.0],[19632.0,52272.0],[19632.0,52336.0],[19600.0,52368.0],[19600.0,52464.0],[19568.0,52496.0],[19568.0,52528.0],[19472.0,52624.0],[19440.0,52784.0],[19088.0,53136.0],[19088.0,53232.0]]},{"key":"barishal_jhalokathi_bhimruli","traffic":"country","stops":["barishal","jhalokathi","bhimruli"],"lengthGameM":4058,"approxRealKm":41,"points":[[28368.0,43376.0],[28368.0,43472.0],[28336.0,43504.0],[28304.0,43600.0],[28048.0,43888.0],[27984.0,43888.0],[27888.0,43792.0],[27568.0,43792.0],[27376.0,44016.0],[27184.0,44016.0],[27088.0,44080.0],[26864.0,44080.0],[26832.0,44048.0],[26576.0,44048.0],[26544.0,44080.0],[26416.0,44080.0],[26256.0,43920.0],[26160.0,43920.0],[26064.0,43824.0],[26000.0,43824.0],[25904.0,43728.0],[26032.0,43632.0],[26096.0,43632.0],[26128.0,43600.0],[26256.0,43600.0],[26288.0,43568.0],[26288.0,43536.0],[26224.0,43472.0],[26224.0,43376.0],[26192.0,43344.0],[26192.0,43184.0],[26224.0,43152.0]]},{"key":"chattogram_kaptai","traffic":"country","stops":["chattogram","kaptai"],"lengthGameM":5582,"approxRealKm":56,"points":[[43248.0,47568.0],[43376.0,47568.0],[43408.0,47536.0],[43440.0,47536.0],[43696.0,47280.0],[43696.0,47216.0],[43728.0,47184.0],[43728.0,47088.0],[43760.0,47056.0],[43760.0,46960.0],[43792.0,46928.0],[43792.0,46800.0],[44112.0,46480.0],[44176.0,46480.0],[44208.0,46448.0],[44528.0,46448.0],[44592.0,46512.0],[44656.0,46512.0],[44688.0,46544.0],[45008.0,46544.0],[45200.0,46352.0],[45200.0,46320.0],[45232.0,46288.0],[45232.0,46160.0],[45296.0,46096.0],[45456.0,46096.0],[45488.0,46128.0],[45616.0,46128.0],[45648.0,46160.0],[45936.0,46160.0],[46032.0,46096.0],[46096.0,46096.0],[46128.0,46064.0],[46288.0,46000.0],[46416.0,45872.0],[46416.0,45744.0],[46384.0,45712.0],[46384.0,45616.0],[46480.0,45520.0],[46544.0,45520.0],[46576.0,45552.0],[46608.0,45552.0],[46640.0,45584.0],[46704.0,45584.0],[46800.0,45648.0],[46928.0,45648.0],[46992.0,45584.0],[47120.0,45584.0],[47216.0,45680.0]]},{"key":"chattogram_coxsbazar","traffic":"lighter","stops":["chattogram","kutubdia","maheshkhali","coxsbazar"],"lengthGameM":11421,"approxRealKm":114,"points":[[43248.0,47568.0],[43152.0,47600.0],[42928.0,47824.0],[42928.0,48016.0],[43024.0,48112.0],[43120.0,48112.0],[43248.0,48240.0],[43248.0,48400.0],[43024.0,48624.0],[43024.0,48656.0],[42992.0,48688.0],[42992.0,52720.0],[43408.0,53136.0],[43376.0,53136.0],[43280.0,53232.0],[43280.0,53456.0],[43504.0,53680.0],[43856.0,53680.0],[43952.0,53776.0],[44272.0,53776.0],[44368.0,53872.0],[44368.0,53968.0],[44400.0,54000.0],[44400.0,54256.0],[44432.0,54288.0],[44432.0,54416.0],[44464.0,54448.0],[44496.0,54608.0],[44528.0,54640.0],[44528.0,54672.0],[44624.0,54768.0],[44656.0,54864.0],[44880.0,55088.0],[44880.0,55152.0],[44912.0,55184.0],[44912.0,55664.0],[44880.0,55696.0],[44880.0,55760.0],[44848.0,55792.0],[44848.0,56432.0],[44752.0,56528.0],[44752.0,56752.0],[44656.0,56848.0],[44656.0,57104.0]]},{"key":"coxsbazar_saintmartin","traffic":"tourist","stops":["coxsbazar","saintmartin"],"lengthGameM":11491,"approxRealKm":115,"points":[[44656.0,57104.0],[44624.0,57072.0],[44464.0,57072.0],[44368.0,57168.0],[44368.0,61168.0],[46992.0,63792.0],[46992.0,64432.0],[48432.0,65872.0],[48432.0,66544.0],[48368.0,66608.0]]},{"key":"teknaf_saintmartin","traffic":"trawler","stops":["teknaf","shahporir","saintmartin"],"lengthGameM":3066,"approxRealKm":31,"points":[[48080.0,63760.0],[48112.0,63760.0],[48304.0,63952.0],[48304.0,63984.0],[48368.0,64080.0],[48368.0,64208.0],[48464.0,64336.0],[48464.0,64848.0],[48432.0,64880.0],[48432.0,66544.0],[48368.0,66608.0]]},{"key":"bhola_monpura","traffic":"launch","stops":["bhola","monpura"],"lengthGameM":13208,"approxRealKm":132,"points":[[30736.0,43600.0],[30704.0,43632.0],[30704.0,43792.0],[30768.0,43856.0],[30768.0,43888.0],[30800.0,43920.0],[30800.0,44016.0],[30832.0,44048.0],[30832.0,44208.0],[30800.0,44240.0],[30768.0,44464.0],[30864.0,44624.0],[30864.0,44848.0],[31184.0,45168.0],[31184.0,48240.0],[31120.0,48336.0],[31120.0,48496.0],[31088.0,48528.0],[31088.0,48688.0],[31056.0,48720.0],[31056.0,48816.0],[31024.0,48848.0],[31024.0,48880.0],[30832.0,49072.0],[30832.0,49104.0],[30800.0,49136.0],[30800.0,49264.0],[30768.0,49296.0],[30768.0,50032.0],[30736.0,50064.0],[30704.0,50288.0],[30672.0,50320.0],[30672.0,50384.0],[30640.0,50416.0],[30640.0,50832.0],[30672.0,50864.0],[30704.0,50960.0],[30992.0,51248.0],[31824.0,51248.0],[31856.0,51216.0],[32592.0,51216.0],[32912.0,50896.0],[33424.0,50896.0],[34544.0,49776.0],[34544.0,49104.0],[34480.0,49040.0]]},{"key":"monpura_hatiya","traffic":"seatruck","stops":["monpura","nijhum","hatiya"],"lengthGameM":7199,"approxRealKm":72,"points":[[34480.0,49040.0],[34544.0,49104.0],[34544.0,49840.0],[34416.0,49968.0],[34416.0,50672.0],[34480.0,50736.0],[34480.0,50864.0],[34576.0,50960.0],[34896.0,50960.0],[35536.0,50288.0],[35632.0,50288.0],[35664.0,50256.0],[35696.0,50256.0],[36816.0,49136.0],[36816.0,47760.0],[36336.0,47280.0],[36272.0,47280.0]]},{"key":"hatiya_sandwip","traffic":"seatruck","stops":["hatiya","sandwip"],"lengthGameM":3514,"approxRealKm":35,"points":[[36272.0,47280.0],[36464.0,47280.0],[36624.0,47152.0],[36656.0,47152.0],[36688.0,47120.0],[36752.0,47120.0],[36784.0,47088.0],[37584.0,47088.0],[38768.0,45904.0],[39216.0,45904.0]]},{"key":"paturia_daulatdia","traffic":"ferry","stops":["paturia","daulatdia"],"lengthGameM":272,"approxRealKm":3,"points":[[22576.0,31280.0],[22384.0,31472.0]]},{"key":"saintmartin_sittwe","traffic":"trawler","stops":["saintmartin","sittwe"],"lengthGameM":8632,"approxRealKm":86,"points":[[48368.0,66608.0],[48816.0,67056.0],[48816.0,67376.0],[49552.0,68112.0],[49552.0,68144.0],[53584.0,72176.0],[54160.0,72176.0],[54224.0,72112.0],[54224.0,71920.0],[54192.0,71888.0]]},{"key":"mongla_dublar","traffic":"trawler","stops":["mongla","dublar"],"lengthGameM":9198,"approxRealKm":92,"points":[[20368.0,45712.0],[20336.0,45744.0],[20336.0,46160.0],[20368.0,46192.0],[20432.0,46352.0],[20560.0,46512.0],[20560.0,46576.0],[20656.0,46736.0],[20656.0,46992.0],[20688.0,47024.0],[20688.0,47536.0],[20592.0,47664.0],[20560.0,47760.0],[20368.0,47952.0],[20368.0,47984.0],[20304.0,48048.0],[20304.0,48432.0],[20272.0,48464.0],[20272.0,48528.0],[19984.0,48816.0],[19984.0,49136.0],[20080.0,49232.0],[20080.0,49264.0],[20144.0,49328.0],[20144.0,49360.0],[20208.0,49424.0],[20208.0,49456.0],[20304.0,49584.0],[20304.0,50128.0],[20240.0,50192.0],[20176.0,50352.0],[20080.0,50480.0],[20080.0,50576.0],[20048.0,50608.0],[20048.0,50704.0],[19984.0,50800.0],[19984.0,50896.0],[19952.0,50928.0],[19952.0,51024.0],[19920.0,51056.0],[19920.0,51120.0],[19888.0,51152.0],[19856.0,51248.0],[19728.0,51376.0],[19728.0,52592.0],[20464.0,53328.0],[20464.0,53584.0],[20368.0,53680.0],[20304.0,53680.0]]}]`),nn=[{key:`padma_bridge`,en:`Padma Bridge`,bn:`পদ্মা সেতু`,style:`truss`,a:[27306.7,34789.3],b:[27063,35424.1],lengthM:680,mainSpanM:32,clearanceM:17},{key:`jamuna_bridge`,en:`Jamuna Bridge`,bn:`যমুনা সেতু`,style:`girder`,a:[22603.6,24407.7],b:[21892.4,24520.3],lengthM:720,mainSpanM:32,clearanceM:17},{key:`hardinge_bridge`,en:`Hardinge Bridge`,bn:`হার্ডিঞ্জ ব্রিজ`,style:`truss_red`,a:[14782.2,28098.2],b:[14424.6,28214.4],lengthM:376,mainSpanM:32,clearanceM:17},{key:`bhairab_bridge`,en:`Syed Nazrul Islam Bridge`,bn:`সৈয়দ নজরুল ইসলাম সেতু`,style:`girder`,a:[34616.9,28281.8],b:[34791.1,28550.2],lengthM:320,mainSpanM:32,clearanceM:17},{key:`rupsha_bridge`,en:`Khan Jahan Ali Bridge`,bn:`খান জাহান আলী সেতু`,style:`girder`,a:[20160,42504],b:[20384,42504],lengthM:224,mainSpanM:32,clearanceM:17},{key:`shah_amanat_bridge`,en:`Shah Amanat Bridge`,bn:`শাহ আমানত সেতু`,style:`cable`,a:[43420.4,47393.6],b:[43523.6,47662.4],lengthM:288,mainSpanM:32,clearanceM:17},{key:`postogola_bridge`,en:`Postogola Bridge`,bn:`পোস্তগোলা সেতু`,style:`girder`,a:[28964.4,32336.8],b:[28803.4,32441.4],lengthM:192,mainSpanM:32,clearanceM:17},{key:`meghna_bridge`,en:`Meghna Bridge`,bn:`মেঘনা সেতু`,style:`girder`,a:[30692.6,33054.8],b:[30871.6,33456.8],lengthM:440,mainSpanM:32,clearanceM:17},{key:`payra_bridge`,en:`Payra Bridge`,bn:`পায়রা সেতু`,style:`cable`,a:[27970.1,45848.5],b:[28061.9,46087.5],lengthM:256,mainSpanM:32,clearanceM:17},{key:`dapdapia_bridge`,en:`Dapdapia Bridge`,bn:`দপদপিয়া সেতু`,style:`girder`,a:[28021.4,43752.2],b:[27860.8,43930.6],lengthM:240,mainSpanM:32,clearanceM:17},{key:`keane_bridge`,en:`Keane Bridge`,bn:`কীন ব্রিজ`,style:`arch_red`,a:[43624,18984],b:[43624,19096],lengthM:112,mainSpanM:32,clearanceM:10},{key:`howrah_bridge`,en:`Howrah Bridge`,bn:`হাওড়া সেতু`,style:`cantilever`,a:[7520,44640],b:[7728,44640],lengthM:208,mainSpanM:32,clearanceM:17},{key:`vidyasagar_setu`,en:`Vidyasagar Setu`,bn:`বিদ্যাসাগর সেতু`,style:`cable`,a:[7329.1,44896],b:[7543.9,45020],lengthM:248,mainSpanM:32,clearanceM:17},{key:`saraighat_bridge`,en:`Saraighat Bridge`,bn:`শরাইঘাট সেতু`,style:`truss`,a:[41624,4536],b:[41624,4888],lengthM:352,mainSpanM:32,clearanceM:17},{key:`naranarayan_setu`,en:`Naranarayan Setu`,bn:`নরনারায়ণ সেতু`,style:`truss`,a:[30256,4160],b:[30256,4528],lengthM:368,mainSpanM:32,clearanceM:17},{key:`farakka_barrage`,en:`Farakka Barrage`,bn:`ফারাক্কা বাঁধ`,style:`barrage`,a:[3557.2,19839.2],b:[3240.1,20095.9],lengthM:408,mainSpanM:32,clearanceM:17}],rn=Object.fromEntries(en.map(e=>[e.name,{w:e.size.width_x*(v[e.name]||1)*y.hullScale/2,l:e.size.length_z*(v[e.name]||1)*y.hullScale/2}]));function an(e,t){let n=rn[e.key],r=rn[t.key],i=e.x-t.x,a=e.z-t.z,o=Math.abs(Math.cos(e.yaw-t.yaw)),s=Math.abs(Math.sin(e.yaw-t.yaw));return Math.max(Math.abs(i*Math.sin(e.yaw)+a*Math.cos(e.yaw))-n.l-o*r.l-s*r.w,Math.abs(i*Math.cos(e.yaw)-a*Math.sin(e.yaw))-n.w-o*r.w-s*r.l,Math.abs(i*Math.sin(t.yaw)+a*Math.cos(t.yaw))-r.l-o*n.l-s*n.w,Math.abs(i*Math.cos(t.yaw)-a*Math.sin(t.yaw))-r.w-o*n.w-s*n.l)}var on=tn.map(e=>{let t=0;return{segments:e.points.slice(1).map(([n,r],i)=>{let[a,o]=e.points[i],s=Math.hypot(n-a,r-o),c=t;return t+=s,{x:a,z:o,dx:(n-a)/s,dz:(r-o)/s,d:s,start:c}}).filter(e=>e.d>0),length:t,type:e.traffic}}),sn=nn.flatMap(e=>{let[t,n]=e.a,r=e.b[0]-t,i=e.b[1]-n,a=Math.max(2,Math.round(e.lengthM/32));return Array.from({length:a+1},(o,s)=>({x:t+r*s/a,z:n+i*s/a,key:`bridge_pier`,yaw:Math.atan2(r,i),span:s===a?``:e.style.includes(`truss`)?`bridge_span_truss`:`bridge_span_girder`,len:e.lengthM/a}))});function cn(e){return{...e,age:0,speed:0,route:-1,along:0,side:1,lane:0,min:1/0,passed:!1,hit:!1,span:``,len:0}}function ln(e,t){let n=on[e.route].segments.find(t=>t.start+t.d>=e.along);if(!n)return!1;let r=n.x+n.dx*(e.along-n.start),i=n.z+n.dz*(e.along-n.start),a=e.lane*e.side;return e.x=r-n.dz*a,e.z=i+n.dx*a,e.yaw=Math.atan2(n.dx*e.side,n.dz*e.side),t.shore(e.x,e.z)<rn[e.key].w+1&&(e.x=r,e.z=i),t.shore(e.x,e.z)>0}var un={launch:`passenger_launch`,steamer:`paddle_steamer`,ferry:`k_type_ferry`,trawler:`sea_trawler`,barge:`bulkhead`,bulkhead:`bulkhead`,lighter:`bulkhead`,seatruck:`sea_trawler`},dn=[`hyacinth_mat`,`hyacinth_mat`,`buoy_green`,`drift_log`,`net_floats`,`bamboo_stakes`,`buoy_red`,`katha_brush_pile`,`bamboo_timber_raft`],fn=class{items=new Map;refresh=0;immune=y.reactS;clear=!0;fouled=0;warning=null;slow=!1;message=``;until=0;notify(e,t){this.message=e,this.until=t+y.tagS}spawn(e,t,n){let r=e.x,i=e.z;for(let[t,n]of this.items)E(n,e)>y.dropM&&this.items.delete(t);for(let[t,n]of sn.entries())E(n,e)<y.spawnM&&!this.items.has(`p`+t)&&this.items.set(`p`+t,{...cn(n),span:n.span,len:n.len});let a=y.stemsM;for(let o=Math.floor((r-y.spawnM)/a);o<=(r+y.spawnM)/a;o++)for(let s=Math.floor((i-y.spawnM)/a);s<=(i+y.spawnM)/a;s++){let c=o+`_`+s;if(this.items.has(c))continue;let l=(o+O(o,s))*a,u=(s+O(o,s,4))*a,d=t.shore(l,u);if(d<4||Math.hypot(l-r,u-i)>y.spawnM)continue;let f=O(o,s,8),p=n.job?.mods,m=dn[Math.floor(O(o,s,7)*dn.length)];f<.32&&p?.includes(`net_season`)&&(m=`net_floats`),f<.5&&p?.includes(`hyacinth`)&&(m=`hyacinth_mat`),t.reg(`waterType`,l,u)===9&&d<25&&(m=`coral_rocks`),t.reg(`exposure`,l,u)>100&&f>.22||Math.hypot(l-r,u-i)<18||Math.abs((l-r)*Math.cos(e.yaw)-(u-i)*Math.sin(e.yaw))<6&&Math.hypot(l-r,u-i)<60||this.items.set(c,cn({key:m,x:l,z:u,yaw:f*6.28}))}for(let a=0;a<on.length;a++){let o=on[a],s=y.spawnM,c=0;for(let e of o.segments){let t=D((r-e.x)*e.dx+(i-e.z)*e.dz,0,e.d),n=Math.hypot(e.x+e.dx*t-r,e.z+e.dz*t-i);n<s&&(s=n,c=e.start+t)}if(s>=y.spawnM)continue;let l=y.trafficIntervalM*(n.job?.mods.includes(`heavy_traffic`)?.65:1);for(let s of[-1,1]){let u=s>0?y.launchMps:y.smallMps,d=n.clockS*s*u+O(a,s)*l;for(let n=Math.ceil((c-y.spawnM-d)/l);n<=(c+y.spawnM-d)/l;n++){let c=`v`+a+`_`+s+`_`+n;if(this.items.has(c))continue;let f=n*l+d;if(f<0||f>o.length)continue;let p=s>0&&O(a,n)>.45?un[o.type]||`sampan`:O(n,a,2)>.52?`engine_nouka`:`dingi`,m=cn({x:r,z:i,key:p,yaw:0});Object.assign(m,{speed:u,route:a,along:f,side:s,lane:10+O(n,a,4)*28}),ln(m,t)&&E(m,e)>rn[p].l+16&&E(m,e)<y.spawnM&&this.items.set(c,m)}}}}tick(t,n,r,i){(this.refresh-=.016666666666666666)<=0&&(this.spawn(t,n,r),this.refresh=1),this.immune-=m,this.slow=!1,this.warning=null,this.clear=!0,i&&this.fouled>0&&(this.fouled=Math.max(0,this.fouled-m));let a=Math.sin(t.yaw),o=Math.cos(t.yaw),s=y.warningS;for(let[i,c]of this.items){if(c.age+=m,c.route>=0&&(c.along+=c.speed*m*c.side,!ln(c,n))){this.items.delete(i);continue}let l=c.x-t.x,u=c.z-t.z,d=Math.hypot(l,u),f=l*a+u*o,p=l*o-u*a,h=c.route>=0||c.key===`bridge_pier`;if(d<g.clearM&&f>0&&(h||Math.abs(p)<9)&&(this.clear=!1),d>160)continue;let _=(f-rn[c.key].l)/Math.max(1,t.speed+c.speed);if(f>0&&_<s&&Math.abs(p)<rn[c.key].l+9&&t.speed>3&&c.key!==`hyacinth_mat`&&(this.warning=c,s=_),d>rn[c.key].l+rn[c.key].w+rn[t.key].l+8)continue;let v=an(t,c);if(v>0){h&&v<y.closeM&&Math.abs(t.speed)>y.minPassMps&&(c.min=Math.min(c.min,v)),!c.hit&&!c.passed&&v>c.min+.5&&(c.passed=!0,this.notify(`+`+tt.nearMiss(r,1-c.min/y.closeM)+` Close pass`,r.clockS));continue}if(c.key===`hyacinth_mat`){this.slow=!0;continue}if(c.age<y.reactS||this.immune>0||c.hit)continue;if(c.hit=!0,c.key===`net_floats`){this.fouled=y.cutS;continue}let b=Math.abs(t.speed)>e[t.key].top*.6&&Math.abs(f)>Math.abs(p)*.58,x=(b?y.crashLoss:y.scrapeLoss)*(t.key===`bulkhead`?.45:1);r.needs.hull=Math.max(0,r.needs.hull-x),r.streak=1,t.speed*=b?-.18:.75,this.immune=y.invulnerableS,this.notify((b?`Crash`:`Scrape`)+` −`+Math.round(x*100)+` hull`,r.clockS)}}};function pn(e,t,n,r){return{kind:e,x:t,z:n,yaw:0,pins:0,hull:d.gangBoatHull,pin:0,suppression:0,cool:r,aim:0,dir:0,burst:0,gone:!1}}var mn=()=>({x:0,z:0,dx:0,dz:0,left:0,friendly:!1,splash:0,near:1/0,source:null});function hn(e,t,n,r,i,a){let o=e.x-t,s=e.z-n,c=D(o*r+s*i,0,a);return Math.hypot(o-r*c,s-i*c)}var gn={manual:!1,yaw:0,mouse:!1,touch:!1};function _n(e){return e%2==0?-.68:.68}function vn(e){return 2.6-Math.floor(e/2)*1.1}var yn=class{bullets=Array.from({length:x.poolSize},mn);enemies=[];border=``;home=0;seen=0;cross=0;beam=0;back=0;prevDistance=1/0;retreat=0;extra=!1;notice=``;quiet=10;cool=0;burst=0;ducks=0;gun=0;camp;get unsafe(){return!!this.border||this.quiet<x.quietS}reset(){this.enemies.length=0,this.camp=void 0,this.border=``,this.seen=this.cross=this.beam=this.home=this.back=0,this.quiet=10,this.notice=``,this.extra=!1,this.prevDistance=1/0,this.retreat=0,this.burst=0;for(let e of this.bullets)e.left=e.splash=0}stopPatrol(){this.border=``,this.seen=this.cross=this.beam=this.retreat=0,this.extra=!1,this.enemies=this.enemies.filter(e=>e.kind!==`patrol`);for(let e of this.bullets)e.source?.kind===`patrol`&&(e.left=0);this.back=x.graceS}patrol(e,t,n,r){let i=t.reg(`country`,e.x,e.z),a=t.reg(`borderDist`,e.x,e.z)*8;if(!i||r||a>=x.freeM){this.border&&this.stopPatrol(),this.home=i,this.prevDistance=a;return}this.home||=i;let o=this.home!==i,s=o?-a:a;if(this.back-=m,this.border){s>this.prevDistance&&(this.retreat+=s-this.prevDistance),s<this.prevDistance&&(this.retreat=0);let n=e.x+Math.sin(e.yaw)*48,r=e.z+Math.cos(e.yaw)*48,i=t.reg(`borderDist`,n,r)*8*(t.reg(`country`,n,r)===this.home?1:-1);if(!o&&this.cross>0||this.retreat>=8||i>s+8||!o&&a>x.seenM){this.stopPatrol(),this.prevDistance=s;return}}if(this.prevDistance=s,!this.border&&(this.back>0||!o&&(a>x.seenM||!n.lamp&&Math.abs(e.speed)<x.fastMps&&!n.job?.mods.includes(`patrol_alert`))))return;if(this.seen+=m,o&&(this.cross+=m),this.border=this.cross>=x.aimAfterS?`Aimed fire`:o||this.seen>=x.warningS?`Warning shots`:this.seen>=x.hailS?`Hailed`:`Seen`,!this.enemies.some(e=>e.kind===`patrol`)){let t=e.yaw+.68;this.enemies.push(pn(`patrol`,e.x+Math.sin(t)*46,e.z+Math.cos(t)*46,1))}let c=this.enemies.find(e=>e.kind===`patrol`);this.extra&&c.pin<=0&&this.enemies.filter(e=>e.kind===`patrol`).length<2&&this.enemies.push(pn(`patrol`,e.x-25,e.z-25,2)),c.pin>0||(n.gunfire===`searchlight`&&(this.border=this.seen>=x.hailS?`Searchlight`:`Seen`,this.seen>=x.hailS&&E(c,e)<50?(this.beam+=m,this.beam>=x.beamS&&(n.streak=1,this.beam=0)):this.beam=0),this.notice=`Border patrol · `+this.border+` · Turn back`)}camps(e,t){let n=st(e);if(!n||e.job?.type!==`hostage_rescue`){this.camp&&(this.camp=void 0,this.enemies=this.enemies.filter(e=>e.kind===`patrol`));return}let r=n.kind===`reach`?e.job.stages[e.stage+1]:n.kind===`hold`?n:void 0;if(r&&E(t,r)<x.campM&&r!==this.camp){this.enemies=this.enemies.filter(e=>e.kind===`patrol`),this.camp=r;for(let e=0;e<(r.p.shooters||1);e++)this.enemies.push(pn(`lookout`,r.x-10+e*6,r.z-9,1+e*.6));e.job.mods.includes(`gang_boats`)&&this.enemies.push(pn(`gang`,r.x+34,r.z+22,2))}if(n.kind===`escape`&&(this.camp||=n,!this.enemies.some(e=>e.kind===`gang`)))for(let e=0;e<Number(n.p.chase||0);e++)this.enemies.push(pn(`gang`,n.x+35-e*15,n.z+25,1+e));n.kind===`hold`&&!n.p.n&&(this.notice=`Empty camp · Hold to search`)}launch(e,t,n,r){let i=this.bullets.find(e=>e.left<=0&&e.splash<=0);i&&(i.friendly=!r,i.source=r,i.x=e,i.z=t,i.dx=Math.sin(n),i.dz=Math.cos(n),i.near=1/0,i.left=r?x.enemyRangeM:d.rangeM)}player(e,t,n,r,i){this.cool-=m,this.ducks-=m;let a=t.aboard.soldiers;if(!a||!t.aboard.rounds||this.ducks>0&&a===1){this.burst=0;return}if(this.cool>0||!r.fire&&!this.burst)return;let o=this.gun%a,s=_n(o),c=vn(o),l=e.x+s*Math.cos(e.yaw)+c*Math.sin(e.yaw),u=e.z+c*Math.cos(e.yaw)-s*Math.sin(e.yaw),f=e.yaw,p=d.rangeM;if(gn.manual)f=gn.yaw;else for(let t of this.enemies){let n=E(t,e),r=Math.atan2(t.x-l,t.z-u);!t.gone&&n<p&&Math.cos(r-e.yaw)>Math.cos(d.assistDeg*Math.PI/180)&&(p=n,f=r)}let h=Math.abs(r.turn)>.6?d.spreadDeg.hardTurn:Math.abs(e.speed)>4?d.spreadDeg.fast:d.spreadDeg.steady;f+=Math.sin(this.gun*53+13)*h*Math.PI/180;let g=Math.sin(f),_=Math.cos(f),v=!!this.camp&&st(t)?.kind!==`escape`&&hn(this.camp,l,u,g,_,d.rangeM)<d.holdFireM;for(let e of n.items.values())e.route>=0&&hn(e,l,u,g,_,d.rangeM)<d.holdFireM+rn[e.key].w&&(v=!0);for(let e=3;e<=d.rangeM;e+=3)i.cell(l+g*e,u+_*e,2)===8&&i.shore(l+g*e,u+_*e)<0&&(v=!0);v?this.notice=`× Hold fire · People nearby`:tt.shoot(t)&&(this.burst||=d.burst,this.launch(l,u,f,null),this.gun++,this.burst--,this.cool=this.burst?d.shotGapS:d.reloadS/Math.max(1,a))}tick(e,t,n,r,i,a){if(this.notice=``,this.quiet+=m,t.job?.type===`sea_rescue`||n.reg(`exposure`,e.x,e.z)>100){this.enemies.length&&this.reset();return}this.patrol(e,n,t,a),this.camps(t,e),this.player(e,t,r,i,n);let o=0;for(let n of this.enemies){if(n.gone)continue;n.pin-=m;let r=E(n,e);if(n.yaw=Math.atan2(e.x-n.x,e.z-n.z),n.kind!==`lookout`){let e=(n.pin>0&&n.kind===`patrol`?-1:+(r>x.standoffM))*m*x.enemySpeedMps;n.x+=Math.sin(n.yaw)*e,n.z+=Math.cos(n.yaw)*e}if(n.pin>0||r>x.enemyRangeM-6||n.kind===`patrol`&&(t.gunfire===`searchlight`||![`Aimed fire`,`Warning shots`].includes(this.border))||++o>s.shooters)n.aim=n.burst=0;else{if(n.aim>0){if(n.aim-=m,n.aim<=0)n.burst=d.burst;else continue}n.cool-=m,n.cool>0||(n.burst?(this.launch(n.x,n.z,n.dir,n),this.quiet=0,n.cool=--n.burst?d.shotGapS:x.burstDelayS):(n.dir=n.kind===`patrol`&&this.border===`Warning shots`?Math.atan2(e.x+Math.sin(e.yaw)*14-n.x,e.z+Math.cos(e.yaw)*14-n.z):n.yaw,n.aim=Math.max(s.aimWarnS,t.job?.danger.aimWarnS??.9)))}}for(let n of this.bullets){if(n.left<=0){n.splash-=m;continue}let i=(n.friendly?d.bulletMps:s.bulletMps)*m;if(n.x+=n.dx*i,n.z+=n.dz*i,n.left-=i,n.friendly){for(let e of this.enemies)if(!(e.gone||e.pin>0||E(e,n)>d.suppress.nearM)){e.kind===`gang`?(e.hull-=d.gangBoatHit,e.hull<=0&&(e.gone=!0,r.notify(`+`+tt.stalledGangBoat(t)+` Engine stalled`,t.clockS))):(e.suppression+=d.suppress.perRound,e.suppression>=1&&(e.suppression=0,e.pin=d.suppress.holdS,e.pins++,e.burst=e.aim=0,e.kind===`patrol`?(e.pin=d.patrolBacksOffS,this.extra=!0,t.job&&!t.patrolPenalty&&(t.job.pay=Math.round(t.job.pay*(1-d.patrolPenalty)),t.patrolPenalty=!0)):e.pins>=d.lookoutGivesUpAfter&&(e.gone=!0))),n.left=0;break}}else if(n.source?.kind!==`patrol`||this.border===`Aimed fire`){let i=E(n,e)-rn[e.key].w;i<=0?(n.left=0,r.immune<=0&&(t.needs.hull-=x.hitLoss,r.immune=1,this.ducks=x.duckS)):n.near>0&&i>n.near+.3&&n.near<3?(r.notify(`+`+tt.nearMiss(t,1-n.near/3)+` Close pass`,t.clockS),n.near=-1/0):n.near!==-1/0&&(n.near=Math.min(n.near,i))}n.left<=0&&(n.splash=.3)}}},bn={turn:0,throttle:0,brake:!1,cruise:!1,fire:!1,bail:!1,use:!1};function xn(e,t,n=`engine_nouka`){return{x:e,z:t,key:n,px:e,pz:t,yaw:.71,prevYaw:.71,speed:0,slip:0,straight:0,cruising:!1,grounded:!1,depth:0,moved:0}}function Sn(t,n,r,a,o=1,s=!1,c=0,l=0){let{x:u,z:d,key:f}=t,p=_[f],h=e[f];t.px=u,t.pz=d,t.prevYaw=t.yaw;let v=n.brake?0:n.throttle||Number(n.cruise),y=g.clearM,b=Math.sin(t.yaw),x=Math.cos(t.yaw),S=a&&v>0&&Math.abs(n.turn)<.1&&r.shore(u,d)>28&&r.shore(u+y*b,d+y*x)>16&&r.shore(u+y*b/2,d+y*x/2)>15;t.straight=S?t.straight+m:0,t.cruising=S&&(n.cruise||t.straight>=g.cruiseAfterS)&&h.cruise>h.top&&!s;let C=(s?g.rowMps:(t.cruising?h.cruise:h.top)*o)*v*(v<0?g.reverseRatio:1),w=n.brake?g.brakePerS:Math.LN10/p.accel90S*(v===0?.5:1);t.speed+=(C-t.speed)*(1-Math.exp(-m*w));let T=.4+.6*D(Math.abs(t.speed)/(.3*h.top)),E=-n.turn*T*p.turnDegS*Math.PI/180*m*(n.brake?1.6:1);t.yaw+=E,t.slip=(t.slip-t.speed*E)*Math.exp(-(f===`speedboat`?g.slidePerS:g.slipPerS)*m);let O=n.brake||v<0?0:Math.min(g.maxCurrentMps,r.reg(`flowSpeed`,u,d)/80),k=(t.speed*b+t.slip*x+O*(r.reg(`flowX`,u,d)-128)/127+c)*m,A=(t.speed*x-t.slip*b+O*(r.reg(`flowZ`,u,d)-128)/127+l)*m,j=h.draughtM+i;t.grounded=r.depth(u+k,d+A)<j||r.shore(u+k,d+A)<1,t.grounded?(t.speed*=.88,t.slip*=.88,r.depth(u+k,d)>=j&&r.shore(u+k,d)>1?t.x+=k:r.depth(u,d+A)>=j&&r.shore(u,d+A)>1&&(t.z+=A)):(t.x+=k,t.z+=A),t.moved=Math.hypot(u-t.x,d-t.z),t.depth=r.depth(t.x,t.z)-h.draughtM}var z=e=>document.getElementById(e),Cn=z(`menu`),wn=z(`hud`),Tn=document.createElement(`style`);Tn.textContent=Object.keys(bt).map(e=>`.p-${e}{border:8px solid transparent;border-image:url("data:image/svg+xml,${encodeURIComponent(xt(e,34,34))}") 12 fill / 12px stretch;image-rendering:pixelated}`).join(`
`),document.head.append(Tn);var En=(e,t)=>`<span class="key"><span class="cap">${e}</span>${t}</span>`;wn.innerHTML=`<div id="sign" class="abs p-ink col g4"></div>
<div id="score" class="abs p-ink row g12"><span id="points" class="t-head"><span style="opacity:.28">00000</span>0</span><span id="streak" class="row g4 must t-title">${wt(`zap`)}×1</span></div>
<div id="helm" class="abs p-ink row g20"><div id="needs" class="col"></div><div class="col g6"><span class="row g8"><span class="t-head" id="speed"></span><span class="mut">km/h</span></span><div class="row" id="stairs" style="gap:2px;align-items:end"></div><span id="keel" class="mut"></span></div></div>
<div id="mini" class="abs p-ink"><div id="map"><svg id="arrow" width="20" height="24" viewBox="0 0 10 12" shape-rendering="crispEdges"><path d="M4 0h2v2h1v2h1v2h1v2h1v3H7v-1H3v1H0V8h1V6h1V4h1V2h1z" fill="${R.ink}"/><path d="M4 2h2v2h1v2h1v2h1v1H1V8h1V6h1V4h1z" fill="${R.mustard}"/></svg></div></div>
<button class="btn p-ink abs" id="pause" aria-label="Pause" data-act="pause">${wt(`pause`)}</button>
<div id="tag" class="abs p-ink center t-title" hidden></div>
<div id="warning" class="abs p-red row g6" hidden></div>
<button id="action" class="abs btn p-mustard" hidden></button>
<div id="keys" class="abs center row g16 p-ink">${En(`A D`,`Steer`)+En(`W S`,`Throttle`)+En(`Shift`,`Cruise`)+En(`Space`,`Hold`)}</div>
<button id="stick" class="p-ink" aria-label="Steer"><span id="knob" class="p-paper"></span></button>
<button id="throttle" class="p-mustard col t-title">Go<span class="t-body">↓ Rev</span></button>`;var er=[[`fuel`,R.mustard],[`water`,R.sky],[`food`,`#EA8552`],[`hull`,R.mint]];function tr(e){z(`needs`).innerHTML=e.map((e,t)=>`<span class="row g8 ${e<.2?`blink`:``}" style="color:${e<.2?R.red:er[t][1]}">${wt(er[t][0])}${Tt(e,er[t][1],innerWidth<900?6:10,6,10)}</span>`).join(``)}tr([1,1,1,1]);function nr(t,n,r,i){tr(Object.values(r.needs)),z(`points`).innerHTML=`<span style="opacity:.28">`+`0`.repeat(Math.max(0,6-String(r.score).length))+`</span>`+r.score,z(`streak`).innerHTML=wt(`zap`)+`×`+Number(r.streak.toFixed(2)),z(`tag`).hidden=i.until<=r.clockS,z(`tag`).textContent=i.message;let a=i.warning;if(z(`warning`).hidden=!a,a){let e=a.x-t.x<a.z-t.z;z(`warning`).style.left=e?`0`:`auto`,z(`warning`).style.right=e?`auto`:`0`,z(`warning`).innerHTML=wt(`warn`)+a.key.replaceAll(`_`,` `)}z(`action`).hidden=!i.fouled,i.fouled&&(z(`action`).textContent=`Hold E · Cut free `+Math.ceil(i.fouled)+` s`);let o=j(t.x,t.z),s=T.find(e=>e.id===n.reg(`riverId`,t.x,t.z))||o,c=Math.hypot(t.x-o.mooring[0],t.z-o.mooring[1]);z(`sign`).innerHTML=`<div class="row g8">${Ct(s.bn,18)}<span class="t-title must">${s.en}</span></div><span class="mut">${o.en} · ${(c/100).toFixed(1)} km</span>`,z(`speed`).textContent=String(Math.round(Math.abs(t.speed)*3.6)),z(`stairs`).innerHTML=Array.from({length:10},(n,r)=>`<i style="width:6px;height:${8+r*2}px;background:${r<Math.round(Math.abs(t.speed)*10/e[t.key].cruise)?r<5?R.mint:R.mustard:R.raise}"></i>`).join(``),z(`keel`).textContent=t.grounded?`Grounded · reverse`:(t.cruising?`Cruise · `:``)+t.depth.toFixed(1)+` m under keel`,z(`keel`).className=t.depth<.3?`red`:`mut`,z(`map`).style.backgroundPosition=`calc(50% + ${928-t.x/32}px) calc(50% + ${1216-t.z/32}px)`,z(`arrow`).style.transform=`rotate(${Math.PI-t.yaw}rad)`}var rr=!1;z(`action`).onpointerdown=e=>{z(`action`).setPointerCapture(e.pointerId),rr=!0},z(`action`).onlostpointercapture=()=>rr=!1;var ir=new Set,ar=0,or=0,sr=!1,cr=0;function lr(){ir.clear(),ar=or=0,sr=bn.cruise=!1,z(`knob`).style.transform=``}addEventListener(`blur`,lr),addEventListener(`keydown`,e=>{wn.hidden||(ir.add(e.code),e.code.startsWith(`Shift`)&&!e.repeat&&(bn.cruise=!bn.cruise))}),addEventListener(`keyup`,e=>ir.delete(e.code));for(let e of[`stick`,`throttle`]){let t=z(e);function n(n){if(!t.hasPointerCapture(n.pointerId))return;let r=t.getBoundingClientRect(),i=D((n.clientX-r.left-r.width/2)/32,-1,1),a=D((n.clientY-r.top-r.height/2)/32,-1,1);e===`stick`?(ar=i,sr=a>.8,z(`knob`).style.transform=`translate(${i*26}px,${a*26}px)`):or=a>.82?-1:1}t.onpointerdown=r=>{t.setPointerCapture(r.pointerId),n(r),e===`throttle`&&(performance.now()-cr<350&&(bn.cruise=!bn.cruise),cr=performance.now())},t.onpointermove=n,t.onlostpointercapture=()=>{e===`stick`?(ar=0,sr=!1,z(`knob`).style.transform=``):or=0}}function ur(){let e=navigator.getGamepads?.()[0],t=(...e)=>Number(e.some(e=>ir.has(e)));bn.turn=ar||t(`KeyD`,`ArrowRight`)-t(`KeyA`,`ArrowLeft`)||(e&&Math.abs(e.axes[0])>.12?e.axes[0]:0),bn.throttle=or||t(`KeyW`,`ArrowUp`)-t(`KeyS`,`ArrowDown`)||(e?.buttons[7]?.value||0)-(e?.buttons[6]?.value||0),bn.fire=ir.has(`KeyF`)||gn.touch||gn.mouse||!!e?.buttons[5]?.pressed;let n=e?.axes[2]||0,r=e?.axes[3]||0;gn.manual=gn.mouse||Math.hypot(n,r)>.3,gn.manual&&!gn.mouse&&(gn.yaw=Math.atan2(n+r*1.732,-n+r*1.732)),bn.use=rr||ir.has(`KeyE`)||!!e?.buttons[2]?.pressed,bn.brake=sr||ir.has(`Space`)||!!e?.buttons[0]?.pressed,(bn.throttle<0||bn.brake)&&(bn.cruise=!1)}var dr=e=>String(e).replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`),B=(e,t,n=`ink`,r)=>`<button class="btn ${n===`plain`?n:`p-`+n}" data-act="${e}">${r?wt(r):``}<span>${dr(t)}</span></button>`,fr=e=>`<div class="row g8">`+e+`</div>`,pr=`<svg class="logo" aria-label="${p}" width="${gt.w*7}" height="${gt.h*7+8}" viewBox="0 0 ${gt.w} ${gt.h+1.2}" shape-rendering="crispEdges">${[R.ink,R.red,R.paper].map((e,t)=>`<path transform="translate(0 ${[1,.75,0][t]})" d="${gt.d}" fill="${e}"/>`).join(``)}</svg>`;function mr(e,t){lr(),wn.hidden=e!==`play`,Cn.hidden=!wn.hidden,Cn.className=e,Cn.innerHTML=t}function hr(e,t){mr(`panel`,`<div class="sheet p-paper col g12"><div class="t-head">${dr(e)}</div>${t}</div>`)}function gr(e,t){mr(`title`,`<div id="front" class="col g8">
 <span class="must">${Ct(`তেরো নদী`,20,3)}</span>${pr}
 ${t?``:`<span class="p-ink">Storage unavailable. Cannot save.</span>`}
 ${e?B(`resume`,`Resume`,`mustard`,`play`):``}
 ${B(`new`,`New run`,e?`plain`:`mustard`,e?void 0:`play`)}
 ${B(`history`,`Past runs`,`plain`)}
 </div><span class="abs mut" id="credit">Map data: OpenStreetMap contributors, EC JRC/Google, ESA WorldCover</span>`)}function _r(e){let t=Math.min(400,innerWidth*.76),n=innerHeight<=540?68:132,r=e.track.map(e=>e[0]),i=e.track.map(e=>e[1]),a=Math.max(32,(Math.max(...r)-Math.min(...r))/(t-20),(Math.max(...i)-Math.min(...i))/(n-18)),o=(Math.min(...r)+Math.max(...r))/2/a-t/2,s=(Math.min(...i)+Math.max(...i))/2/a-n/2;return`<section id="card" class="col p-ink g6"><div class="row sp"><span class="t-head">${p}</span>${Ct(`তেরো নদী`,14)}</div>
 <div class="t-hero must">${e.score}</div>
 ${e.track.length?`<div id="trace"><img class="px abs" src="./img/chart_1x.png" width="${59392/a}" height="${77824/a}" style="left:${-o}px;top:${-s}px">${Et(e.track.map(([e,t])=>[e/a-o,t/a-s]),3,R.mustard,t,n)}</div>`:``}
 <div class="t-title">${Number(e.km)} km · ${Number(e.jobs)} jobs · ${Number(e.home)} home</div><div class="mut">${dr(e.seed)} · ${dr(e.endedAt)}</div>
 <a class="mark" href="https://tanziro.com" target="_blank" rel="noopener">tanziro.com</a></section>`}var vr=e=>Math.round(e/100)+` km`,yr={rice:`rice`,jute:`jute bales`,cement:`cement`,bricks:`bricks`,guava:`guava`,timber:`timber`,salt:`salt`,sand:`sand`,furniture:`furniture`,books:`school books`},br={engine:`engine dead`,capsized:`capsized`,leaking:`taking on water`,rudder:`rudder gone`,cargo_ship:`cargo ship sinking`},xr={night:`Night`,fog:`Fog`,squall:`Squalls`,strong_current:`Strong current`,hyacinth:`Water hyacinth`,heavy_traffic:`Heavy traffic`,net_season:`Nets out`,low_water:`Low water`,patrol_alert:`Border patrol alert`,split_hostages:`Held in two camps`,decoy_camp:`One camp is empty`,gang_boats:`Gang boats out`,wounded:`Someone is hurt, sail gently`,storm_rising:`Storm rising`,dark_soon:`Dark soon`,second_raft:`Two rafts`,short_fuel:`No diesel on the way`,rough_engine:`Engine coughs`};function Sr(e){let t=e.p;switch(e.type){case`passengers`:return`Passengers to ${t.to}`;case`cargo`:return`${yr[String(t.cargo)][0].toUpperCase()}${yr[String(t.cargo)].slice(1)} to ${t.to}`;case`relief`:return`Relief boat, ${t.stops} stops`;case`patient`:return`${t.night?`Night patient`:`Patient`} to ${t.to}`;case`fish_run`:return`Fresh hilsa to ${t.to}`;case`tow`:return`Tow a broken-down boat to ${t.to}`;case`race`:return`Nouka baich at ${t.at}`;case`hostage_rescue`:return`Bring back ${t.hostages} hostages, ${t.stretch}`;case`sea_rescue`:return`${t.crew} crew stranded, ${t.where}`;default:return e.type}}function Cr(e){let t=e.p,n=vr(e.totalM);switch(e.type){case`passengers`:return`${t.people} people, ${n}.`;case`cargo`:return`${t.load}, ${n}. The boat sits lower and turns slower.`;case`relief`:return`Rice, water and medicine, ${n} in all.`;case`patient`:return`${t.people} aboard, ${n}. Rough handling costs time.`;case`fish_run`:return`${n} before the ice melts.`;case`tow`:return`${n}. Slow and heavy on the way back.`;case`race`:return`${t.gates} gates against ${t.rivals} crews.`;case`hostage_rescue`:return`Collect ${t.soldiers} soldiers at ${t.musters} ${Number(t.musters)>1?`ghats`:`ghat`}, then ${n}. A river gang holds them.`;case`sea_rescue`:return`${br[String(t.cause)]}, ${n} there and back, waves to ${Number(t.waveM).toFixed(1)} m.`;default:return n}}function wr(e){let t=e.p;switch(e.kind){case`transfer`:return`The ferry carries you and your boat to ${t.at}`;case`board`:return t.who===`soldiers`?`Pick up ${t.n} soldiers at ${t.at}`:`Pick up ${t.n} ${t.n===1?`person`:`people`} at ${t.at}`;case`load`:return`Load at ${t.at}`;case`reach`:return`Reach ${t.at}`;case`hold`:return`Hold at the jetty while ${t.n} climb aboard`;case`escape`:return`Get clear`;case`search`:return`Follow the flares`;case`alongside`:return`Come alongside, ${t.n} crew`;case`attach`:return`Take the line`;case`gates`:return`${t.n} gates`;case`deliver`:return`Bring them in to ${t.at}`;default:return e.kind}}wn.insertAdjacentHTML(`beforeend`,`<div id="crew" class="abs p-ink row g4" hidden></div><button id="fire" class="abs btn p-red" hidden>Fire</button><div id="danger" class="abs center p-red" hidden></div><div id="job" class="abs center col p-paper" hidden></div><div id="bearing" class="abs p-ink t-title" hidden></div>`),z(`mini`).dataset.act=`chart`,z(`keys`).innerHTML=`<span class="cap">W S</span> Throttle <span class="cap">A D</span> Steer <span class="cap">Shift</span> Cruise <span class="cap">M</span> Chart`;function Tr(t,n,r,i,a,o){let s=z(`crew`),c=z(`fire`),l=z(`danger`),u=t.aboard.soldiers;s.hidden=!u&&!t.aboard.people,c.hidden=!u,s.innerHTML=Array.from({length:Math.min(u+t.aboard.people,5)},(e,t)=>`<img class="px" src="./img/face_c_`+(t<u?`soldier`:`fisherman`)+`.png">`).join(``)+(u?wt(`bullet`)+t.aboard.rounds:``)+` · `+(u+t.aboard.people+1)+`/`+e[n.key].seats,l.hidden=!o.notice,l.textContent=o.notice;let d=st(t),f=E(n,r)<b.moorM,p=d&&E(n,d)<=d.radiusM,m=z(`job`),h=z(`action`),g=z(`bearing`);if(z(`sign`).querySelector(`.mut`).textContent=(f?r.en:t.season.replace(`_`,` `))+` · `+mt(ft(t)*60),document.body.classList.toggle(`thirsty`,t.needs.water<=0),m.hidden=!d,d&&t.job){let e=t.job.timeLimitS;m.innerHTML=`<span class="t-title">${wr(d)}</span><span class="mutp">${t.stage+1}/${t.job.stages.length} · ${(E(n,d)/100).toFixed(1)} km ${e?t.jobClockS>e?`· Late`:`· `+mt(e-t.jobClockS):``}</span>${t.stageProgress?Tt(D(t.stageProgress/ct(d)),R.teal,15,8,6):``}`}let _=d?.kind===`escape`?t.job?.stages[t.stage+1]:i.next(n)||d;if(_&&E(n,_)<14&&(_=void 0),g.hidden=!_,_){let e=_.x-n.x,t=_.z-n.z,r=Math.atan2(.408*(e+t),.707*(e-t));g.style.left=`calc(50% + `+Math.cos(r)*Math.min(188,innerHeight*.27)+`px)`,g.style.top=`calc(50% + `+Math.sin(r)*Math.min(150,innerHeight*.24)+`px)`,g.innerHTML=`<span style="display:flex;transform:rotate(`+r+`rad)">`+wt(`right`,24,R.mustard)+`</span>`}a||(d?.kind===`transfer`||d?.kind===`escape`?h.hidden=!0:(h.hidden=!(f||p||t.needs.fuel===0),h.textContent=p?`Hold E · `+(d.kind===`deliver`?`Moor`:d.kind):f?`E · Moor`:t.cans?`E · Use can`:`E · Hail tow`))}function Er(e,t){hr(t.en,`<div class="row g12">${Ct(t.bn,14)}${wt(`coins`)}<span class="t-title">Tk ${Math.floor(e.money)}</span></div>`+fr((e.job?``:B(`jobs`,`Jobs`,`mustard`,`anchor`))+B(`shop`,`Supplies`)+(e.aboard.soldiers&&t.id%2==0&&e.ammoDock!==t.id?B(`ammo`,`Supply crate`):``)+B(`chart`,`Chart`))+fr((t.kind===`market`?B(`market`,`Tea boat`):``)+B(`play`,`Cast off`)))}function ei(e,t){mr(`offers`,`<div class="sheet p-ink col g12"><span class="t-big">Jobs</span><span class="mut">Job ${t.jobIndex+1} · Select an offer to set out</span>${e.map((e,n)=>`<button class="offer p-${n===0?`pick`:`line`} row g12" data-act="take-${n}"><img class="px" src="./img/boat_c_${e.boat.loan||t.boat}.png"><span class="col g4"><span class="t-title">${dr(Sr(e))}</span><span class="mutp">${dr(Cr(e))}</span><span>${e.mods.map(e=>xr[e]).join(` · `)}</span><span class="teal">${[`Calm`,`Fair`,`Bold`][n]} · Tk ${e.pay} ${e.boat.loan?`· Loan `+e.boat.loan.replaceAll(`_`,` `):``}</span></span></button>`).join(``)}${fr(B(`reroll`,`Other offers`,`teal`)+B(`dock`,`Back`))}</div>`)}var ti={fuel:R.mustard,water:R.sky,food:`#EA8552`,hull:R.mint};function ni(t,n){let r=Object.keys(ti).filter(r=>r===`hull`?n.repair:r===`fuel`?n.fuel&&Number.isFinite(e[t.boat].rangeM)&&!t.job?.mods.includes(`short_fuel`):n[r]);hr(n.fuel===!0?`Fuel barge`:`Supplies`,`<span id="balance"></span>`+r.map(e=>`<button data-fill="${e}" class="p-line row g12 refill"><img class="px" src="./img/item_c_pickup_${e===`hull`?`repair`:e}.png"><span class="col g4"><span class="t-title">${{fuel:`Diesel`,water:`Tube well`,food:`Rice and fish`,hull:`Patch the hull`}[e]}</span><span id="bar-${e}"></span></span><span>Tk ${b.pricesTk[e]}</span></button>`).join(``)+fr((r.includes(`fuel`)?B(`can`,`Spare can · `+b.canTk):``)+B(`dock`,`Back`))),ri(t)}function ri(e){if(z(`balance`)){z(`balance`).textContent=`Hold to fill · Tk `+Math.floor(e.money)+` · Cans `+e.cans+`/`+s.maxCans;for(let t of Object.keys(ti))z(`bar-`+t)&&(z(`bar-`+t).innerHTML=Tt(e.needs[t],ti[t],12,8,10).replaceAll(`rgba(163,189,181,.22)`,`rgba(14,42,46,.14)`))}}var ii=!1,ai=1;function oi(t,n,i,a){let o=32/ai,s=59392/o,c=77824/o,l=le(n,a,e[n.key].draughtM-r[i.season].level+.1).map(e=>[e.x/o,e.z/o]),u=l.reduce((e,[t,n],r)=>e+(r?Math.hypot(t-l[r-1][0],n-l[r-1][1])*o:0),0),d=t.sites.filter(t.isDock).map(e=>`<button class="abs pin" style="left:${e.x/o}px;top:${e.z/o}px" data-act="pin-${e.id}" aria-label="${dr(e.en)}"></button>`).join(``);mr(`chart`,`<div id="atlas" class="abs"><div style="width:${s}px;height:${c}px;position:relative;background:var(--teal)"><img class="px abs" width="${s}" height="${c}" src="./img/chart_1x.png">${ii?`<img class="px abs" width="${s}" height="${c}" src="./img/border_2x.png">`:``}${Et(l,3,R.mustard,s,c)}${d}<span class="abs p-ink" style="left:${a.x/o}px;top:${a.z/o-42}px">${a.en}</span><span class="abs p-mustard" style="left:${n.x/o-10}px;top:${n.z/o-10}px">${wt(`ship`)}</span></div></div>
 <div id="route" class="abs sheet p-paper col g8">${a.bn?Ct(a.bn,14):``}
 <select aria-label="Destination" id="destination">${t.sites.filter(e=>t.isDock(e)||e===a).map(e=>`<option value="${e.id}" ${e===a?`selected`:``}>${e.en}</option>`).join(``)}</select>
 <span>${Math.round(u/100)} km · ~${Math.ceil(u/e[n.key].cruise/60)} min · ${(u/e[n.key].rangeM).toFixed(1)} tanks</span>
 ${fr(B(`follow`,`Follow route`,`mustard`)+B(`play`,`Close`))}
 ${fr(B(`borders`,ii?`Hide borders`:`Borders`)+B(`zoom`,`Zoom`))}
 ${!i.job&&i.visited.includes(a.id)&&a.id!==i.siteId&&E(t.sites[i.siteId],n)<b.moorM?B(`night`,`Night launch · Tk `+b.nightLaunchTk):``}
 </div>`);let f=z(`atlas`);f.scrollLeft=(n.x+a.x)/o/2-innerWidth*.6,f.scrollTop=(n.z+a.z)/o/2-innerHeight/2,z(`destination`).onchange=e=>oi(t,n,i,t.sites[Number(e.target.value)]);let p=0,m=0;f.onpointerdown=e=>{e.target.closest(`button`)||(f.setPointerCapture(e.pointerId),p=e.clientX,m=e.clientY)},f.onpointermove=e=>{f.hasPointerCapture(e.pointerId)&&(f.scrollBy(p-e.clientX,m-e.clientY),p=e.clientX,m=e.clientY)}}var si=`attached`,ci=1e3,li=1001,ui=1002,di=1003,fi=1004,pi=1005,mi=1006,hi=1007,gi=1008,_i=1009,vi=1010,yi=1011,bi=1012,xi=1013,Si=1014,Ci=1015,wi=1016,Ti=1017,Ei=1018,ea=1020,ta=35902,na=35899,ra=1021,ia=1022,aa=1023,oa=1026,sa=1027,ca=1028,la=1029,ua=1030,da=1031,fa=1033,pa=33776,ma=33777,ha=33778,ga=33779,_a=35840,va=35841,ya=35842,ba=35843,xa=36196,Sa=37492,Ca=37496,wa=37488,Ta=37489,Ea=37490,eo=37491,to=37808,no=37809,ro=37810,io=37811,ao=37812,oo=37813,so=37814,co=37815,lo=37816,uo=37817,fo=37818,po=37819,mo=37820,ho=37821,go=36492,_o=36494,vo=36495,yo=36283,bo=36284,xo=36285,So=36286,Co=2300,wo=2301,To=2302,Eo=2303,es=2400,ts=2401,ns=2402,rs=2500,is=3200,as=`srgb`,os=`srgb-linear`,ss=`linear`,cs=`srgb`,ls=7680,us=35044,ds=2e3;function fs(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function ps(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function ms(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function hs(){let e=ms(`canvas`);return e.style.display=`block`,e}var gs={};function _s(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function vs(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function V(...e){e=vs(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function H(...e){e=vs(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ys(...e){let t=e.join(` `);t in gs||(gs[t]=!0,V(...e))}function bs(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var xs={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Ss=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Cs=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ws=1234567,Ts=Math.PI/180,Es=180/Math.PI;function ec(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(Cs[e&255]+Cs[e>>8&255]+Cs[e>>16&255]+Cs[e>>24&255]+`-`+Cs[t&255]+Cs[t>>8&255]+`-`+Cs[t>>16&15|64]+Cs[t>>24&255]+`-`+Cs[n&63|128]+Cs[n>>8&255]+`-`+Cs[n>>16&255]+Cs[n>>24&255]+Cs[r&255]+Cs[r>>8&255]+Cs[r>>16&255]+Cs[r>>24&255]).toLowerCase()}function U(e,t,n){return Math.max(t,Math.min(n,e))}function tc(e,t){return(e%t+t)%t}function nc(e,t,n){return(1-n)*e+n*t}function rc(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function ic(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function ac(e,t){if(t.constructor===Float32Array)return e;let n=ic(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function oc(e,t){if(t.constructor===Float32Array)return e;let n=ic(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var sc={DEG2RAD:Ts,RAD2DEG:Es,generateUUID:ec,clamp:U,euclideanModulo:tc,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:nc,damp:function(e,t,n,r){return nc(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(tc(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(ws=e);let t=ws+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*Ts},radToDeg:function(e){return e*Es},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log(e)/Math.LN2)},floorPowerOfTwo:rc,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:V(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:oc,denormalize:ac},W=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(U(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},cc=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:V(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(U(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(uc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(uc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this.z=U(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this.z=U(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return lc.copy(this).projectOnVector(e),this.sub(lc)}reflect(e){return this.sub(lc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(U(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},lc=new G,uc=new cc,K=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ys(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(dc.makeScale(e,t)),this}rotate(e){return ys(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(dc.makeRotation(-e)),this}translate(e,t){return ys(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(dc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},dc=new K,fc=new K().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pc=new K().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),mc=function(){let e={enabled:!0,workingColorSpace:os,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=hc(e.r),e.g=hc(e.g),e.b=hc(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=gc(e.r),e.g=gc(e.g),e.b=gc(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ss:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[os]:{primaries:t,whitePoint:r,transfer:ss,toXYZ:fc,fromXYZ:pc,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:as},outputColorSpaceConfig:{drawingBufferColorSpace:as}},[as]:{primaries:t,whitePoint:r,transfer:cs,toXYZ:fc,fromXYZ:pc,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:as}}}),e}();function hc(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function gc(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var _c,vc=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{_c===void 0&&(_c=ms(`canvas`)),_c.width=e.width,_c.height=e.height;let t=_c.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=_c}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=ms(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=hc(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(hc(t[e]/255)*255):t[e]=hc(t[e]);return{data:t,width:e.width,height:e.height}}return V(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},yc=0,bc=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:yc++}),this.uuid=ec(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(xc(r[t].image)):e.push(xc(r[t]))}else e=xc(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function xc(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?vc.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(V(`Texture: Unable to serialize Texture.`),{})}var Sc=0,Cc=new G,wc=class e extends Ss{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=li,i=li,a=mi,o=gi,s=aa,c=_i,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sc++}),this.uuid=ec(),this.name=``,this.source=new bc(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new W(0,0),this.repeat=new W(1,1),this.center=new W(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new K,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Cc).x}get height(){return this.source.getSize(Cc).y}get depth(){return this.source.getSize(Cc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){V(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ci:e.x-=Math.floor(e.x);break;case li:e.x=e.x<0?0:1;break;case ui:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ci:e.y-=Math.floor(e.y);break;case li:e.y=e.y<0?0:1;break;case ui:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};wc.DEFAULT_IMAGE=null,wc.DEFAULT_MAPPING=300,wc.DEFAULT_ANISOTROPY=1;var Tc=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this.z=U(this.z,e.z,t.z),this.w=U(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this.z=U(this.z,e,t),this.w=U(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ec=class extends Ss{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Tc(0,0,e,t),this.scissorTest=!1,this.viewport=new Tc(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new wc({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:mi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new bc(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},el=class extends Ec{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},tl=class extends wc{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=di,this.minFilter=di,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},nl=class extends wc{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=di,this.minFilter=di,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},q=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/rl.setFromMatrixColumn(e,0).length(),i=1/rl.setFromMatrixColumn(e,1).length(),a=1/rl.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(al,e,ol)}lookAt(e,t,n){let r=this.elements;return ll.subVectors(e,t),ll.lengthSq()===0&&(ll.z=1),ll.normalize(),sl.crossVectors(n,ll),sl.lengthSq()===0&&(Math.abs(n.z)===1?ll.x+=1e-4:ll.z+=1e-4,ll.normalize(),sl.crossVectors(n,ll)),sl.normalize(),cl.crossVectors(ll,sl),r[0]=sl.x,r[4]=cl.x,r[8]=ll.x,r[1]=sl.y,r[5]=cl.y,r[9]=ll.y,r[2]=sl.z,r[6]=cl.z,r[10]=ll.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*ne,i[12]=a*w+o*O+s*ee+c*re,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*ne,i[13]=l*w+u*O+d*ee+f*re,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*ne,i[14]=p*w+m*O+h*ee+g*re,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*ne,i[15]=_*w+v*O+y*ee+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=rl.set(r[0],r[1],r[2]).length(),o=rl.set(r[4],r[5],r[6]).length(),s=rl.set(r[8],r[9],r[10]).length();i<0&&(a=-a),il.copy(this);let c=1/a,l=1/o,u=1/s;return il.elements[0]*=c,il.elements[1]*=c,il.elements[2]*=c,il.elements[4]*=l,il.elements[5]*=l,il.elements[6]*=l,il.elements[8]*=u,il.elements[9]*=u,il.elements[10]*=u,t.setFromRotationMatrix(il),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=ds,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=ds,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},rl=new G,il=new q,al=new G(0,0,0),ol=new G(1,1,1),sl=new G,cl=new G,ll=new G,ul=new q,dl=new cc,fl=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(U(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-U(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(U(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-U(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(U(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-U(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:V(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ul.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ul,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dl.setFromEuler(this),this.setFromQuaternion(dl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fl.DEFAULT_ORDER=`XYZ`;var pl=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ml=0,hl=new G,gl=new cc,_l=new q,vl=new G,yl=new G,bl=new G,xl=new cc,Sl=new G(1,0,0),Cl=new G(0,1,0),wl=new G(0,0,1),Tl={type:`added`},El={type:`removed`},eu={type:`childadded`,child:null},tu={type:`childremoved`,child:null},nu=class e extends Ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ml++}),this.uuid=ec(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new G,n=new fl,r=new cc,i=new G(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new q},normalMatrix:{value:new K}}),this.matrix=new q,this.matrixWorld=new q,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return gl.setFromAxisAngle(e,t),this.quaternion.multiply(gl),this}rotateOnWorldAxis(e,t){return gl.setFromAxisAngle(e,t),this.quaternion.premultiply(gl),this}rotateX(e){return this.rotateOnAxis(Sl,e)}rotateY(e){return this.rotateOnAxis(Cl,e)}rotateZ(e){return this.rotateOnAxis(wl,e)}translateOnAxis(e,t){return hl.copy(e).applyQuaternion(this.quaternion),this.position.add(hl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sl,e)}translateY(e){return this.translateOnAxis(Cl,e)}translateZ(e){return this.translateOnAxis(wl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_l.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?vl.copy(e):vl.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),yl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_l.lookAt(yl,vl,this.up):_l.lookAt(vl,yl,this.up),this.quaternion.setFromRotationMatrix(_l),r&&(_l.extractRotation(r.matrixWorld),gl.setFromRotationMatrix(_l),this.quaternion.premultiply(gl.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(H(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Tl),eu.child=e,this.dispatchEvent(eu),eu.child=null):H(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(El),tu.child=e,this.dispatchEvent(tu),tu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_l.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_l.multiply(e.parent.matrixWorld)),e.applyMatrix4(_l),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Tl),eu.child=e,this.dispatchEvent(eu),eu.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yl,e,bl),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yl,xl,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};nu.DEFAULT_UP=new G(0,1,0),nu.DEFAULT_MATRIX_AUTO_UPDATE=!0,nu.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ru=class extends nu{constructor(){super(),this.isGroup=!0,this.type=`Group`}},iu={type:`move`},au=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ru,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ru,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ru,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(iu)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ru;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ou={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},su={h:0,s:0,l:0},cu={h:0,s:0,l:0};function lu(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var J=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=as){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mc.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=mc.workingColorSpace){return this.r=e,this.g=t,this.b=n,mc.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=mc.workingColorSpace){if(e=tc(e,1),t=U(t,0,1),n=U(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=lu(i,r,e+1/3),this.g=lu(i,r,e),this.b=lu(i,r,e-1/3)}return mc.colorSpaceToWorking(this,r),this}setStyle(e,t=as){function n(t){t!==void 0&&parseFloat(t)<1&&V(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:V(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);V(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=as){let n=ou[e.toLowerCase()];return n===void 0?V(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hc(e.r),this.g=hc(e.g),this.b=hc(e.b),this}copyLinearToSRGB(e){return this.r=gc(e.r),this.g=gc(e.g),this.b=gc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=as){return mc.workingToColorSpace(uu.copy(this),e),Math.round(U(uu.r*255,0,255))*65536+Math.round(U(uu.g*255,0,255))*256+Math.round(U(uu.b*255,0,255))}getHexString(e=as){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mc.workingColorSpace){mc.workingToColorSpace(uu.copy(this),t);let n=uu.r,r=uu.g,i=uu.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=mc.workingColorSpace){return mc.workingToColorSpace(uu.copy(this),t),e.r=uu.r,e.g=uu.g,e.b=uu.b,e}getStyle(e=as){mc.workingToColorSpace(uu.copy(this),e);let t=uu.r,n=uu.g,r=uu.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(su),this.setHSL(su.h+e,su.s+t,su.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(su),e.getHSL(cu);let n=nc(su.h,cu.h,t),r=nc(su.s,cu.s,t),i=nc(su.l,cu.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},uu=new J;J.NAMES=ou;var du=class extends nu{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fl,this.environmentIntensity=1,this.environmentRotation=new fl,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},fu=new G,pu=new G,mu=new G,hu=new G,gu=new G,_u=new G,vu=new G,yu=new G,bu=new G,xu=new G,Su=new Tc,Cu=new Tc,wu=new Tc,Tu=class e{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),fu.subVectors(e,t),r.cross(fu);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){fu.subVectors(r,t),pu.subVectors(n,t),mu.subVectors(e,t);let a=fu.dot(fu),o=fu.dot(pu),s=fu.dot(mu),c=pu.dot(pu),l=pu.dot(mu),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,hu)!==null&&hu.x>=0&&hu.y>=0&&hu.x+hu.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,hu)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,hu.x),s.addScaledVector(a,hu.y),s.addScaledVector(o,hu.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Su.setScalar(0),Cu.setScalar(0),wu.setScalar(0),Su.fromBufferAttribute(e,t),Cu.fromBufferAttribute(e,n),wu.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Su,i.x),a.addScaledVector(Cu,i.y),a.addScaledVector(wu,i.z),a}static isFrontFacing(e,t,n,r){return fu.subVectors(n,t),pu.subVectors(e,t),fu.cross(pu).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fu.subVectors(this.c,this.b),pu.subVectors(this.a,this.b),fu.cross(pu).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;gu.subVectors(r,n),_u.subVectors(i,n),yu.subVectors(e,n);let s=gu.dot(yu),c=_u.dot(yu);if(s<=0&&c<=0)return t.copy(n);bu.subVectors(e,r);let l=gu.dot(bu),u=_u.dot(bu);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(gu,a);xu.subVectors(e,i);let f=gu.dot(xu),p=_u.dot(xu);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(_u,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return vu.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(vu,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(gu,a).addScaledVector(_u,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Eu=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(td.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(td.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=td.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,td):td.fromBufferAttribute(r,t),td.applyMatrix4(e.matrixWorld),this.expandByPoint(td);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),nd.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),nd.copy(e.boundingBox)),nd.applyMatrix4(e.matrixWorld),this.union(nd)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,td),td.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ld),ud.subVectors(this.max,ld),rd.subVectors(e.a,ld),id.subVectors(e.b,ld),ad.subVectors(e.c,ld),od.subVectors(id,rd),sd.subVectors(ad,id),cd.subVectors(rd,ad);let t=[0,-od.z,od.y,0,-sd.z,sd.y,0,-cd.z,cd.y,od.z,0,-od.x,sd.z,0,-sd.x,cd.z,0,-cd.x,-od.y,od.x,0,-sd.y,sd.x,0,-cd.y,cd.x,0];return!pd(t,rd,id,ad,ud)||(t=[1,0,0,0,1,0,0,0,1],!pd(t,rd,id,ad,ud))?!1:(dd.crossVectors(od,sd),t=[dd.x,dd.y,dd.z],pd(t,rd,id,ad,ud))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,td).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(td).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ed[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ed[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ed[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ed[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ed[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ed[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ed[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ed[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ed)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ed=[new G,new G,new G,new G,new G,new G,new G,new G],td=new G,nd=new Eu,rd=new G,id=new G,ad=new G,od=new G,sd=new G,cd=new G,ld=new G,ud=new G,dd=new G,fd=new G;function pd(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){fd.fromArray(e,a);let o=i.x*Math.abs(fd.x)+i.y*Math.abs(fd.y)+i.z*Math.abs(fd.z),s=t.dot(fd),c=n.dot(fd),l=r.dot(fd);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var md=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}();function hd(e){Math.abs(e)>65504&&V(`DataUtils.toHalfFloat(): Value out of range.`),e=U(e,-65504,65504),md.floatView[0]=e;let t=md.uint32View[0],n=t>>23&511;return md.baseTable[n]+((t&8388607)>>md.shiftTable[n])}function gd(e){let t=e>>10;return md.uint32View[0]=md.mantissaTable[md.offsetTable[t]+(e&1023)]+md.exponentTable[t],md.floatView[0]}var _d=class{static toHalfFloat(e){return hd(e)}static fromHalfFloat(e){return gd(e)}},vd=new G,yd=new W,bd=0,xd=class extends Ss{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bd++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=us,this.updateRanges=[],this.gpuType=Ci,this.version=0,this._normalizationScale=e===void 0?void 0:ic(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)yd.fromBufferAttribute(this,t),yd.applyMatrix3(e),this.setXY(t,yd.x,yd.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)vd.fromBufferAttribute(this,t),vd.applyMatrix3(e),this.setXYZ(t,vd.x,vd.y,vd.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)vd.fromBufferAttribute(this,t),vd.applyMatrix4(e),this.setXYZ(t,vd.x,vd.y,vd.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vd.fromBufferAttribute(this,t),vd.applyNormalMatrix(e),this.setXYZ(t,vd.x,vd.y,vd.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vd.fromBufferAttribute(this,t),vd.transformDirection(e),this.setXYZ(t,vd.x,vd.y,vd.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?ac(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?oc(e,this.array):Math.round(e*t)}},Sd=class extends xd{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Cd=class extends xd{constructor(e,t,n){super(new Uint32Array(e),t,n)}},wd=class extends xd{constructor(e,t,n){super(new Float32Array(e),t,n)}},Td=new Eu,Ed=new G,ef=new G,tf=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Td.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ed.subVectors(e,this.center);let t=Ed.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Ed,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ef.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ed.copy(e.center).add(ef)),this.expandByPoint(Ed.copy(e.center).sub(ef))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},nf=0,rf=new q,af=new nu,of=new G,sf=new Eu,cf=new Eu,lf=new G,uf=class e extends Ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=ec(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(fs(e)?Cd:Sd)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new K().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return rf.makeRotationFromQuaternion(e),this.applyMatrix4(rf),this}rotateX(e){return rf.makeRotationX(e),this.applyMatrix4(rf),this}rotateY(e){return rf.makeRotationY(e),this.applyMatrix4(rf),this}rotateZ(e){return rf.makeRotationZ(e),this.applyMatrix4(rf),this}translate(e,t,n){return rf.makeTranslation(e,t,n),this.applyMatrix4(rf),this}scale(e,t,n){return rf.makeScale(e,t,n),this.applyMatrix4(rf),this}lookAt(e){return af.lookAt(e),af.updateMatrix(),this.applyMatrix4(af.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(of).negate(),this.translate(of.x,of.y,of.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new wd(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&V(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Eu);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];sf.setFromBufferAttribute(n),this.morphTargetsRelative?(lf.addVectors(this.boundingBox.min,sf.min),this.boundingBox.expandByPoint(lf),lf.addVectors(this.boundingBox.max,sf.max),this.boundingBox.expandByPoint(lf)):(this.boundingBox.expandByPoint(sf.min),this.boundingBox.expandByPoint(sf.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&H(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tf);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new G,1/0);else if(e){let n=this.boundingSphere.center;if(sf.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];cf.setFromBufferAttribute(n),this.morphTargetsRelative?(lf.addVectors(sf.min,cf.min),sf.expandByPoint(lf),lf.addVectors(sf.max,cf.max),sf.expandByPoint(lf)):(sf.expandByPoint(cf.min),sf.expandByPoint(cf.max))}sf.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)lf.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(lf));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)lf.fromBufferAttribute(a,t),o&&(of.fromBufferAttribute(e,t),lf.add(of)),r=Math.max(r,n.distanceToSquared(lf))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&H(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){H(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new xd(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new G,s[e]=new G;let l=new G,u=new G,d=new G,f=new W,p=new W,m=new W,h=new G,g=new G;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new G,b=new G,x=new G,S=new G;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new xd(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new G,i=new G,a=new G,o=new G,s=new G,c=new G,l=new G,u=new G;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)lf.fromBufferAttribute(e,t),lf.normalize(),e.setXYZ(t,lf.x,lf.y,lf.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new xd(a,r,i)}if(this.index===null)return V(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},df=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=us,this.updateRanges=[],this.version=0,this.uuid=ec()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ff(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ff(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ff(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=ec()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var pf=new G,mf=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:ic(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)pf.fromBufferAttribute(this,t),pf.applyMatrix4(e),this.setXYZ(t,pf.x,pf.y,pf.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pf.fromBufferAttribute(this,t),pf.applyNormalMatrix(e),this.setXYZ(t,pf.x,pf.y,pf.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pf.fromBufferAttribute(this,t),pf.transformDirection(e),this.setXYZ(t,pf.x,pf.y,pf.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){_s(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new xd(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){_s(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?ac(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?oc(e,this.data.array):Math.round(e*t)}},hf=new G,gf=new G,_f=new K,vf=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=hf.subVectors(n,t).cross(gf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(hf),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||_f.getNormalMatrix(e),r=this.coplanarPoint(hf).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},yf=0,bf=class extends Ss{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=ec(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new J(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ls,this.stencilZFail=ls,this.stencilZPass=ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){V(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new J().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new vf().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new W().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new W().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},xf=new G,Sf=new G,Cf=new G,wf=new G,Tf=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xf)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xf.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xf.copy(this.origin).addScaledVector(this.direction,t),xf.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Sf.copy(e).add(t).multiplyScalar(.5),Cf.copy(t).sub(e).normalize(),wf.copy(this.origin).sub(Sf);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Cf),o=wf.dot(this.direction),s=-wf.dot(Cf),c=wf.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Sf).addScaledVector(Cf,d),f}intersectSphere(e,t){if(e.radius<0)return null;xf.subVectors(e.center,this.origin);let n=xf.dot(this.direction),r=xf.dot(xf)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,xf)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,ne=C/w,re=1/w,ie=T-te*D,ae=E-ne*D,oe=O-te*A,se=k-ne*A,ce=j-te*M,le=ee-ne*M,ue=ce*se-le*oe,de=ie*le-ae*ce,fe=oe*ae-se*ie;if(r){if(ue<0||de<0||fe<0)return null}else if((ue<0||de<0||fe<0)&&(ue>0||de>0||fe>0))return null;let pe=ue+de+fe;if(pe===0)return null;let me=re*(ue*D+de*A+fe*M);return(pe>0?me<0:me>0)?null:this.at(me/pe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ef=class extends bf{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new J(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fl,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ep=new q,tp=new Tf,np=new tf,rp=new G,ip=new G,ap=new G,op=new G,sp=new G,cp=new G,lp=new G,up=new G,dp=class extends nu{constructor(e=new uf,t=new Ef){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){cp.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(sp.fromBufferAttribute(s,e),a?cp.addScaledVector(sp,r):cp.addScaledVector(sp.sub(t),r))}t.add(cp)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),np.copy(n.boundingSphere),np.applyMatrix4(i),tp.copy(e.ray).recast(e.near),np.containsPoint(tp.origin)===!1&&(tp.intersectSphere(np,rp)===null||tp.origin.distanceToSquared(rp)>(e.far-e.near)**2)||(ep.copy(i).invert(),tp.copy(e.ray).applyMatrix4(ep),(n.boundingBox===null||tp.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,tp)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=pp(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=pp(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=pp(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=pp(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function fp(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;up.copy(s),up.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(up);return c<n.near||c>n.far?null:{distance:c,point:up.clone(),object:e}}function pp(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,ip),e.getVertexPosition(c,ap),e.getVertexPosition(l,op);let u=fp(e,t,n,r,ip,ap,op,lp);if(u){let e=new G;Tu.getBarycoord(lp,ip,ap,op,e),i&&(u.uv=Tu.getInterpolatedAttribute(i,s,c,l,e,new W)),a&&(u.uv1=Tu.getInterpolatedAttribute(a,s,c,l,e,new W)),o&&(u.normal=Tu.getInterpolatedAttribute(o,s,c,l,e,new G),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new G,materialIndex:0};Tu.getNormal(ip,ap,op,t.normal),u.face=t,u.barycoord=e}return u}var mp=new Tc,hp=new Tc,gp=new Tc,_p=new Tc,vp=new q,yp=new G,bp=new tf,xp=new q,Sp=new Tf,Cp=class extends dp{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=si,this.bindMatrix=new q,this.bindMatrixInverse=new q,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Eu),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,yp),this.boundingBox.expandByPoint(yp)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new tf),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,yp),this.boundingSphere.expandByPoint(yp)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bp.copy(this.boundingSphere),bp.applyMatrix4(r),e.ray.intersectsSphere(bp)!==!1&&(xp.copy(r).invert(),Sp.copy(e.ray).applyMatrix4(xp),this.boundingBox===null||Sp.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,Sp))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Tc,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():V(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;hp.fromBufferAttribute(r.attributes.skinIndex,e),gp.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(mp.copy(t),t.set(0,0,0,0)):(mp.set(t.x,t.y,t.z,1),t.set(0,0,0)),mp.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=gp.getComponent(e);if(r!==0){let i=hp.getComponent(e);vp.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(_p.copy(mp).applyMatrix4(vp),r)}}return t.isVector4&&(t.w=mp.w),t.applyMatrix4(this.bindMatrixInverse)}},wp=class extends nu{constructor(){super(),this.isBone=!0,this.type=`Bone`}},Tp=class extends wc{constructor(e=null,t=1,n=1,r,i,a,o,s,c=di,l=di,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ep=new q,em=new q,tm=class e{constructor(e=[],t=[]){this.uuid=ec(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){V(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new q)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new q;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:em;Ep.multiplyMatrices(i,t[r]),Ep.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Tp(t,e,e,aa,Ci);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(V(`Skeleton: No bone found with UUID:`,r),i=new wp),this.bones.push(i),this.boneInverses.push(new q().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},nm=class extends xd{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},rm=new q,im=new q,am=[],om=new Eu,sm=new q,cm=new dp,lm=new tf,um=class extends dp{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new nm(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,sm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Eu),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rm),om.copy(e.boundingBox).applyMatrix4(rm),this.boundingBox.union(om)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new tf),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rm),lm.copy(e.boundingSphere).applyMatrix4(rm),this.boundingSphere.union(lm)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(cm.geometry=this.geometry,cm.material=this.material,cm.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lm.copy(this.boundingSphere),lm.applyMatrix4(n),e.ray.intersectsSphere(lm)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,rm),im.multiplyMatrices(n,rm),cm.matrixWorld=im,cm.raycast(e,am);for(let e=0,n=am.length;e<n;e++){let n=am[e];n.instanceId=i,n.object=this,t.push(n)}am.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new nm(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Tp(new Float32Array(r*this.count),r,this.count,ca,Ci));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},dm=new tf,fm=new W(.5,.5),pm=new G,mm=class{constructor(e=new vf,t=new vf,n=new vf,r=new vf,i=new vf,a=new vf){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ds,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),dm.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),dm.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(dm)}intersectsSprite(e){return dm.center.set(0,0,0),dm.radius=.7071067811865476+fm.distanceTo(e.center),dm.applyMatrix4(e.matrixWorld),this.intersectsSphere(dm)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(pm.x=r.normal.x>0?e.max.x:e.min.x,pm.y=r.normal.y>0?e.max.y:e.min.y,pm.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(pm)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},hm=new q,gm=class e{constructor(){this.coordinateSystem=ds,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];hm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new mm),n[e].setFromProjectionMatrix(hm,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new mm),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},_m=class extends bf{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new J(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},vm=new G,ym=new G,bm=new q,xm=new Tf,Sm=new tf,Cm=new G,wm=new G,Tm=class extends nu{constructor(e=new uf,t=new _m){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)vm.fromBufferAttribute(t,e-1),ym.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=vm.distanceTo(ym);e.setAttribute(`lineDistance`,new wd(n,1))}else V(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sm.copy(n.boundingSphere),Sm.applyMatrix4(r),Sm.radius+=i,e.ray.intersectsSphere(Sm)===!1)return;bm.copy(r).invert(),xm.copy(e.ray).applyMatrix4(bm);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Em(this,e,xm,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Em(this,e,xm,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Em(this,e,xm,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=Em(this,e,xm,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Em(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(vm.fromBufferAttribute(s,i),ym.fromBufferAttribute(s,a),n.distanceSqToSegment(vm,ym,Cm,wm)>r)return;Cm.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Cm);if(!(c<t.near||c>t.far))return{distance:c,point:wm.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var eh=new G,th=new G,nh=class extends Tm{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)eh.fromBufferAttribute(t,e),th.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+eh.distanceTo(th);e.setAttribute(`lineDistance`,new wd(n,1))}else V(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},rh=class extends Tm{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},ih=class extends bf{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new J(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ah=new q,oh=new Tf,sh=new tf,ch=new G,lh=class extends nu{constructor(e=new uf,t=new ih){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sh.copy(n.boundingSphere),sh.applyMatrix4(r),sh.radius+=i,e.ray.intersectsSphere(sh)===!1)return;ah.copy(r).invert(),oh.copy(e.ray).applyMatrix4(ah);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);ch.fromBufferAttribute(l,n),uh(ch,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)ch.fromBufferAttribute(l,a),uh(ch,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function uh(e,t,n,r,i,a,o){let s=oh.distanceSqToPoint(e);if(s<n){let n=new G;oh.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var dh=class extends wc{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},fh=class extends wc{constructor(e,t,n=Si,r,i,a,o=di,s=di,c,l=oa,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new bc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ph=class extends fh{constructor(e,t=Si,n=301,r,i,a=di,o=di,s,c=oa){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},mh=class extends wc{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},hh=class e extends uf{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new wd(c,3)),this.setAttribute(`normal`,new wd(l,3)),this.setAttribute(`uv`,new wd(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new G;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},gh=class e extends uf{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new wd(p,3)),this.setAttribute(`normal`,new wd(m,3)),this.setAttribute(`uv`,new wd(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};function _h(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(yh(i))i.isRenderTargetTexture?(V(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(yh(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function vh(e){let t={};for(let n=0;n<e.length;n++){let r=_h(e[n]);for(let e in r)t[e]=r[e]}return t}function yh(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function bh(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function xh(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:mc.workingColorSpace}var Sh={clone:_h,merge:vh},Ch=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Th=class extends bf{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ch,this.fragmentShader=wh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_h(e.uniforms),this.uniformsGroups=bh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new J().setHex(r.value);break;case`v2`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Tc().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new q().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Eh=class extends Th{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},eg=class extends bf{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new J(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new W(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fl,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},tg=class extends eg{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new W(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return U(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new J(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new J(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new J(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ys(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ys(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},ng=class extends bf{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new J(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new W(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fl,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},rg=class extends bf{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=is,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ig=class extends bf{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ag(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function og(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function sg(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function cg(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}function lg(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}}var ug=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},dg=class extends ug{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:es,endingEnd:es}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ts:i=e,o=2*t-n;break;case ns:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ts:a=e,s=2*n-t;break;case ns:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},fg=class extends ug{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},pg=class extends ug{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},mg=class extends ug{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=_g(n,t,g,y,r);i[p]=hg(x,o,_,b,m)}return i}};function hg(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function gg(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function _g(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=hg(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=gg(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var vg=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ag(t,this.TimeBufferType),this.values=ag(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ag(e.times,Array),values:ag(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),og(e.settings)&&(n.settings={inTangents:ag(e.settings.inTangents,Array),outTangents:ag(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new pg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new fg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new dg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new mg(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Co:t=this.InterpolantFactoryMethodDiscrete;break;case wo:t=this.InterpolantFactoryMethodLinear;break;case To:t=this.InterpolantFactoryMethodSmooth;break;case Eo:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return V(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Co;case this.InterpolantFactoryMethodLinear:return wo;case this.InterpolantFactoryMethodSmooth:return To;case this.InterpolantFactoryMethodBezier:return Eo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;og(this.settings)&&(yg(this.settings.inTangents,e),yg(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;og(this.settings)&&(bg(this.settings.inTangents,e),bg(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(H(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(H(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){H(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){H(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ps(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){H(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===To,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,og(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function yg(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function bg(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}vg.prototype.ValueTypeName=``,vg.prototype.TimeBufferType=Float32Array,vg.prototype.ValueBufferType=Float32Array,vg.prototype.DefaultInterpolation=wo;var xg=class extends vg{constructor(e,t,n){super(e,t,n)}};xg.prototype.ValueTypeName=`bool`,xg.prototype.ValueBufferType=Array,xg.prototype.DefaultInterpolation=Co,xg.prototype.InterpolantFactoryMethodLinear=void 0,xg.prototype.InterpolantFactoryMethodSmooth=void 0;var Sg=class extends vg{constructor(e,t,n,r){super(e,t,n,r)}};Sg.prototype.ValueTypeName=`color`;var Cg=class extends vg{constructor(e,t,n,r){super(e,t,n,r)}};Cg.prototype.ValueTypeName=`number`;var wg=class extends ug{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)cc.slerpFlat(i,0,a,c-o,a,c,s);return i}},Tg=class extends vg{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new wg(this.times,this.values,this.getValueSize(),e)}};Tg.prototype.ValueTypeName=`quaternion`,Tg.prototype.InterpolantFactoryMethodSmooth=void 0;var Eg=class extends vg{constructor(e,t,n){super(e,t,n)}};Eg.prototype.ValueTypeName=`string`,Eg.prototype.ValueBufferType=Array,Eg.prototype.DefaultInterpolation=Co,Eg.prototype.InterpolantFactoryMethodLinear=void 0,Eg.prototype.InterpolantFactoryMethodSmooth=void 0;var e_=class extends vg{constructor(e,t,n,r){super(e,t,n,r)}};e_.prototype.ValueTypeName=`vector`;var t_=class{constructor(e=``,t=-1,n=[],r=rs){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=ec(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(r_(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(vg.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=sg(o);o=cg(o,1,c),s=cg(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new Cg(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let t=e;n=t.geometry&&t.geometry.animations||t.animations}for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function n_(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return Cg;case`vector`:case`vector2`:case`vector3`:case`vector4`:return e_;case`color`:return Sg;case`quaternion`:return Tg;case`bool`:case`boolean`:return xg;case`string`:return Eg}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}function r_(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=n_(e.type),n;if(e.times===void 0){let t=[],n=[];lg(e.keys,t,n,`value`),e.times=t,e.values=n}return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),og(e.settings)&&(n.settings={inTangents:ag(e.settings.inTangents,Float32Array),outTangents:ag(e.settings.outTangents,Float32Array)}),n}var i_={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(a_(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!a_(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function a_(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var o_=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},s_=class{constructor(e){this.manager=e===void 0?o_:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};s_.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var c_={},l_=class extends Error{constructor(e,t){super(e),this.response=t}},u_=class extends s_{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=i_.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(c_[e]!==void 0){c_[e].push({onLoad:t,onProgress:n,onError:r});return}c_[e]=[],c_[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&V(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=c_[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new l_(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{i_.add(`file:${e}`,t);let n=c_[e];delete c_[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=c_[e];if(n===void 0)throw this.manager.itemError(e),t;delete c_[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},d_=new WeakMap,f_=class extends s_{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=i_.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=d_.get(a);e===void 0&&(e=[],d_.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=ms(`img`);function s(){l(),t&&t(this);let n=d_.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}d_.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),i_.remove(`image:${e}`);let n=d_.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}d_.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),i_.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},p_=class extends s_{constructor(e){super(e)}load(e,t,n,r){let i=new wc,a=new f_(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},m_=class extends nu{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new J(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},h_=class extends m_{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(nu.DEFAULT_UP),this.updateMatrix(),this.groundColor=new J(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},g_=new q,__=new G,v_=new G,y_=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new W(512,512),this.mapType=_i,this.map=null,this.mapPass=null,this.matrix=new q,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new mm,this._frameExtents=new W(1,1),this._viewportCount=1,this._viewports=[new Tc(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;__.setFromMatrixPosition(e.matrixWorld),t.position.copy(__),v_.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(v_),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){g_.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(g_,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(g_)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},b_=new G,x_=new cc,S_=new G,C_=class extends nu{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new q,this.projectionMatrix=new q,this.projectionMatrixInverse=new q,this.coordinateSystem=ds,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(b_,x_,S_),S_.x===1&&S_.y===1&&S_.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(b_,x_,S_.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(b_,x_,S_),S_.x===1&&S_.y===1&&S_.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(b_,x_,S_.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},w_=new G,T_=new W,E_=new W,e1=class extends C_{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Es*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ts*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Es*2*Math.atan(Math.tan(Ts*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){w_.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(w_.x,w_.y).multiplyScalar(-e/w_.z),w_.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(w_.x,w_.y).multiplyScalar(-e/w_.z)}getViewSize(e,t){return this.getViewBounds(e,T_,E_),t.subVectors(E_,T_)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ts*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},t1=class extends y_{constructor(){super(new e1(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Es*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},n1=class extends m_{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(nu.DEFAULT_UP),this.updateMatrix(),this.target=new nu,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new t1}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},r1=class extends y_{constructor(){super(new e1(90,1,.5,500)),this.isPointLightShadow=!0}},i1=class extends m_{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new r1}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},a1=class extends C_{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},o1=class extends y_{constructor(){super(new a1(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},s1=class extends m_{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(nu.DEFAULT_UP),this.updateMatrix(),this.target=new nu,this.shadow=new o1}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},c1=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},l1=new WeakMap,u1=class extends s_{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&V(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&V(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=i_.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{l1.has(a)===!0?(r&&r(l1.get(a)),i.manager.itemError(e),i.manager.itemEnd(e)):(t&&t(n),i.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return i_.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),l1.set(s,t),i_.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});i_.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},d1=-90,f1=1,p1=class extends nu{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new e1(d1,f1,e,t);r.layers=this.layers,this.add(r);let i=new e1(d1,f1,e,t);i.layers=this.layers,this.add(i);let a=new e1(d1,f1,e,t);a.layers=this.layers,this.add(a);let o=new e1(d1,f1,e,t);o.layers=this.layers,this.add(o);let s=new e1(d1,f1,e,t);s.layers=this.layers,this.add(s);let c=new e1(d1,f1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},m1=class extends e1{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},h1=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=g1.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function g1(){this._document.hidden===!1&&this.reset()}var _1=RegExp(`[\\[\\]\\.:\\/]`,`g`),v1=`[^\\[\\]\\.:\\/]`,y1=`((?:WC+[\\/:])*)`.replace(`WC`,v1),b1=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,v1),x1=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,v1),S1=RegExp(`^`+y1+`([^\\[\\]:\\/]+)?`+b1+x1+`$`),C1=[`material`,`materials`,`bones`,`map`],w1=class{constructor(e,t,n){let r=n||T1.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},T1=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(_1,``)}static parseTrackName(e){let t=S1.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);C1.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){V(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){H(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){H(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){H(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){H(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){H(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){H(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};T1.Composite=w1,T1.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},T1.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},T1.prototype.GetterByBindingType=[T1.prototype._getValue_direct,T1.prototype._getValue_array,T1.prototype._getValue_arrayElement,T1.prototype._getValue_toArray],T1.prototype.SetterByBindingTypeAndVersioning=[[T1.prototype._setValue_direct,T1.prototype._setValue_direct_setNeedsUpdate,T1.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[T1.prototype._setValue_array,T1.prototype._setValue_array_setNeedsUpdate,T1.prototype._setValue_array_setMatrixWorldNeedsUpdate],[T1.prototype._setValue_arrayElement,T1.prototype._setValue_arrayElement_setNeedsUpdate,T1.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[T1.prototype._setValue_fromArray,T1.prototype._setValue_fromArray_setNeedsUpdate,T1.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function E1(e,t,n,r){let i=e0(r);switch(n){case ra:return e*t;case ca:case la:return e*t/i.components*i.byteLength;case ua:case da:return e*t*2/i.components*i.byteLength;case ia:return e*t*3/i.components*i.byteLength;case aa:case fa:return e*t*4/i.components*i.byteLength;case pa:case ma:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ha:case ga:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case va:case ba:return Math.max(e,16)*Math.max(t,8)/4;case _a:case ya:return Math.max(e,8)*Math.max(t,8)/2;case xa:case Sa:case wa:case Ta:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Ca:case Ea:case eo:case to:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case no:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ro:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case io:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ao:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case oo:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case so:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case co:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case lo:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case uo:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case fo:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case po:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case mo:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ho:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case go:case _o:case vo:return Math.ceil(e/4)*Math.ceil(t/4)*16;case yo:case bo:return Math.ceil(e/4)*Math.ceil(t/4)*8;case xo:case So:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function e0(e){switch(e){case _i:case vi:return{byteLength:1,components:1};case bi:case yi:case wi:return{byteLength:2,components:1};case Ti:case Ei:return{byteLength:2,components:4};case Si:case xi:case Ci:return{byteLength:4,components:1};case ta:case na:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?V(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function t0(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function n0(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var Y={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},X={common:{diffuse:{value:new J(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new K}},envmap:{envMap:{value:null},envMapRotation:{value:new K},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new K}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new K}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new K},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new K},normalScale:{value:new W(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new K},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new K}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new K}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new K}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new J(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new J(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0},uvTransform:{value:new K}},sprite:{diffuse:{value:new J(0xffffff)},opacity:{value:1},center:{value:new W(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}}},r0={basic:{uniforms:vh([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:Y.meshbasic_vert,fragmentShader:Y.meshbasic_frag},lambert:{uniforms:vh([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new J(0)},envMapIntensity:{value:1}}]),vertexShader:Y.meshlambert_vert,fragmentShader:Y.meshlambert_frag},phong:{uniforms:vh([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new J(0)},specular:{value:new J(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Y.meshphong_vert,fragmentShader:Y.meshphong_frag},standard:{uniforms:vh([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new J(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag},toon:{uniforms:vh([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new J(0)}}]),vertexShader:Y.meshtoon_vert,fragmentShader:Y.meshtoon_frag},matcap:{uniforms:vh([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:Y.meshmatcap_vert,fragmentShader:Y.meshmatcap_frag},points:{uniforms:vh([X.points,X.fog]),vertexShader:Y.points_vert,fragmentShader:Y.points_frag},dashed:{uniforms:vh([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Y.linedashed_vert,fragmentShader:Y.linedashed_frag},depth:{uniforms:vh([X.common,X.displacementmap]),vertexShader:Y.depth_vert,fragmentShader:Y.depth_frag},normal:{uniforms:vh([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:Y.meshnormal_vert,fragmentShader:Y.meshnormal_frag},sprite:{uniforms:vh([X.sprite,X.fog]),vertexShader:Y.sprite_vert,fragmentShader:Y.sprite_frag},background:{uniforms:{uvTransform:{value:new K},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Y.background_vert,fragmentShader:Y.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new K}},vertexShader:Y.backgroundCube_vert,fragmentShader:Y.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Y.cube_vert,fragmentShader:Y.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Y.equirect_vert,fragmentShader:Y.equirect_frag},distance:{uniforms:vh([X.common,X.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Y.distance_vert,fragmentShader:Y.distance_frag},shadow:{uniforms:vh([X.lights,X.fog,{color:{value:new J(0)},opacity:{value:1}}]),vertexShader:Y.shadow_vert,fragmentShader:Y.shadow_frag}};r0.physical={uniforms:vh([r0.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new K},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new K},clearcoatNormalScale:{value:new W(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new K},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new K},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new K},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new K},sheen:{value:0},sheenColor:{value:new J(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new K},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new K},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new K},transmissionSamplerSize:{value:new W},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new K},attenuationDistance:{value:0},attenuationColor:{value:new J(0)},specularColor:{value:new J(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new K},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new K},anisotropyVector:{value:new W},anisotropyMap:{value:null},anisotropyMapTransform:{value:new K}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag};var i0={r:0,b:0,g:0},a0=new q,o0=new K;o0.set(-1,0,0,0,1,0,0,0,1);function s0(e,t,n,r,i,a){let o=new J(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(i0,xh(e)),n.buffers.color.setClear(i0.r,i0.g,i0.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new dp(new hh(1,1,1),new Th({name:`BackgroundCubeMaterial`,uniforms:_h(r0.backgroundCube.uniforms),vertexShader:r0.backgroundCube.vertexShader,fragmentShader:r0.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(a0.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(o0),l.material.toneMapped=mc.getTransfer(i.colorSpace)!==cs,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new dp(new gh(2,2),new Th({name:`BackgroundMaterial`,uniforms:_h(r0.background.uniforms),vertexShader:r0.background.vertexShader,fragmentShader:r0.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=mc.getTransfer(i.colorSpace)!==cs,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function c0(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function l0(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function u0(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(V(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&V(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&V(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function d0(e){let t=this,n=null,r=0,i=!1,a=!1,o=new vf,s=new K,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var f0=class extends el{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new dh(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new hh(5,5,5),i=new Th({name:`CubemapFromEquirect`,uniforms:_h(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new dp(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=mi),new p1(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},p0=256,m0=3,h0=20,g0=256,_0=16,v0=3,y0=new G,b0=new J,x0=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new p1(1,10,null),this._boxMesh=new dp(new hh(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=y0}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(b0));let h=new p1(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ev(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(p0,rc(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?p0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=S0(e,!1,!1),n=Math.log2(e)-m0;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=S0(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=tv()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ev()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=w0(),this._integrationMaterial=T0());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/_0);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-v0)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(g0*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=E0());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function S0(e,t,n){return new f0(e,{minFilter:gi,generateMipmaps:t,type:wi,colorSpace:os,depthBuffer:n})}function C0(e,t,n){return new Th({name:e,uniforms:t,vertexShader:Y.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function w0(){return C0(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${g0}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function T0(){return C0(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_0}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function E0(){return C0(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${h0}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function ev(){return C0(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function tv(){return C0(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function nv(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new f0(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new x0(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new x0(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function rv(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ys(`WebGLRenderer: `+e+` extension not supported.`),t}}}function iv(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Cd:Sd)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function av(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function ov(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:H(`WebGLInfo: Unknown draw mode:`,r)}}}}function sv(e,t,n){let r=new WeakMap,i=new Tc;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new tl(h,p,m,u);g.type=Ci,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new W(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function cv(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var lv={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function uv(e,t,n,r,i,a){let o=new el(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new uf;u.setAttribute(`position`,new wd([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new wd([0,2,0,0,2,0],2));let d=new Eh({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new dp(u,d),p=new a1(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new el(t,n,{type:wi,depthBuffer:!1,stencilBuffer:!1}),c=new el(t,n,{type:wi,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new fh(t,n),a===!0&&(l.format=sa,l.type=ea)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},mc.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=lv[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var dv=new wc,fv=new fh(1,1),pv=new ph(1),mv=new tl,hv=new nl,gv=new dh,_v=[],vv=[],yv=new Float32Array(16),bv=new Float32Array(9),xv=new Float32Array(4);function Sv(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=_v[i];if(a===void 0&&(a=new Float32Array(i),_v[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Cv(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function wv(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Tv(e,t){let n=vv[t];n===void 0&&(n=new Int32Array(t),vv[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Ev(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ey(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Cv(n,t))return;e.uniform2fv(this.addr,t),wv(n,t)}}function ty(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Cv(n,t))return;e.uniform3fv(this.addr,t),wv(n,t)}}function ny(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Cv(n,t))return;e.uniform4fv(this.addr,t),wv(n,t)}}function ry(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Cv(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),wv(n,t)}else{if(Cv(n,r))return;xv.set(r),e.uniformMatrix2fv(this.addr,!1,xv),wv(n,r)}}function iy(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Cv(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),wv(n,t)}else{if(Cv(n,r))return;bv.set(r),e.uniformMatrix3fv(this.addr,!1,bv),wv(n,r)}}function ay(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Cv(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),wv(n,t)}else{if(Cv(n,r))return;yv.set(r),e.uniformMatrix4fv(this.addr,!1,yv),wv(n,r)}}function oy(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function sy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Cv(n,t))return;e.uniform2iv(this.addr,t),wv(n,t)}}function cy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Cv(n,t))return;e.uniform3iv(this.addr,t),wv(n,t)}}function ly(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Cv(n,t))return;e.uniform4iv(this.addr,t),wv(n,t)}}function uy(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function dy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Cv(n,t))return;e.uniform2uiv(this.addr,t),wv(n,t)}}function fy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Cv(n,t))return;e.uniform3uiv(this.addr,t),wv(n,t)}}function py(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Cv(n,t))return;e.uniform4uiv(this.addr,t),wv(n,t)}}function my(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function hy(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?my(fv):dv,n.setTexture2D(t||a,i)}function gy(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||hv,i)}function _y(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?my(pv):gv,n.setTextureCube(t||a,i)}function vy(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||mv,i)}function yy(e){switch(e){case 5126:return Ev;case 35664:return ey;case 35665:return ty;case 35666:return ny;case 35674:return ry;case 35675:return iy;case 35676:return ay;case 5124:case 35670:return oy;case 35667:case 35671:return sy;case 35668:case 35672:return cy;case 35669:case 35673:return ly;case 5125:return uy;case 36294:return dy;case 36295:return fy;case 36296:return py;case 35678:case 36198:case 36298:case 36306:case 35682:return hy;case 35679:case 36299:case 36307:return gy;case 35680:case 36300:case 36308:case 36293:return _y;case 36289:case 36303:case 36311:case 36292:return vy}}function by(e,t){e.uniform1fv(this.addr,t)}function xy(e,t){let n=Sv(t,this.size,2);e.uniform2fv(this.addr,n)}function Sy(e,t){let n=Sv(t,this.size,3);e.uniform3fv(this.addr,n)}function Cy(e,t){let n=Sv(t,this.size,4);e.uniform4fv(this.addr,n)}function wy(e,t){let n=Sv(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Ty(e,t){let n=Sv(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Ey(e,t){let n=Sv(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function e2(e,t){e.uniform1iv(this.addr,t)}function t2(e,t){e.uniform2iv(this.addr,t)}function n2(e,t){e.uniform3iv(this.addr,t)}function r2(e,t){e.uniform4iv(this.addr,t)}function i2(e,t){e.uniform1uiv(this.addr,t)}function a2(e,t){e.uniform2uiv(this.addr,t)}function o2(e,t){e.uniform3uiv(this.addr,t)}function s2(e,t){e.uniform4uiv(this.addr,t)}function c2(e,t,n){let r=this.cache,i=t.length,a=Tv(n,i),o;Cv(r,a)||(e.uniform1iv(this.addr,a),wv(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?my(fv):dv;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function l2(e,t,n){let r=this.cache,i=t.length,a=Tv(n,i);Cv(r,a)||(e.uniform1iv(this.addr,a),wv(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||hv,a[e])}function u2(e,t,n){let r=this.cache,i=t.length,a=Tv(n,i),o;Cv(r,a)||(e.uniform1iv(this.addr,a),wv(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?my(pv):gv;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function d2(e,t,n){let r=this.cache,i=t.length,a=Tv(n,i);Cv(r,a)||(e.uniform1iv(this.addr,a),wv(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||mv,a[e])}function f2(e){switch(e){case 5126:return by;case 35664:return xy;case 35665:return Sy;case 35666:return Cy;case 35674:return wy;case 35675:return Ty;case 35676:return Ey;case 5124:case 35670:return e2;case 35667:case 35671:return t2;case 35668:case 35672:return n2;case 35669:case 35673:return r2;case 5125:return i2;case 36294:return a2;case 36295:return o2;case 36296:return s2;case 35678:case 36198:case 36298:case 36306:case 35682:return c2;case 35679:case 36299:case 36307:return l2;case 35680:case 36300:case 36308:case 36293:return u2;case 36289:case 36303:case 36311:case 36292:return d2}}var p2=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=yy(t.type)}},m2=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=f2(t.type)}},h2=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},g2=/(\w+)(\])?(\[|\.)?/g;function _2(e,t){e.seq.push(t),e.map[t.id]=t}function v2(e,t,n){let r=e.name,i=r.length;for(g2.lastIndex=0;;){let a=g2.exec(r),o=g2.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){_2(n,l===void 0?new p2(s,e,t):new m2(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new h2(s),_2(n,e)),n=e}}}var y2=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);v2(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function b2(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var x2=37297,S2=0;function C2(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var w2=new K;function T2(e){mc._getMatrix(w2,mc.workingColorSpace,e);let t=`mat3( ${w2.elements.map(e=>e.toFixed(4))} )`;switch(mc.getTransfer(e)){case ss:return[t,`LinearTransferOETF`];case cs:return[t,`sRGBTransferOETF`];default:return V(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function E2(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+C2(e.getShaderSource(t),r)}return i}var e4={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},t4=new G;function n4(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function r4(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function i4(e){return e!==``}function a4(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function o4(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var s4=/^[ \t]*#include +<([\w\d./]+)>/gm;function c4(e){return e.replace(s4,l4)}function l4(e,t){let n=Y[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return c4(n)}var u4=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function d4(e){return e.replace(u4,f4)}function f4(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function p4(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var m4={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},h4={302:`ENVMAP_MODE_REFRACTION`},g4={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function _4(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return m4[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:h4[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:g4[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(i4).join(`
`),p=n4(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(i4).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(i4).join(`
`)).length>0&&(g+=`
`)):(h=[p4(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(i4).join(`
`),g=[p4(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Y.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=e4[t];return n===void 0?(V(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Y.colorspace_pars_fragment,function(e,t){let n=T2(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(mc.getLuminanceCoefficients(t4),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${t4.x.toFixed(4)}, ${t4.y.toFixed(4)}, ${t4.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(i4).join(`
`)),o=c4(o),o=a4(o,n),o=o4(o,n),s=c4(s),s=a4(s,n),s=o4(s,n),o=d4(o),s=d4(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=b2(i,i.VERTEX_SHADER,v),x=b2(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=E2(i,b,`vertex`),n=E2(i,x,`fragment`);H(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):V(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new y2(i,m),w=r4(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,x2)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=S2++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var v4=0,y4=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new b4(e),t.set(e,n)),n}},b4=class{constructor(e){this.id=v4++,this.code=e,this.usedTimes=0}};function x4(e,t,n,r,i,a){let o=new pl,s=new y4,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&V(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=r0[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,ie=!!x,ae=ie&&x.isPMREMTexture===!0,oe=!!i.aoMap,se=!!i.lightMap,ce=!!i.bumpMap&&i.wireframe===!1,le=!!i.normalMap,ue=!!i.displacementMap,de=!!i.emissiveMap,fe=!!i.metalnessMap,pe=!!i.roughnessMap,me=i.anisotropy>0,he=i.clearcoat>0,ge=i.diffuseRoughness>0,_e=i.dispersion>0,ve=i.retroreflectivity>0,ye=i.iridescence>0,N=i.sheen>0,be=i.transmission>0,xe=me&&!!i.anisotropyMap,Se=he&&!!i.clearcoatMap,Ce=he&&!!i.clearcoatNormalMap,we=he&&!!i.clearcoatRoughnessMap,P=ge&&!!i.diffuseRoughnessMap,Te=ye&&!!i.iridescenceMap,Ee=ye&&!!i.iridescenceThicknessMap,et=N&&!!i.sheenColorMap,F=N&&!!i.sheenRoughnessMap,tt=!!i.specularMap,I=!!i.specularColorMap,L=!!i.specularIntensityMap,nt=be&&!!i.transmissionMap,rt=be&&!!i.thicknessMap,it=!!i.gradientMap,at=!!i.alphaMap,ot=i.alphaTest>0,st=!!i.alphaHash,ct=!!i.extensions,lt=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(lt=e.toneMapping);let ut=ae?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,dt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:mc.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&x.mapping,envMapPMREM:ae,envMapMaxLod:ae?ut.length-1:null,envMapSize:ae?ut[0].width:null,aoMap:oe,lightMap:se,bumpMap:ce,normalMap:le,displacementMap:ue,emissiveMap:de,normalMapObjectSpace:le&&i.normalMapType===1,normalMapTangentSpace:le&&i.normalMapType===0,packedNormalMap:le&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:fe,roughnessMap:pe,anisotropy:me,anisotropyMap:xe,clearcoat:he,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:we,diffuseRoughness:ge,diffuseRoughnessMap:P,dispersion:_e,retroreflection:ve,iridescence:ye,iridescenceMap:Te,iridescenceThicknessMap:Ee,sheen:N,sheenColorMap:et,sheenRoughnessMap:F,specularMap:tt,specularColorMap:I,specularIntensityMap:L,transmission:be,transmissionMap:nt,thicknessMap:rt,gradientMap:it,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:at,alphaTest:ot,alphaHash:st,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:oe&&p(i.aoMap.channel),lightMapUv:se&&p(i.lightMap.channel),bumpMapUv:ce&&p(i.bumpMap.channel),normalMapUv:le&&p(i.normalMap.channel),displacementMapUv:ue&&p(i.displacementMap.channel),emissiveMapUv:de&&p(i.emissiveMap.channel),metalnessMapUv:fe&&p(i.metalnessMap.channel),roughnessMapUv:pe&&p(i.roughnessMap.channel),anisotropyMapUv:xe&&p(i.anisotropyMap.channel),clearcoatMapUv:Se&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:P&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Te&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:et&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:F&&p(i.sheenRoughnessMap.channel),specularMapUv:tt&&p(i.specularMap.channel),specularColorMapUv:I&&p(i.specularColorMap.channel),specularIntensityMapUv:L&&p(i.specularIntensityMap.channel),transmissionMapUv:nt&&p(i.transmissionMap.channel),thicknessMapUv:rt&&p(i.thicknessMap.channel),alphaMapUv:at&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(le||me),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||at),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&le===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:lt,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&mc.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:de&&i.emissiveMap.isVideoTexture===!0&&mc.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ct&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ct&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return dt.vertexUv1s=c.has(1),dt.vertexUv2s=c.has(2),dt.vertexUv3s=c.has(3),c.clear(),dt},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(m(n,t),h(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=r0[t];n=Sh.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new _4(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function S4(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function C4(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function w4(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function T4(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||C4),r.length>1&&r.sort(t||w4),i.length>1&&i.sort(t||w4)}}}function E4(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new T4,e.set(t,[i])):n>=r.length?(i=new T4,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function e3(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new G,color:new J};break;case`SpotLight`:n={position:new G,direction:new G,color:new J,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new G,color:new J,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new G,skyColor:new J,groundColor:new J};break;case`RectAreaLight`:n={color:new J,position:new G,halfWidth:new G,halfHeight:new G}}return e[t.id]=n,n}}}function t3(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var n3=0;function r3(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function i3(e){let t=new e3,n=t3(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new G);let i=new G,a=new q,o=new q;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(r3);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=X.LTC_FLOAT_1,r.rectAreaLTC2=X.LTC_FLOAT_2):(r.rectAreaLTC1=X.LTC_HALF_1,r.rectAreaLTC2=X.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=n3++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function a3(e){let t=new i3(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function o3(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new a3(e),t.set(n,[a])):r>=i.length?(a=new a3(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var s3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,c3=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,l3=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],u3=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],d3=new q,f3=new G,p3=new G;function m3(e,t,n){let r=new mm,i=new W,a=new W,o=new Tc,s=new rg,c=new ig,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new Th({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new W},radius:{value:4}},vertexShader:s3,fragmentShader:c3}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new uf;m.setAttribute(`position`,new xd(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new dp(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(V(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){V(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){V(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new el(i.x,i.y,{format:ua,type:wi,minFilter:mi,magFilter:mi,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new fh(i.x,i.y,Ci),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=oa,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=di,d.map.depthTexture.magFilter=di}else l.isPointLight?(d.map=new f0(i.x),d.map.depthTexture=new ph(i.x,Si)):(d.map=new el(i.x,i.y),d.map.depthTexture=new fh(i.x,i.y,Si)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=oa,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=mi,d.map.depthTexture.magFilter=mi):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=di,d.map.depthTexture.magFilter=di);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),f3.setFromMatrixPosition(l.matrixWorld),e.position.copy(f3),p3.copy(e.position),p3.add(l3[t]),e.up.copy(u3[t]),e.lookAt(p3),e.updateMatrixWorld(),n.makeTranslation(-f3.x,-f3.y,-f3.z),d3.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(d3,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new el(i.x,i.y,{format:ua,type:wi}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function h3(e,t){let n=new function(){let t=!1,n=new Tc,r=null,i=new Tc(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=xs[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new J(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,te={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new Tc().fromArray(ne),ae=new Tc().fromArray(re);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ce(e.DEPTH_TEST),r.setFunc(3),pe(!1),me(1),ce(e.CULL_FACE),fe(0);function ce(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function le(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(le(e.BLEND),p=!1);else if(p===!1&&(ce(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:H(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:H(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:H(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:H(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ue[n],ue[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function pe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function me(t){t===0?le(e.CULL_FACE):(ce(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function he(t,n,i){t?(ce(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):le(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ce,disable:le,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:fe,setMaterial:function(t,a){t.side===2?le(e.CULL_FACE):ce(e.CULL_FACE);let o=t.side===1;a&&(o=!o),pe(o),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),he(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:pe,setCullFace:me,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:he,setScissorTest:function(t){t?ce(e.SCISSOR_TEST):le(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=te[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,te={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new J(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ie.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function g3(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new W,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):ms(`canvas`)}function v(e,t,n){let r=1,i=xe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),V(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&V(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];V(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||V(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ss:mc.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,V(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),M(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ee(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function ee(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function M(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let te=0;function ne(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function re(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)V(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)V(`WebGLRenderer: Texture marked for update but image is incomplete`);else{fe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ie(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?pe(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ae={[ci]:e.REPEAT,[li]:e.CLAMP_TO_EDGE,[ui]:e.MIRRORED_REPEAT},oe={[di]:e.NEAREST,[fi]:e.NEAREST_MIPMAP_NEAREST,[pi]:e.NEAREST_MIPMAP_LINEAR,[mi]:e.LINEAR,[hi]:e.LINEAR_MIPMAP_NEAREST,[gi]:e.LINEAR_MIPMAP_LINEAR},se={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ce(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&V(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ae[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ae[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ae[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,oe[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,oe[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,se[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function le(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=ne(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ee(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ue(e,t,n){return Math.floor(Math.floor(e/n)/t)}function de(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ue(n.start,r.width,4),c=ue(t.start,r.width,4);n.start<=i+1&&a===c&&ue(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function fe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=le(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=mc.getPrimaries(mc.workingColorSpace),r=o.colorSpace===``?null:mc.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=be(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);ce(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===sa,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&de(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=E1(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=E1(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=xe(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=xe(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function pe(t,o,s){if(o.image.length!==6)return;let c=le(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=mc.getPrimaries(mc.workingColorSpace),r=o.colorSpace===``?null:mc.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=be(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(ce(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===sa,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=xe(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function me(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),N(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ye(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function he(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;N(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);N(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ge(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ie(i.depthTexture,0):re(i.depthTexture,0);let u=c.__webglTexture,d=ye(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)N(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)N(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function _e(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ge(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ge(i.__webglFramebuffer[0],t,0):ge(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),he(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),he(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ve=[];function ye(e){return Math.min(i.maxSamples,e.samples)}function N(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function be(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(mc.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&V(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):H(`WebGLTextures: Unsupported texture color space:`,n)),t}function xe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=te;return e>=i.maxTextures&&V(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),te+=1,e},this.resetTextureUnits=function(){te=0},this.getTextureUnits=function(){return te},this.setTextureUnits=function(e){te=e},this.setTexture2D=re,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ie,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&me(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&_e(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&N(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ye(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),he(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ce(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)me(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else me(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ce(c,a),me(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ce(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)me(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else me(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&_e(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(N(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ve.length=0,ve.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ve.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ve))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=me,this.useMultisampledRTT=N,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function _3(e,t){return{convert:function(n,r=``){let i,a=mc.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var v3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,y3=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,b3=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new mh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Th({vertexShader:v3,fragmentShader:y3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new dp(new gh(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},x3=class extends Ss{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new b3,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new W,C=null,w=null,T=new e1;T.viewport=new Tc;let E=new e1;E.viewport=new Tc;let D=[T,E],O=new m1,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new au,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new au,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new au,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?sa:oa,a=_.stencil?ea:Si);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new el(d.textureWidth,d.textureHeight,{format:aa,type:_i,depthTexture:new fh(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new el(f.framebufferWidth,f.framebufferHeight,{format:aa,type:_i,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ie.setContext(r),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;te(O,i);for(let e=0;e<a.length;e++)te(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),ne(e,O,i)};function ne(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Es*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let re=null,ie=new t0;ie.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new e1,o.layers.enable(n),o.viewport=new Tc,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new mh,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}re&&re(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){re=e},this.dispose=function(){}}},S3=new q,C3=new K;C3.set(-1,0,0,0,1,0,0,0,1);function w3(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(S3.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(C3),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,xh(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function T3(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?V(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):V(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var E3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),e6=null;function t6(){return e6===null&&(e6=new Tp(E3,16,16,ua,wi),e6.name=`DFG_LUT`,e6.minFilter=mi,e6.magFilter=mi,e6.wrapS=li,e6.wrapT=li,e6.generateMipmaps=!1,e6.needsUpdate=!0),e6}var n6=class{constructor(e={}){let{canvas:t=hs(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=_i}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([fa,da,la]),g=new Set([_i,Si,bi,ea,Ti,Ei]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=as;let j=0,ee=0,M=null,te=-1,ne=null,re=new Tc,ie=new Tc,ae=null,oe=new J(0),se=0,ce=t.width,le=t.height,ue=1,de=null,fe=null,pe=new Tc(0,0,ce,le),me=new Tc(0,0,ce,le),he=!1,ge=new mm,_e=new gm,ve=!1,ye=!1,N=new q,be=new G,xe=new Tc,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ce=!1;function we(){return M===null?ue:1}let P=n;function Te(e,n){return t.getContext(e,n)}let Ee,et,F,tt,I,L,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt,mt,ht,gt,_t,R;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,bt,!1),t.addEventListener(`webglcontextrestored`,xt,!1),t.addEventListener(`webglcontextcreationerror`,St,!1),P===null){let t=`webgl2`;if((P=Te(t,e))===null)throw Te(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}vt()}catch(e){throw t.removeEventListener(`webglcontextlost`,bt,!1),t.removeEventListener(`webglcontextrestored`,xt,!1),t.removeEventListener(`webglcontextcreationerror`,St,!1),H(`WebGLRenderer: `+e.message),e}function vt(){Ee=new rv(P),Ee.init(),gt=new _3(P,Ee),et=new u0(P,Ee,e,gt),F=new h3(P,Ee),et.reversedDepthBuffer&&d&&F.buffers.depth.setReversed(!0),O=P.createFramebuffer(),k=P.createFramebuffer(),A=P.createFramebuffer(),tt=new ov(P),I=new S4,L=new g3(P,Ee,F,I,et,gt,tt),nt=new nv(T),rt=new n0(P),_t=new c0(P,rt),it=new iv(P,rt,tt,_t),at=new cv(P,it,rt,_t,tt),pt=new sv(P,et,L),ut=new d0(I),ot=new x4(T,nt,Ee,et,_t,ut),st=new w3(T,I),ct=new E4,lt=new o3(Ee),ft=new s0(T,nt,F,at,p,s),dt=new m3(T,at,et),R=new T3(P,tt,et,F),mt=new l0(P,Ee,tt),ht=new av(P,Ee,tt),tt.programs=ot.programs,T.capabilities=et,T.extensions=Ee,T.properties=I,T.renderLists=ct,T.shadowMap=dt,T.state=F,T.info=tt}m!==1009&&(w=new uv(m,t.width,t.height,o,r,i));let yt=new x3(T,P);this.xr=yt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=Ee.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ee.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(e){e!==void 0&&(ue=e,this.setSize(ce,le,!1))},this.getSize=function(e){return e.set(ce,le)},this.setSize=function(e,n,r=!0){yt.isPresenting?V(`WebGLRenderer: Can't change size while VR device is presenting.`):(ce=e,le=n,t.width=Math.floor(e*ue),t.height=Math.floor(n*ue),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ce*ue,le*ue).floor()},this.setDrawingBufferSize=function(e,n,r){ce=e,le=n,ue=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)H(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){V(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(re)},this.getViewport=function(e){return e.copy(pe)},this.setViewport=function(e,t,n,r){e.isVector4?pe.set(e.x,e.y,e.z,e.w):pe.set(e,t,n,r),F.viewport(re.copy(pe).multiplyScalar(we()).round())},this.getScissor=function(e){return e.copy(me)},this.setScissor=function(e,t,n,r){e.isVector4?me.set(e.x,e.y,e.z,e.w):me.set(e,t,n,r),F.scissor(ie.copy(me).multiplyScalar(we()).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(e){F.setScissorTest(he=e)},this.setOpaqueSort=function(e){de=e},this.setTransparentSort=function(e){fe=e},this.getClearColor=function(e){return e.copy(ft.getClearColor())},this.setClearColor=function(){ft.setClearColor(...arguments)},this.getClearAlpha=function(){return ft.getClearAlpha()},this.setClearAlpha=function(){ft.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=ft.getClearColor(),r=ft.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,P.clearBufferuiv(P.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,P.clearBufferiv(P.COLOR,0,v))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,bt,!1),t.removeEventListener(`webglcontextrestored`,xt,!1),t.removeEventListener(`webglcontextcreationerror`,St,!1),ft.dispose(),ct.dispose(),lt.dispose(),L.dispose(),I.dispose(),nt.dispose(),at.dispose(),it.dispose(),_t.dispose(),R.dispose(),ot.dispose(),yt.dispose(),yt.removeEventListener(`sessionstart`,Et),yt.removeEventListener(`sessionend`,en),tn.stop()};function bt(e){e.preventDefault(),_s(`WebGLRenderer: Context Lost.`),E=!0}function xt(){_s(`WebGLRenderer: Context Restored.`),E=!1;let e=tt.autoReset,t=dt.enabled,n=dt.autoUpdate,r=dt.needsUpdate,i=dt.type;vt(),tt.autoReset=e,dt.enabled=t,dt.autoUpdate=n,dt.needsUpdate=r,dt.type=i}function St(e){H(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Ct(e){let t=e.target;t.removeEventListener(`dispose`,Ct),function(e){(function(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){ot.releaseProgram(e)}),e.isShaderMaterial&&ot.releaseShaderCache(e))})(e),I.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Se);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=pn(e,t,n,r,i);F.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=it.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;_t.setup(i,r,s,n,c);let h,g=mt;if(c!==null&&(h=rt.get(c),(g=ht).setIndex(h)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*we()),g.setMode(P.LINES)):g.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*we()),i.isLineSegments?g.setMode(P.LINES):i.isLineLoop?g.setMode(P.LINE_LOOP):g.setMode(P.LINE_STRIP)}else i.isPoints?g.setMode(P.POINTS):i.isSprite&&g.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(Ee.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?rt.get(c).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function wt(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),ve===!0&&ut.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,ln(e,t,r),e.side=0,e.needsUpdate=!0,ln(e,t,r),e.side=2):ln(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=lt.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),ye=this.localClippingEnabled,(ve=ut.init(this.clippingPlanes,ye))===!0&&ut.setGlobalState(this.clippingPlanes,t),D!==null&&dt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];wt(o,n,t,e),r.add(o)}else wt(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=I.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ee.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let Tt=null;function Et(){tn.stop()}function en(){tn.start()}let tn=new t0;tn.setAnimationLoop(function(e){Tt&&Tt(e)}),typeof self<`u`&&tn.setContext(self),this.setAnimationLoop=function(e){Tt=e,yt.setAnimationLoop(e),e===null?tn.stop():tn.start()},yt.addEventListener(`sessionstart`,Et),yt.addEventListener(`sessionend`,en),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){H(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=yt.enabled===!0&&yt.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(t),t=yt.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=lt.get(e,C.length),x.init(t),x.state.textureUnits=L.getTextureUnits(),C.push(x),N.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?_e.setFromArrayCamera(t):ge.setFromProjectionMatrix(N,ds,t.reversedDepth),ye=this.localClippingEnabled,ve=ut.init(this.clippingPlanes,ye),b=ct.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,yt.enabled===!0&&yt.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&nn(e,t,-1/0,T.sortObjects)}nn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(de,fe),(Ce=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1)&&ft.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),ve===!0&&ut.beginShadows();let i=x.state.shadowsArray;if(dt.render(i,e,t),ve===!0&&ut.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)an(n,r,e,i[t]);Ce&&ft.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];rn(b,e,n,n.viewport)}}else r.length>0&&an(n,r,e,t),Ce&&ft.render(e),rn(b,e,t)}M!==null&&ee===0&&(L.updateMultisampleRenderTarget(M),L.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),_t.resetDefaultState(),te=-1,ne=null,C.pop(),C.length>0?(x=C[C.length-1],L.setTextureUnits(x.state.textureUnits),ve===!0&&ut.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function nn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?_e:ge;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&xe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(N);let i=at.update(e),a=e.material;a.visible&&b.push(e,i,a,n,xe.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?_e:ge;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=at.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),xe.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),xe.copy(e.boundingSphere.center)),xe.applyMatrix4(e.matrixWorld).applyMatrix4(N)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,xe.z,s,t)}}else a.visible&&b.push(e,i,a,n,xe.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)nn(i[e],t,n,r)}function rn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),ve===!0&&ut.setGlobalState(T.clippingPlanes,n),r&&F.viewport(re.copy(r)),i.length>0&&on(i,t,n),a.length>0&&on(a,t,n),o.length>0&&on(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function an(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Ee.has(`EXT_color_buffer_half_float`)||Ee.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new el(1,1,{generateMipmaps:!0,type:e?wi:_i,minFilter:gi,samples:Math.max(4,et.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mc.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||re;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(oe),(se=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),Ce&&ft.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),ve===!0&&ut.setGlobalState(T.clippingPlanes,r),on(e,n,r),L.updateMultisampleRenderTarget(a),L.updateRenderTargetMipmap(a),Ee.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,sn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(L.updateMultisampleRenderTarget(a),L.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(oe,se),d!==void 0&&(r.viewport=d),T.toneMapping=u}function on(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&sn(o,t,n,s,l,c)}}function sn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function cn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function ln(e,t,n){t.isScene!==!0&&(t=Se);let r=I.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=ot.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=ot.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=nt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Ct),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return fn(e,s),d}else s.uniforms=ot.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=ot.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=ut.uniform),fn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=cn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function un(e,t,n,r,i){let a=I.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=ln(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function dn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=y2.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function fn(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function pn(e,t,n,r,i){t.isScene!==!0&&(t=Se),L.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:mc.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=nt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=I.get(r),b=x.state.lights;if(ve===!0&&(ye===!0||e!==ne)){let t=e===ne&&r.id===te;ut.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==ut.numPlanes||v.numIntersection!==ut.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===cn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?un(r,t,i,s,h):ln(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(F.useProgram(w.program)&&(k=O=E=!0),r.id!==te&&(te=r.id,O=!0),E||ne!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(P,`projectionMatrix`,e.projectionMatrix),A.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(P,be.setFromMatrixPosition(e.matrixWorld)),et.logarithmicDepthBuffer&&A.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),ne!==e&&(ne=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(P,`sunShadowMap`,b.state.sunShadowMap,L),b.state.directionalShadowMap.length>0&&A.setValue(P,`directionalShadowMap`,b.state.directionalShadowMap,L),b.state.spotShadowMap.length>0&&A.setValue(P,`spotShadowMap`,b.state.spotShadowMap,L),b.state.pointShadowMap.length>0&&A.setValue(P,`pointShadowMap`,b.state.pointShadowMap,L)),i.isSkinnedMesh){A.setOptional(P,i,`bindMatrix`),A.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(P,`boneTexture`,e.boneTexture,L))}i.isBatchedMesh&&(A.setOptional(P,i,`batchingTexture`),A.setValue(P,`batchingTexture`,i._matricesTexture,L),A.setOptional(P,i,`batchingIdTexture`),A.setValue(P,`batchingIdTexture`,i._indirectTexture,L),A.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(P,`batchingColorTexture`,i._colorsTexture,L));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&pt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=t6()),O){if(A.setValue(P,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&mn(j,k),a&&r.fog===!0&&st.refreshFogUniforms(j,a),st.refreshMaterialUniforms(j,r,ue,le,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}y2.upload(P,dn(v),j,L)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(y2.upload(P,dn(v),j,L),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(P,`center`,i.center),A.setValue(P,`modelViewMatrix`,i.modelViewMatrix),A.setValue(P,`normalMatrix`,i.normalMatrix),A.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];R.update(n,w),R.bind(n,w)}}return w}function mn(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=I.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest,F.viewport(re),F.scissor(ie),F.setScissorTest(ae),te=-1;return}if(o.__webglFramebuffer===void 0)L.setupRenderTarget(e);else if(o.__hasExternalTextures)L.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);L.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&L.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest}else re.copy(pe).multiplyScalar(ue).floor(),ie.copy(me).multiplyScalar(ue).floor(),ae=he;if(n!==0&&(r=O),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(re),F.scissor(ie),F.setScissorTest(ae),i){let r=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=I.get(e.textures[t]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}te=-1};function hn(e){let t=I.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=et.textureFormatReadable(e.format),t.__typeReadable=et.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){F.bindFramebuffer(P.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=hn(o);if(u.__formatReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,gt.convert(c),gt.convert(l),a)}finally{let e=M===null?null:I.get(M).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){F.bindFramebuffer(P.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let d=hn(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,gt.convert(l),gt.convert(u),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);let p=M===null?null:I.get(M).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,p);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await bs(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(f),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;L.setTexture2D(e,0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=gt.convert(t.format),_=gt.convert(t.type),v;t.isData3DTexture?(L.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(L.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(L.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,k),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&L.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?L.setTextureCube(e,0):e.isData3DTexture?L.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?L.setTexture2DArray(e,0):L.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,F.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ds}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mc._getDrawingBufferColorSpace(e),t.unpackColorSpace=mc._getUnpackColorSpace()}},r6=[[.86,.51,46,.5],[.62,.78,27,.28],[.98,-.17,15,.14],[.3,.95,8.5,.08]],i6=e=>new J(e),a6={1:`#93a271`,2:`#7a9168`,3:`#5c7d62`,4:`#4e6d55`,5:`#97a381`,6:`#cfc5aa`,7:`#9dab82`,8:`#b5b1a6`,9:`#dad1ba`,10:`#98a77c`},o6={1:`#344345`,2:`#a1967f`,3:`#6d8f88`,4:`#7d9488`,5:`#627a66`,6:`#5d99a0`,7:`#8aa39d`,8:`#1f5a78`,9:`#4fb0b6`,10:`#948b78`,11:`#5f8390`},s6={day:{sky:`#e3ebe8`,ground:`#aeb3a4`,sun:`#fff8ec`,sunI:2.2,hemiI:2.05,dir:[-.55,1,.28],fog:`#cfdcd8`,tint:[1,1,1],night:0},dawn:{sky:`#e6e3dc`,ground:`#8d948a`,sun:`#ffe6c8`,sunI:2.1,hemiI:1.7,dir:[-.9,.62,.1],fog:`#dcdedb`,tint:[1,.985,.95],night:0},fogm:{sky:`#dfe5e3`,ground:`#a4aca6`,sun:`#f3f1ea`,sunI:1,hemiI:2.35,dir:[-.5,1,.3],fog:`#d4dcda`,tint:[.98,1,1],night:0},night:{sky:`#5b7788`,ground:`#223036`,sun:`#a9c4d8`,sunI:1.15,hemiI:1.2,dir:[.5,1,.35],fog:`#101d24`,tint:[.62,.78,.9],night:1},storm:{sky:`#8fa3aa`,ground:`#4a585c`,sun:`#d7e0e2`,sunI:1.9,hemiI:1.25,dir:[-.75,.7,-.35],fog:`#6f8389`,tint:[.86,.95,.98],night:.25}},c6={uTime:{value:0},uFocus:{value:new G},uFog:{value:new W(400,900)},uFogC:{value:i6(`#cfdcd8`)},uFogA:{value:1},uSL:{value:new Tc(0,0,0,0)},uSLr:{value:6},uTint:{value:new G(1,1,1)}},l6=`uniform vec3 uFocus; uniform vec2 uFog; uniform vec3 uFogC; uniform float uFogA; uniform vec4 uSL; uniform float uSLr; uniform vec3 uTint; varying vec3 vW;
float fh(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float fn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(fh(i),fh(i+vec2(1,0)),f.x),mix(fh(i+vec2(0,1)),fh(i+vec2(1,1)),f.x),f.y); }
vec3 grade(vec3 c){ c*=uTint; float d=distance(vW.xz,uSL.xy); float l=uSL.w*(1.-smoothstep(uSLr*.86,uSLr,d)); c=mix(c,c*3.2+vec3(.045,.06,.06),l); float wisp=(fn(vW.xz*.035)+fn(vW.xz*.09+4.)*.5-.75)*(uFog.y-uFog.x)*.75; float f=smoothstep(uFog.x,uFog.y,length(vW.xz-uFocus.xz)+wisp)*uFogA; return mix(c,uFogC,f); }`;function u6(e){return e.onBeforeCompile=e=>{Object.assign(e.uniforms,c6),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vW;`).replace(`#include <project_vertex>`,`#include <project_vertex>
      vec4 w_=vec4(transformed,1.);
#ifdef USE_INSTANCING
 w_=instanceMatrix*w_;
#endif
 vW=(modelMatrix*w_).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
`+l6).replace(`#include <opaque_fragment>`,`#include <opaque_fragment>
 gl_FragColor.rgb=grade(gl_FragColor.rgb);`)},e}var d6=u6(new ng({vertexColors:!0,side:2})),f6=r6.map(([e,t,n,r])=>`g(vec2(${e.toFixed(3)},${t.toFixed(3)}),${n.toFixed(2)},${r.toFixed(3)},p,o,n);`).join(`
`);function p6({sdf:e,tint:t,origin:n,size:r,amp:i,sun:a,sunC:o,hemi:s,foamC:c=`#f4f7f2`}){return new Th({transparent:!0,uniforms:{...c6,uS:{value:e},uT:{value:t},uO:{value:n},uSize:{value:r},uAmp:{value:i},uSun:{value:a},uSunC:{value:o},uHemi:{value:s},uFoam:{value:i6(c)},uRain:{value:0}},vertexShader:`uniform float uTime,uAmp,uSize; uniform vec2 uO; uniform sampler2D uS; varying vec3 vW,vN; varying float vH;
    void g(vec2 d,float L,float a,vec2 p,inout vec3 o,inout vec3 n){ float k=6.28318/L,w=sqrt(9.81*k),f=k*dot(d,p)-w*uTime,A=uAmp*a; o+=vec3(d.x*A*.7*cos(f),A*sin(f),d.y*A*.7*cos(f)); n+=vec3(-d.x*k*A*cos(f),0.,-d.y*k*A*cos(f)); }
    void main(){ vec4 w=modelMatrix*vec4(position,1.); vec2 p=w.xz; vec3 o=vec3(0.),n=vec3(0.,1.,0.); ${f6}
      float s=texture2D(uS,(p-uO)/uSize).r; float m=smoothstep(0.,40.,s); w.xyz+=o*m; n=normalize(mix(vec3(0.,1.,0.),n,m)); vW=w.xyz; vN=n; vH=o.y*m; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`uniform sampler2D uS,uT; uniform vec2 uO; uniform float uSize,uTime,uAmp,uRain; uniform vec3 uSun,uSunC,uHemi,uFoam; varying vec3 vN; varying float vH; ${l6}
    float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
    float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
    float fb(vec2 p){ return vn(p)*.55+vn(p*2.1+7.)*.3+vn(p*4.3+3.)*.15; }
    void main(){ vec2 uv=(vW.xz-uO)/uSize; float s=texture2D(uS,uv).r; vec4 T=texture2D(uT,uv); vec3 base=T.rgb; vec2 fl=normalize(T.aa*0.+vec2(.8,.6));
      float deep=smoothstep(2.,46.,s); vec3 c=mix(base*1.18+.035,base*.86,deep);
      // calm surface: long soft facets, quantised so it sits with the low poly land
      float a=fb(vW.xz*.045+vec2(uTime*.02,0.)); c*=.955+.09*floor(a*5.)/5.;
      vec3 n=normalize(vN+vec3(vn(vW.xz*.35+uTime*.25)-.5,0.,vn(vW.xz*.35+9.-uTime*.2)-.5)*.10);
      float sea=smoothstep(.5,1.6,uAmp), hN=vH/max(uAmp,.001); n=normalize(mix(n,normalize(vec3(n.x*2.6,n.y,n.z*2.6)),sea)); c=mix(c,mix(c*.62,c*1.42+vec3(.02,.05,.05),smoothstep(-.75,.85,hN)),sea);
      float d=max(dot(n,normalize(uSun)),0.); c*=uHemi*.62+uSunC*d*mix(.40,.62,sea);
      // glints
      float gl=smoothstep(.80,.86,vn(vec2((vW.x-vW.z)*.16,(vW.x+vW.z)*1.05)+uTime*.12))*smoothstep(.55,.7,fb(vW.xz*.028+3.))*(1.-smoothstep(.5,1.2,uAmp)); c+=gl*.035*uSunC;
      // shoreline foam: two broken lines that breathe
      float wob=(fb(vW.xz*.22)-.5)*2.6+sin(uTime*.8+vW.x*.05)*.35; float f1=smoothstep(.38,.0,abs(s-.8+wob*.22))*smoothstep(.22,.5,vn(vW.xz*.16+11.)); float f2=smoothstep(.28,.0,abs(s-3.4+wob))*step(.46,vn(vW.xz*.30+5.)); float foam=max(f1*.42,f2*.24);
      // open water crests
      vec2 wd=vec2(dot(vW.xz,vec2(.86,.51)),dot(vW.xz,vec2(-.51,.86)));
      float cr=smoothstep(.50,.86,hN+(fb(vec2(wd.x*.34,wd.y*.13)+uTime*.1)-.5)*.75)*step(.40,vn(vec2(wd.x*1.1,wd.y*.32)))*sea;
      float streak=smoothstep(.78,.84,vn(vec2(wd.x*.13,wd.y*2.1)+uTime*.05))*smoothstep(.48,.66,fb(vW.xz*.04))*smoothstep(.9,2.2,uAmp)*.11;
      foam=max(foam,max(cr*.85,streak)); c=mix(c,uFoam*(uHemi*.55+.42),foam*.82);
      c=grade(c); gl_FragColor=vec4(c,1.); 
      #include <colorspace_fragment>
    }`})}function m6(e,t,n){let r=new hh(1,1,1),i=new J(n),a=new Float32Array(r.attributes.position.count*3);for(let e=0;e<a.length;e+=3)i.toArray(a,e);r.setAttribute(`color`,new xd(a,3)),e.add(t,r)}function h6(e,t,n,r,i){e.groups.has(`dash`)||(m6(e,`dash`,`#E2502F`),m6(e,`friendly`,`#F1EDDD`),m6(e,`orange`,`#EA8552`),m6(e,`smoke`,`#4F6966`));let a=st(r),o=n.camp,s=function(e){let t=st(e);return t&&[`hold`,`board`,`alongside`].includes(t.kind)?Math.floor((t.p.n||0)*e.stageProgress/ct(t)):0}(r),c=r.aboard.soldiers+(a?.p.who===`soldiers`?s:0),l=Math.min(c+r.aboard.people+(a?.p.who===`soldiers`?0:s),12),u=Math.sin(t.yaw),d=Math.cos(t.yaw);for(let r=0;r<l;r++){let i=r<c;e.put(i?`soldier`:`fisherman`,t.x+d*_n(r)+u*vn(r),.23,t.z+d*vn(r)-u*_n(r),t.yaw,i&&r===0&&n.ducks>0?.6:.9)}if(o&&Math.hypot(o.x-t.x,o.z-t.z)<180&&(e.put(`gang_hideout`,o.x,.1,o.z-14),e.put(`terminal_pontoon`,o.x,0,o.z-4),a?.kind!==`escape`))for(let t=s;t<(o.p.n||0);t++)e.put(`fisherman`,o.x+t*1.1-2,.7,o.z-4);for(let r of n.enemies){if(r.kind===`lookout`)r.gone||e.put(`river_gang`,r.x,.6,r.z,r.yaw,r.pin>0?.6:1);else{if(e.put(r.kind===`gang`?`gang_trawler`:`patrol_boat`,r.x,0,r.z,r.yaw),r.gone)for(let t=0;t<4;t++)e.put(`smoke`,r.x+Math.sin(t+i),1+(t+i)%4,r.z,.6*t,.65);r.kind===`patrol`&&r.pin<=0&&n.seen>4&&c6.uSL.value.set(t.x,t.z,0,1)}if(r.aim>0)for(let n=0;n<Math.hypot(r.x-t.x,r.z-t.z)+10;n+=3)e.put(`dash`,r.x+Math.sin(r.dir)*n,.25,r.z+Math.cos(r.dir)*n,r.dir,.28,1.7)}for(let t of n.bullets)t.left>0&&e.put(t.friendly?`friendly`:`orange`,t.x,.8,t.z,Math.atan2(t.dx,t.dz),.32,2.1),t.splash>0&&e.put(`friendly`,t.x,.15+Math.sin(t.splash*10),t.z,i,t.splash*2)}function g6(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function _6(e){let t=new Map,n=new Map,r=e.clone();return v6(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function v6(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)v6(e.children[r],t.children[r],n)}var y6=class extends s_{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new T6(e)}),this.register(function(e){return new E6(e)}),this.register(function(e){return new eb(e)}),this.register(function(e){return new lb(e)}),this.register(function(e){return new ub(e)}),this.register(function(e){return new db(e)}),this.register(function(e){return new nb(e)}),this.register(function(e){return new rb(e)}),this.register(function(e){return new ib(e)}),this.register(function(e){return new ab(e)}),this.register(function(e){return new w6(e)}),this.register(function(e){return new ob(e)}),this.register(function(e){return new tb(e)}),this.register(function(e){return new cb(e)}),this.register(function(e){return new sb(e)}),this.register(function(e){return new S6(e)}),this.register(function(e){return new fb(e,Z.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new fb(e,Z.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new pb(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=c1.extractUrlBase(e);a=c1.resolveURL(t,this.path)}else a=c1.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new u_(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===mb){try{a[Z.KHR_BINARY_GLTF]=new _b(e)}catch(e){r&&r(e);return}i=JSON.parse(a[Z.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new g8(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case Z.KHR_MATERIALS_UNLIT:a[t]=new C6;break;case Z.KHR_DRACO_MESH_COMPRESSION:a[t]=new vb(i,this.dracoLoader);break;case Z.KHR_TEXTURE_TRANSFORM:a[t]=new yb;break;case Z.KHR_MESH_QUANTIZATION:a[t]=new bb;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function b6(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function x6(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var Z={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},S6=class{constructor(e){this.parser=e,this.name=Z.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new J(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],os);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:(o=new s1(s)).target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new i1(s),o.distance=c;break;case`spot`:o=new n1(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),c8(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},C6=class{constructor(){this.name=Z.KHR_MATERIALS_UNLIT}getMaterialType(){return Ef}extendParams(e,t,n){let r=[];e.color=new J(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],os),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,as))}return Promise.all(r)}},w6=class{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=x6(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},T6=class{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return x6(this.parser,e,this.name)===null?null:tg}extendMaterialParams(e,t){let n=x6(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new W(e,e)}return Promise.all(r)}},E6=class{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return x6(this.parser,e,this.name)===null?null:tg}extendMaterialParams(e,t){let n=x6(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},eb=class{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_DISPERSION}getMaterialType(e){return x6(this.parser,e,this.name)===null?null:tg}extendMaterialParams(e,t){let n=x6(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},tb=class{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return x6(this.parser,e,this.name)===null?null:tg}extendMaterialParams(e,t){let n=x6(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},nb=class{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_SHEEN}getMaterialType(e){return x6(this.parser,e,this.name)===null?null:tg}extendMaterialParams(e,t){let n=x6(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new J(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],os)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,as)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},rb=class{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return x6(this.parser,e,this.name)===null?null:tg}extendMaterialParams(e,t){let n=x6(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},ib=class{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_VOLUME}getMaterialType(e){return x6(this.parser,e,this.name)===null?null:tg}extendMaterialParams(e,t){let n=x6(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new J().setRGB(i[0],i[1],i[2],os),Promise.all(r)}},ab=class{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_IOR}getMaterialType(e){return x6(this.parser,e,this.name)===null?null:tg}extendMaterialParams(e,t){let n=x6(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},ob=class{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_SPECULAR}getMaterialType(e){return x6(this.parser,e,this.name)===null?null:tg}extendMaterialParams(e,t){let n=x6(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new J().setRGB(i[0],i[1],i[2],os),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,as)),Promise.all(r)}},sb=class{constructor(e){this.parser=e,this.name=Z.EXT_MATERIALS_BUMP}getMaterialType(e){return x6(this.parser,e,this.name)===null?null:tg}extendMaterialParams(e,t){let n=x6(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},cb=class{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return x6(this.parser,e,this.name)===null?null:tg}extendMaterialParams(e,t){let n=x6(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},lb=class{constructor(e){this.parser=e,this.name=Z.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},ub=class{constructor(e){this.parser=e,this.name=Z.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},db=class{constructor(e){this.parser=e,this.name=Z.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},fb=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},pb=class{constructor(e){this.name=Z.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==wb.TRIANGLES&&e.mode!==wb.TRIANGLE_STRIP&&e.mode!==wb.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new q,n=new G,a=new cc,s=new G(1,1,1),c=new um(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new nm(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new uf,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new nm(t.array,t.itemSize,t.normalized))}nu.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},mb=`glTF`,hb=12,gb={JSON:0x4e4f534a,BIN:5130562},_b=class{constructor(e){this.name=Z.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,hb),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==mb)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-hb,i=new DataView(e,hb),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===gb.JSON){let r=new Uint8Array(e,hb+a,t);this.content=n.decode(r)}else if(r===gb.BIN){let n=hb+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},vb=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=Z.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=n8[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=n8[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=Tb[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,os,n)})})}},yb=class{constructor(){this.name=Z.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},bb=class{constructor(){this.name=Z.KHR_MESH_QUANTIZATION}},xb=class extends ug{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},Sb=new cc,Cb=class extends xb{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return Sb.fromArray(i).normalize().toArray(i),i}},wb={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Tb={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Eb={9728:di,9729:mi,9984:fi,9985:hi,9986:pi,9987:gi},e8={33071:li,33648:ui,10497:ci},t8={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},n8={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},r8={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},i8={CUBICSPLINE:void 0,LINEAR:wo,STEP:Co},a8={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function o8(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new eg({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function s8(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function c8(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function l8(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function u8(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function d8(e){let t,n=e.extensions&&e.extensions[Z.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+f8(n.attributes):e.indices+`:`+f8(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+f8(e.targets[n]);return t}function f8(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function p8(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function m8(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var h8=new q,g8=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new b6,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>`u`||n&&r<17||i&&a<98?(this.textureLoader=new p_(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new u1(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new u_(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return s8(i,a,r),c8(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(!(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)})))throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Z.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(c1.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=t8[r.type],t=Tb[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new xd(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=t8[r.type],o=Tb[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new df(f,u/s),t.cache.add(n,c)),p=new mf(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new xd(f,a,d);if(r.sparse!==void 0){let t=t8.SCALAR,n=Tb[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new xd(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=Eb[n.magFilter]||1006,t.minFilter=Eb[n.minFilter]||1008,t.wrapS=e8[n.wrapS]||1e3,t.wrapT=e8[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new wc(e);t.needsUpdate=!0,n(t)}),t.load(c1.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){return c===!0&&o.revokeObjectURL(s),c8(e,a),e.userData.mimeType=a.mimeType||m8(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[Z.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[Z.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[Z.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new ih,bf.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new _m,bf.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return eg}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[Z.KHR_MATERIALS_UNLIT]){let e=r[Z.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new J(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],os),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,as)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||a8.OPAQUE;if(l===a8.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===a8.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==Ef&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new W(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==Ef&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==Ef){let e=i.emissiveFactor;o.emissive=new J().setRGB(e[0],e[1],e[2],os)}return i.emissiveTexture!==void 0&&a!==Ef&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,as)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),c8(n,i),t.associations.set(n,{materials:e}),i.extensions&&s8(r,n,i),n})}createUniqueName(e){let t=T1.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[Z.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return v8(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=d8(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[Z.KHR_DRACO_MESH_COMPRESSION]?i(o):v8(new uf,o,t),o.mode===wb.TRIANGLE_STRIP?e=e.then(e=>g6(e,1)):o.mode===wb.TRIANGLE_FAN&&(e=e.then(e=>g6(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?o8(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===wb.TRIANGLES||u.mode===wb.TRIANGLE_STRIP||u.mode===wb.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new Cp(l,f):new dp(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===wb.LINES)d=new nh(l,f);else if(u.mode===wb.LINE_STRIP)d=new Tm(l,f);else if(u.mode===wb.LINE_LOOP)d=new rh(l,f);else if(u.mode===wb.POINTS)d=new lh(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&u8(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),c8(d,i),u.extensions&&s8(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&s8(r,c[0],i),c[0];let l=new ru;i.extensions&&s8(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new e1(sc.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new a1(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),c8(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new q;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new tm(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new t_(i,void 0,l);return c8(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,h8)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new G().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if((o=i.isBone===!0?new wp:t.length>1?new ru:t.length===1?t[0]:new nu)!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),c8(o,i),i.extensions&&s8(n,o,i),i.matrix!==void 0){let e=new q;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new ru;n.name&&(i.name=r.createUniqueName(n.name)),c8(i,n),n.extensions&&s8(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(_6(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof bf||e instanceof wc)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[],c;function l(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}switch(r8[i.path]===r8.weights?(l(e),e.isGroup&&e.children.forEach(l)):s.push(o),r8[i.path]){case r8.weights:c=Cg;break;case r8.rotation:c=Tg;break;case r8.translation:case r8.scale:c=e_;break;default:c=n.itemSize===1?Cg:e_}let u=r.interpolation===void 0?wo:i8[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+r8[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=p8(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof Tg?Cb:xb)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function _8(e,t,n){let r=t.attributes,i=new Eu;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new G(t[0],t[1],t[2]),new G(a[0],a[1],a[2])),e.normalized){let t=p8(Tb[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new G,t=new G;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=p8(Tb[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new tf;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function v8(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=n8[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return mc.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${mc.workingColorSpace}" not supported.`),c8(e,t),_8(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:l8(e,t.targets,n)})}var y8=Object.fromEntries(en.map(e=>[e.name,e.file])),b8=new y6,x8=new Map;function S8(e){let t=x8.get(e);return t||(t=b8.loadAsync(`./models/`+y8[e]).then(e=>{let t=e.scene.children[0];return t.traverse(e=>{e instanceof dp&&(e.material=d6,e.castShadow=e.receiveShadow=!0)}),t}),x8.set(e,t)),t}async function C8(e,t){let[n,r]=await Promise.all([S8(e),S8(t)]),i=n.clone(),a=r.clone();return a.traverse(e=>{[`leg_l`,`leg_r`,`lower_stand`,`hat_mathal`].includes(e.name)&&(e.visible=!1)}),a.position.y=-.74,a.scale.setScalar(1.12),a.getObjectByName(`arm_l`)?.rotation.set(-.61,0,-.31),a.getObjectByName(`arm_r`)?.rotation.set(-.35,0,.17),(i.getObjectByName(`seat`)||i).add(a),i.scale.setScalar(v[e]||1),i}function w8(e){let t=[],n=[],r=new G;e.updateMatrixWorld(!0),e.traverseVisible(e=>{if(!(e instanceof dp))return;let{position:i,color:a}=e.geometry.attributes,o=e.geometry.index;for(let s=0;s<(o?.count??i.count);s++){let c=o?o.getX(s):s;r.fromBufferAttribute(i,c).applyMatrix4(e.matrixWorld),t.push(r.x,r.y,r.z),n.push(a.getX(c),a.getY(c),a.getZ(c))}});let i=new uf;return i.setAttribute(`position`,new wd(t,3)),i.setAttribute(`color`,new wd(n,3)),i.computeVertexNormals(),i}var T8=class{scene;groups=new Map;loading=new Set;dummy=new nu;constructor(e){this.scene=e}add(e,t){let n=new um(t,d6,512);n.castShadow=n.receiveShadow=!0,n.frustumCulled=!1,n.count=0,this.groups.set(e,n),this.scene.add(n)}begin(){for(let e of this.groups.values())e.count=0}put(e,t,n,r,i=0,a=1,o=a,s=0,c=0){let l=this.groups.get(e);if(!l){this.loading.has(e)||(this.loading.add(e),S8(e).then(t=>this.add(e,w8(t))).catch(()=>this.loading.delete(e)));return}if(l.count>=l.instanceMatrix.count)return;let u=this.dummy;u.position.set(t,n,r),u.rotation.set(s,i,c,`YXZ`),u.scale.set(a,a,o),u.updateMatrix(),l.setMatrixAt(l.count++,u.matrix)}end(){for(let e of this.groups.values())e.visible=e.count>0,e.visible&&(e.instanceMatrix.needsUpdate=!0)}},E8=new Th({transparent:!0,depthWrite:!1,uniforms:c6,vertexShader:`varying vec2 u; void main(){u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 u; uniform float uTime; uniform vec3 uTint; float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);} float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    void main(){ float x=abs(u.x-.5)*2.; float e=smoothstep(.16,.0,abs(x-(.16+.8*u.y)))*(1.-u.y); float m=smoothstep(.22+.25*u.y,.0,x)*pow(1.-u.y,1.6)*step(.42,vn(vec2(u.x*9.,u.y*16.-uTime*2.)))*.8; float a=max(e*step(.30,vn(vec2(u.x*14.,u.y*22.-uTime))),m); gl_FragColor=vec4(vec3(.96,.98,.95)*uTint,a*.72); }`}),ex=u6(new ng({vertexColors:!0,flatShading:!0}));function tx(e,t,n){let r=e.season===`monsoon`,i=(t,n)=>e.shore(t,n),a=(e,t)=>[e+(k(e*.07+5,t*.07)-.5)*14,t+(k(e*.07,t*.07+5)-.5)*14],o=(t,n)=>{let[r,i]=a(t,n);if(e.cell(r,i,0)<=128)return e.cell(r,i,2)||2;for(let r=8;r<40;r+=8)for(let[i,a]of[[r,0],[0,r],[-r,0],[0,-r]])if(e.cell(t+i,n+a,0)<=128)return e.cell(t+i,n+a,2)||2;return 2},s=new uf,c=new Float32Array(3267),l=new Float32Array(3267),u=Object.fromEntries(Object.entries(a6).map(([e,t])=>[e,i6(t)])),d=i6(`#cdbf9f`),f=i6(`#a08e6f`),p=i6(`#6f6650`),m=(t,n)=>{let o=i(t,n);if(o>0)return-Math.min(6,.25+o*(r&&o<7?.05:.16));let[s,c]=a(t,n),l=e.cell(s,c,0)>128?0:e.cell(s,c,1)/2*A(10,60,-o);return .15+1.05*A(0,5,-o)+l+(k(t*.09,n*.09)-.5)*.7*A(3,14,-o)},h=new J;for(let e=0;e<33;e++)for(let r=0;r<33;r++){let a=e*33+r,s=t+r*2,g=n+e*2,_=(O(s,g,1)-.5)*.9,v=(O(s,g,2)-.5)*.9,y=s+_,b=g+v,x=i(y,b);c[a*3]=y,c[a*3+1]=m(y,b),c[a*3+2]=b;let S=x>0?0:o(y,b);h.copy(S?u[S]:f);let C=A(0,7,-x);h.lerpColors(S===8?i6(`#a9a497`):S===4?i6(`#7c7559`):d,h,C),x>-1.2&&h.lerp(p,.55);let w=.93+.14*k(y*.16+40,b*.16)*(O(s,g,3)*.5+.75);l[a*3]=h.r*w,l[a*3+1]=h.g*w,l[a*3+2]=h.b*w}let g=[];for(let e=0;e<32;e++)for(let t=0;t<32;t++){let n=e*33+t,r=n+1,i=n+33,a=i+1;(e+t)%2?g.push(n,i,r,r,i,a):g.push(n,i,a,n,a,r)}s.setAttribute(`position`,new xd(c,3)),s.setAttribute(`color`,new xd(l,3)),s.setIndex(g),s.computeVertexNormals();let _=new dp(s,ex);_.receiveShadow=!0;let v=[];function y(e,t,n,r,i=1,a=null){b(t,n,/tree|grove|palm/.test(e)?9:4)||v.push({name:e,x:t,y:a??m(t,n),z:n,ry:r,s:i})}let b=(e,t,n)=>{for(let r=4;r<n*1.41;r+=4)if(i(e-r*.707,t-r*.707)>1)return!0;return!1},x=(e,t,n)=>i(e,t)<-n;for(let a=Math.ceil(n/7)*7;a<n+64;a+=7)for(let n=Math.ceil(t/7)*7;n<t+64;n+=7){let t=n/7|0,s=a/7|0,c=O(t,s,9),l=O(t,s,10),u=n+(O(t,s,11)-.5)*4,d=a+(O(t,s,12)-.5)*4,f=i(u,d),p=f>-.2?0:o(u,d);if(!p){r&&f<9&&f>2&&e.cell(u,d,2)===10&&k(u*.05,d*.05)>.42&&y(`paddy_flooded`,u,d,l<.5?0:1.57,.9,0);continue}let h=l*6.283,g=.85+O(t,s,13)*.35;if(p===4&&x(u,d,.2))f>-5&&c<.5?y(`golpata_nypa`,u,d,h,g):c<.93&&y(l<.6?`sundari_mangrove`:`keora_mangrove`,u,d,h,g*1.15),l<.55&&y(`sundari_mangrove`,u+3,d+2.4,h+1,g,null);else if(!x(u,d,2.6))f<-.6&&c<.16&&p!==8&&y(`kash_reeds`,u,d,h,g);else if(p===8){if(!x(u,d,5))continue;if((t+s)%2&&f<-5){let e=l<.4?`town_block_a`:l<.58?`town_block_b`:l<.84?`town_block_c`:`house_tin`;e===`town_block_b`&&b(u,d,15)&&(e=`town_block_a`),e===`town_block_a`&&b(u,d,9.5)&&(e=`town_block_c`),e===`town_block_c`&&b(u,d,7)&&(e=c<.5?`house_tin`:`banana_clump`),y(e,u,d,(c<.5?0:1)*Math.PI/2+0,.95)}else c<.25&&y(`mango_tree`,u,d,h,g*.8)}else if(p===1||p===10)c<.74&&f<-6?y(`paddy_plot`,n,a,0,.86,m(n,a)+.02):c<.83&&!b(u,d,7)?y(`coconut_palm`,u,d,h,g):c<.9&&y(`banana_clump`,u,d,h,g);else if(p===2){if(b(u,d,7)&&c>.13){c<.5?y(`banana_clump`,u,d,h,g*.9):c<.7&&y(`kash_reeds`,u,d,h,g);continue}c<.13?y(l<.6?`house_tin`:`house_thatch`,u,d,Math.floor(l*8)*Math.PI/4,1):c<.42?y(`mango_tree`,u,d,h,g):c<.6?y(`rain_tree`,u,d,h,g*1.15):c<.8?y(`coconut_palm`,u,d,h,g*1.05):c<.9?y(`banana_clump`,u,d,h,g):c<.95&&y(`date_palm`,u,d,h,g)}else p===3?c<.8&&y(l<.5?`rain_tree`:`mango_tree`,u,d,h,g*1.2):p===6||p===9?c<.22?y(`kash_reeds`,u,d,h,g*1.1):p===9&&c<.4&&y(`coconut_palm`,u,d,h,g):(p===5||p===7)&&(c<.5?y(`kash_reeds`,u,d,h,g):c<.56&&y(`rain_tree`,u,d,h,g))}return{terr:_,props:v}}var nx=Object.fromEntries(Object.entries(o6).map(([e,t])=>[e,i6(t)]));function rx(){let e=s6.day,t=new Uint16Array(25921),n=new Uint16Array(16384),r=new Tp(t,161,161,ca,wi),i=new Tp(n,64,64,aa,wi);for(let e of[r,i])e.minFilter=e.magFilter=mi;let a=new W,o=p6({sdf:r,tint:i,origin:a,size:640,amp:.06,sun:new G(...e.dir).normalize(),sunC:i6(e.sun).multiplyScalar(e.sunI/2.7),hemi:i6(e.sky).multiplyScalar(e.hemiI/1.75)}),s=new dp(new gh(640,640,160,160).rotateX(-Math.PI/2),o),c=_d.toHalfFloat,l=[];return{mesh:s,center:function(e,o,u){let d=o-320,f=u-320;s.position.set(o,0,u),a.set(d,f);for(let n=0;n<161;n++)for(let r=0;r<161;r++)t[n*161+r]=c(e.shore(d+(r+.5)*640/161,f+(n+.5)*640/161));for(let t=0;t<64;t++)for(let n=0;n<64;n++){let r=d+(n+.5)*640/64,i=f+(t+.5)*640/64,a=e.reg(`waterType`,r,i)||(e.cell(r,i,0)>128?e.cell(r,i,2):e.reg(`waterType`,o,u));l[t*64+n]=nx[a]||nx[4]}let p=new J;for(let e=0;e<64;e++)for(let t=0;t<64;t++){let r=0;p.setRGB(0,0,0);for(let n=Math.max(e-2,0);n<=Math.min(63,e+2);n++)for(let e=Math.max(t-2,0);e<=Math.min(63,t+2);e++)p.add(l[n*64+e]),r++;let i=(e*64+t)*4;n[i]=c(p.r/r),n[i+1]=c(p.g/r),n[i+2]=c(p.b/r),n[i+3]=c(1)}r.needsUpdate=i.needsUpdate=!0}}}var ix=class{w;renderer=new n6({antialias:!0});scene=new du;cam=new a1(-1,1,1,-1,1,1e3);sun=new s1;sky=new h_;batch=new T8(this.scene);water=rx();tiles=new Map;player=new ru;wake=new dp(new gh(1,1).rotateX(-Math.PI/2),E8);view=h.viewM;cx=0;cz=0;tile=-1;tileRange=0;aspect=1;mood=`day`;constructor(e){this.w=e;let{renderer:t,sun:n,scene:r}=this;document.body.prepend(t.domElement),t.shadowMap.enabled=!0,t.shadowMap.type=1;let i=innerWidth<900?h.phoneShadowPx:h.shadowPx;n.castShadow=!0,n.shadow.mapSize.set(i,i),n.shadow.bias=-6e-4,n.shadow.normalBias=.25,Object.assign(n.shadow.camera,{left:-88,right:88,top:88,bottom:-88,near:10,far:420}),this.wake.renderOrder=3,r.add(this.sky,n,n.target,this.water.mesh,this.player,this.wake),this.setMood(`day`),this.resize(),addEventListener(`resize`,()=>this.resize());let a=new uf;a.setAttribute(`position`,new wd([-1,.3,-.2,0,0,.2,0,.06,-.3,0,.06,-.3,0,0,.2,1,.3,-.2],3)),a.setAttribute(`color`,new wd(Array(18).fill(.83),3)),a.computeVertexNormals(),this.batch.add(`bird`,a)}resize(){this.renderer.setSize(innerWidth,innerHeight),this.aspect=innerWidth/innerHeight}setMood(e){this.mood=e;let t=s6[e];this.sky.color.set(t.sky),this.sky.groundColor.set(t.ground),this.sky.intensity=t.hemiI,this.sun.color.set(t.sun),this.sun.intensity=t.sunI;let n=this.water.mesh.material.uniforms;n.uSun.value.fromArray(t.dir).normalize(),n.uSunC.value.set(t.sun).multiplyScalar(t.sunI/2.7),n.uHemi.value.set(t.sky).multiplyScalar(t.hemiI/1.75),c6.uTint.value.fromArray(t.tint),c6.uFogC.value.set(t.fog),this.scene.background=i6(t.fog)}async reset(e,t=`majhi`){let n=await C8(e.key,t);this.player.clear(),this.player.add(n),this.cx=e.x,this.cz=e.z,this.tile=-1,this.view=h.viewM;for(let e of this.tiles.values())this.scene.remove(e.terr),e.terr.geometry.dispose();this.tiles.clear()}ground(e,t){let n=Math.floor(e/64),r=Math.floor(t/64),i=n+r*1024,a=Math.ceil((this.view*Math.hypot(Math.min(this.aspect,2.7),1.74)*.5+26)/64);if(i===this.tile&&a===this.tileRange)return;this.tile=i,this.tileRange=a;let o=n*64,s=r*64;this.water.center(this.w,o+32,s+32);for(let[e,t]of this.tiles)(Math.abs((e&1023)-n)>a||Math.abs((e>>10)-r)>a)&&(this.scene.remove(t.terr),t.terr.geometry.dispose(),this.tiles.delete(e));for(let e=n-a;e<=n+a;e++)for(let t=r-a;t<=r+a;t++){let n=e+t*1024;if(e<0||t<0||this.tiles.has(n))continue;let r=tx(this.w,e*64,t*64);this.tiles.set(n,r),this.scene.add(r.terr)}}camera(e,t,n,r){let i=0,a=0,o=0,s=!0;for(let n=0;n<12;n++){let r=Math.sin(n*Math.PI/6),c=Math.cos(n*Math.PI/6),l=D(this.w.shore(e+r*45,t+c*45)/40);i+=r*l,a+=c*l,o+=l,this.w.shore(e+r*115,t+c*115)<30&&(s=!1)}let c=1-Math.exp(-r*h.followPerS),l=Math.min(h.leanM,Math.max(10,o*3))/Math.max(3,Math.hypot(i,a));this.view+=((n.cruising?s?h.wideM:h.cruiseM:h.viewM)-this.view)*c;let u=Math.min(this.view*.18,n.speed*.85);this.cx+=(e+i*l+u*Math.sin(n.yaw)-this.cx)*c,this.cz+=(t+a*l+u*Math.cos(n.yaw)-this.cz)*c;let{cam:d,cx:f,cz:p,view:m,aspect:g}=this;d.left=-(d.right=m*g/2),d.bottom=-(d.top=m/2),d.updateProjectionMatrix(),d.position.set(f+200,200,p+200),d.lookAt(f,0,p),d.updateMatrixWorld();let _=176/this.sun.shadow.mapSize.x,v=Math.round(f/_)*_,y=Math.round(p/_)*_,b=s6[this.mood];this.sun.target.position.set(v,0,y),this.sun.position.set(v+b.dir[0]*160,b.dir[1]*160,y+b.dir[2]*160),c6.uFocus.value.set(e,0,t),this.mood===`fogm`?c6.uFog.value.set(38,102):c6.uFog.value.set(m*1.45,m*2.9)}visible(e,t,n=10){let r=e-this.cx,i=t-this.cz;return Math.abs(r-i)*.707<this.view*this.aspect/2+n&&Math.abs(r+i)*.408<this.view/2+n}draw(e,t,n,r,i,a,o,s){let c=e.px+(e.x-e.px)*a,l=e.pz+(e.z-e.pz)*a,u=e.prevYaw+(e.yaw-e.prevYaw)*a;c6.uTime.value=o,this.camera(c,l,e,s),this.ground(c,l);let d=this.batch;d.begin();for(let e of this.tiles.values())for(let t of e.props)this.visible(t.x,t.z)&&d.put(t.name,t.x,t.y,t.z,t.ry,t.s);let f=j(c,l),p=i.x,m=i.z;if(this.visible(p,m,80)){let e=Math.atan2(p-f.x,m-f.z);if(i.fuel===!0&&d.put(`fuel_barge`,p+20*Math.cos(e),0,m-20*Math.sin(e),e),i.food&&d.put(`tea_boat`,p-17*Math.cos(e),0,m+17*Math.sin(e),e),i.water&&d.put(`tube_well`,p-17*Math.sin(e),1,m-17*Math.cos(e),e),i.kind===`market`)for(let e=0;e<8;e++)d.put(`guava_boat`,p+Math.sin(e)*22,0,m+Math.cos(e)*22,e);d.put(`ghat_steps`,p-15*Math.sin(e),.1,m-15*Math.cos(e),e),d.put(`terminal_pontoon`,p-10*Math.sin(e),0,m-10*Math.cos(e),e)}for(let e=0;e<9;e++){let t=e*2.4+o*.085,n=16+O(e,0)*18;d.put(`bird`,c+n*Math.sin(t),6+Math.sin(o+e),l+n*Math.cos(t),t+Math.PI/2,.68,.68,0,Math.sin(o*3+e)*.17)}for(let e of t.items.values())this.visible(e.x,e.z,32)&&(d.put(e.key,e.x,0,e.z,e.yaw,v[e.key]||1),e.span&&d.put(e.span,e.x+Math.sin(e.yaw)*e.len/2,12.9,e.z+Math.cos(e.yaw)*e.len/2,e.yaw,1,e.len/32));let h=st(r);r.job?.type===`tow`&&h&&(h.kind===`deliver`?d.put(`dingi`,c-12*Math.sin(u),0,l-12*Math.cos(u),u):this.visible(h.x,h.z)&&d.put(`dingi`,h.x,0,h.z)),r.job&&r.stage>0&&[`cargo`,`fish_run`,`relief`].includes(r.job.type)&&d.put(`cargo_crate`,c,.38,l,u),c6.uSL.value.set(c+Math.sin(u)*9,l+Math.cos(u)*9,0,+!!r.lamp),this.player.position.set(c,Math.sin(o*2)*.04,l),this.player.rotation.set(0,u,-e.slip*.018,`YXZ`);let g=Math.abs(e.speed),_=g*3.6;this.wake.visible=g>.3,this.wake.scale.set(3+g*.65,1,_),this.wake.rotation.y=u+Math.atan2(e.slip,g)*.35,this.wake.position.set(c-Math.sin(u)*(_/2+3),.12,l-Math.cos(u)*(_/2+3)),h6(d,e,n,r,o),d.end(),this.renderer.render(this.scene,this.cam)}},ax={a:`thirteen-rivers.run.a`,b:`thirteen-rivers.run.b`,runs:`thirteen-rivers.runs`,set:`thirteen-rivers.settings`},ox={},sx=(e,t)=>{let n=JSON.stringify(e);return JSON.stringify({v:f.version,n:t,sum:de(n),body:n})};function cx(e){try{let t=JSON.parse(e);if(de(t.body)!==t.sum||t.v>f.version)return null;let n=JSON.parse(t.body);for(let e=t.v;e<f.version;e++)n=ox[e]?ox[e](n):n;return{n:t.n,data:n}}catch{return null}}var lx=e=>{let t=new TextEncoder().encode(e),n=``;for(let e=0;e<t.length;e+=8192)n+=String.fromCharCode(...t.subarray(e,e+8192));return btoa(n)},ux=e=>new TextDecoder().decode(Uint8Array.from(atob(e),e=>e.charCodeAt(0))),dx=new yn,fx,px=[],mx,hx=!1,gx,_x=new ue;function vx(){let t=st(Q);_x.plot($,t||(gx===void 0?void 0:fx.sites[gx]),e[$.key].draughtM-r[Q.season].level+.1)}function yx(){nr($,bx,Q,Cx),Tr(Q,$,at(fx,$),_x,Cx.fouled,dx)}var bx=new ie,xx=function(e){let t,n=!0,r=new Map;try{(t=globalThis.localStorage).setItem(`thirteen-rivers.probe`,`1`),t.removeItem(`thirteen-rivers.probe`)}catch{n=!1,t={getItem:e=>r.get(e)??null,setItem:(e,t)=>r.set(e,t),removeItem:e=>r.delete(e)}}let i=e=>{try{let n=t.getItem(e);return n?cx(n):null}catch{return null}},a=(e,n,r=0)=>{try{return t.setItem(e,sx(n,r)),!0}catch{return!1}},o=()=>[[`a`,i(ax.a)],[`b`,i(ax.b)]].filter(e=>e[1]!==null).sort((e,t)=>t[1].n-e[1].n),s={get persistent(){return n},saveRun(e){let[t]=o(),r=(t?t[1].n:0)+1,i=t&&t[0]===`a`?ax.b:ax.a;if(a(i,e,r))return!0;let c=s.runs();a(ax.runs,c.slice(0,Math.ceil(c.length/2)));let l=a(i,e,r);return l||(n=!1),l},loadRun(){let[e]=o();return e&&!e[1].data.over?e[1].data:null},clearRun(){for(let e of[ax.a,ax.b])try{t.removeItem(e)}catch{}},runs(){let e=i(ax.runs);return e&&Array.isArray(e.data)?e.data:[]},addRun(e){let t=[...s.runs().filter(t=>t.id!==e.id),e].sort((e,t)=>t.score-e.score||t.when-e.when).slice(0,f.keepRuns);return a(ax.runs,t),t.findIndex(t=>t.id===e.id)+1},settings(){return i(ax.set)?.data||{}},saveSettings(e){return a(ax.set,e)},exportAll(){return`TR1.`+lx(sx({run:s.loadRun(),runs:s.runs(),settings:s.settings()},0))},importAll(e,t=!1){let n=String(e).trim(),r;if(!n.startsWith(`TR1.`))return{ok:!1,added:0};try{r=cx(ux(n.slice(4)))}catch{r=null}if(!r||!Array.isArray(r.data?.runs))return{ok:!1,added:0};let i=s.runs().length;for(let e of r.data.runs||[])e&&typeof e.id==`string`&&typeof e.seed==`string`&&Number.isFinite(e.score)&&Array.isArray(e.track)&&e.track.every(e=>Array.isArray(e)&&e.every(Number.isFinite))&&s.addRun(e);return t&&r.data.run&&s.saveRun(r.data.run),{ok:!0,added:s.runs().length-i,hasRun:!!r.data.run}}};return s}(),Sx,Q,$=xn(0,0),Cx=new fn,wx=!1,Tx=!1,Ex=0,e5=0,t5=0,n5,r5=new h1;r5.connect(document);var i5=function(e,t){let n=()=>{let n=t();n&&e.saveRun(n)},r=setInterval(n,f.everyS*1e3),i=()=>{document.visibilityState===`hidden`&&n()};return document.addEventListener(`visibilitychange`,i),addEventListener(`pagehide`,n),navigator.storage?.persist?.().catch(()=>{}),{now:n,stop(){clearInterval(r),document.removeEventListener(`visibilitychange`,i),removeEventListener(`pagehide`,n)}}}(xx,()=>!wx||Q.over||Tx?null:(Q.pose={...$},Q));function a5(){mr(`play`,``),r5.reset(),Ex=e5=0,mx=void 0,vx(),yx()}function o5(){wx=!1,gr(!!xx.loadRun(),xx.persistent)}function s5(){i5.now(),hr(`Paused`,`<div class="row g12"><img class="px" src="./img/boat_c_${$.key}.png"><span class="t-title">${Q.score} points · ${Q.boatsLeft} boats</span></div>`+fr(B(`play`,`Resume`,`mustard`,`play`)+B(`home`,`Save and quit`))+fr(B(`chart`,`Chart`)+B(`lamp`,Q.lamp?`Lamp off`:`Lamp on`)+(Q.cans?B(`useCan`,`Use can`):``))+fr(B(`gunfire`,Q.gunfire===`on`?`Border gunfire · On`:`Searchlight only`))+fr(B(`export`,`Export`)+B(`stop`,`End run`)+(Q.job?B(`drop`,`Drop job`):``)))}function c5(){hr(`Past runs`,xx.runs().map((e,t)=>B(`past-`+t,e.score+` · `+e.km+` km · `+e.seed)).join(``)+(xx.runs().length?``:`<span>No runs finished yet.</span>`)+`<span>Export to keep a copy. Safari may clear saves after seven inactive days.</span>`+fr(B(`export`,`Export`,`mustard`,`download`)+B(`import`,`Import`,`ink`,`upload`)+B(`home`,`Back`))+`<span id="notice"></span>`)}function l5(e){n5=e,mr(`share`,`<div class="sheet col g12">${_r(e)}${fr(B(`replay`,`Replay seed`,`mustard`)+B(`export`,`Export`)+B(`home`,`Title`))}</div>`)}function u5(){let e=j($.x,$.z);tt.end(Q,Q.siteId);let t=L(Q,e.en,Date.now());xx.addRun(t),xx.clearRun(),wx=!1,hr(`Run ended`,`<span class="t-hero teal">${t.score}</span><span class="t-title">${t.km} km · ${Q.stats.nearMisses} close passes</span>`+fr(B(`new`,`Try again`,`mustard`)+B(`card`,`Share card`)+B(`home`,`Title`))+B(`export`,`Export runs`)),n5=t}async function d5(t,n,r=!1){Tx=!0,mr(`loading`,`<div class="p-ink t-title">Casting off…</div>`);try{bx.season=Q.season,fx||(fx=S(await(await fetch(`./world/mission_sites.json`)).json()),ce().then(()=>{wx&&vx()}).catch(()=>{})),await bx.prepare(t,n);let i=bx.afloat(t,n,e[Q.boat].draughtM);$=xn(i.x,i.z,Q.boat),r&&Q.pose&&Object.assign($,Q.unsafe&&Q.safePose?Q.safePose:Q.pose),await(Sx??=new ix(bx)).reset($,Q.majhi),Cx=new fn,dx.reset(),t5=Q.clockS,Q.track.length||Q.track.push([$.x,$.z]),wx=!0,Tx=!1,a5(),i5.now()}catch(e){wx=Tx=!1,hr(`River unavailable`,B(`home`,`Back to title`,`mustard`)),console.error(e)}}function f5(e=me(),t){Q=t||Te({seed:e,season:`pre_monsoon`,siteId:0});let[n,r]=w[0].mooring;d5(Q.pose?.x??n,Q.pose?.z??r,!!t)}function p5(){let e=at(fx,$);tt.loseBoat(Q,e.id)?(Q.cans=Math.floor(Q.cans/2),Q.pose=xn(e.x,e.z,Q.boat),Q.unsafe=!1,Q.safePose=null,$=Q.pose,i5.now(),hr(`Washed ashore`,`<div class="row g12"><img src="./img/boat_c_banana_raft.png" class="px"><div>${e.en}<br>${Q.boatsLeft} boats left · Tk ${Q.money}</div></div>`+B(`resume`,`Set out`,`mustard`))):u5()}function m5(){if(Cx.fouled||Tx)return;let e=st(Q);if(e&&E($,e)<=e.radiusM)return;let t=at(fx,$);E(t,$)<b.moorM?(ot(Q,t),$.speed=$.slip=0,i5.now(),Er(Q,t)):Q.needs.fuel||(Q.cans?dt(Q):(Q.money=Math.max(0,Q.money-b.towTk),ot(Q,t),Q.needs.fuel=.15,d5(t.x,t.z)))}function h5(e){if(!Tx){if(e===`home`&&o5(),e===`pause`&&s5(),e===`dock`&&Er(Q,fx.sites[Q.siteId]),e===`ammo`&&(Q.aboard.rounds+=x.ammo,Q.ammoDock=Q.siteId,i5.now(),h5(`dock`)),e===`gunfire`&&(Q.gunfire=Q.gunfire===`on`?`searchlight`:`on`,dx.reset(),s5()),e===`lamp`&&(Q.lamp=!Q.lamp,a5()),e===`useCan`&&(dt(Q),a5()),e===`drop`&&(tt.fail(Q,Q.siteId),d5($.x,$.z)),e===`chart`&&oi(fx,$,Q,fx.sites[st(Q)?.site??gx??(Q.siteId===0?3:0)]),e.startsWith(`pin-`)&&oi(fx,$,Q,fx.sites[Number(e.slice(4))]),[`borders`,`zoom`,`follow`,`night`].includes(e)){let t=fx.sites[Number(z(`destination`).value)];e===`follow`?(gx=t.id,a5()):e===`night`?Q.money>=b.nightLaunchTk?(Q.money-=b.nightLaunchTk,ot(Q,t),Q.clockS+=b.dayS*((30-ft(Q))%24)/24,d5(t.x,t.z)):hr(`Not enough money`,B(`chart`,`Back`)):(e===`borders`?ii=!ii:ai=ai===1?2:ai===2?.5:1,oi(fx,$,Q,t))}if(e===`shop`&&ni(Q,fx.sites[Q.siteId]),e===`can`&&Q.money>=b.canTk&&Q.cans<s.maxCans&&(Q.money-=b.canTk,Q.cans++,ri(Q),i5.now()),e===`market`&&hr(`Tea boat · Tk `+Math.floor(Q.money),[`Tea and muri`,`Guava`,`Green coconut`].map((e,t)=>B(`buy-`+t,e+` · Tk `+b.marketTk[t])).join(``)+B(`dock`,`Back`)),e.startsWith(`buy-`)){let t=Number(e.slice(4));Q.money>=b.marketTk[t]&&(Q.money-=b.marketTk[t],Q.needs[t===2?`water`:`food`]=1,i5.now(),h5(`dock`))}if((e===`jobs`||e===`reroll`)&&(e===`reroll`&&tt.reroll(Q),px=it(fx,Q),ei(px,Q)),e.startsWith(`take-`)){let t=px[Number(e.slice(5))];tt.take(Q,t),Q.patrolPenalty=!1,Q.needs.fuel=1,Q.cans=Math.max(Q.cans,t.cans),gx=void 0,Q.boat===$.key?(a5(),i5.now()):d5($.x,$.z)}if(e===`play`&&a5(),e===`new`&&f5(),e===`resume`){let e=xx.loadRun();e?f5(e.seed,e):wx&&f5(Q.seed,Q)}if(e===`stop`&&hr(`End this run?`,fr(B(`play`,`Keep sailing`,`mustard`)+B(`end`,`End run`))),e===`end`&&u5(),e===`history`&&c5(),e===`card`&&l5(n5),e.startsWith(`past-`)&&l5(xx.runs()[Number(e.slice(5))]),e===`replay`&&f5(n5.seed),e===`export`){i5.now();let e=document.createElement(`a`);e.download=`thirteen-rivers.txt`,e.href=URL.createObjectURL(new Blob([xx.exportAll()],{type:`text/plain`})),e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),5e3)}if(e===`import`){let e=document.createElement(`input`);e.type=`file`,e.accept=`.txt`,e.onchange=async()=>{let t=e.files?.[0];if(!t)return;let n=xx.importAll(await t.text());c5(),z(`notice`).textContent=n.ok?n.added+` past runs added`:`Cannot read this file`},e.click()}}}z(`fire`).onpointerdown=e=>{z(`fire`).setPointerCapture(e.pointerId),gn.touch=!0},z(`fire`).onlostpointercapture=()=>gn.touch=!1;function g5(e){if(!Sx)return;let t=(e.clientX-innerWidth/2)*Sx.view/innerHeight,n=(e.clientY-innerHeight/2)*Sx.view/innerHeight;gn.yaw=Math.atan2(Sx.cx-$.x+.707*t+1.225*n,Sx.cz-$.z-.707*t+1.225*n)}addEventListener(`pointermove`,e=>{gn.mouse&&g5(e)}),addEventListener(`pointerup`,()=>gn.mouse=!1),addEventListener(`blur`,()=>{gn.touch=gn.mouse=!1}),document.addEventListener(`pointerdown`,e=>{e.target instanceof HTMLCanvasElement&&e.pointerType===`mouse`&&!wn.hidden&&e.button===0&&(gn.mouse=!0,g5(e));let t=e.target.closest(`[data-fill]`);t&&(t.setPointerCapture(e.pointerId),mx=t.dataset.fill)});function _5(){mx&&(mx=void 0,Q.money=Math.round(Q.money),i5.now())}addEventListener(`pointerup`,_5),addEventListener(`pointercancel`,_5),document.addEventListener(`click`,e=>{let t=e.target.closest(`[data-act]`)?.dataset.act;t&&h5(t)}),addEventListener(`keydown`,e=>{e.repeat||Tx||(e.code===`KeyM`&&!wn.hidden&&h5(`chart`),e.code===`KeyL`&&!wn.hidden&&(Q.lamp=!Q.lamp),e.code===`Escape`&&(wn.hidden?wx&&Cn.querySelector(`[data-act="resume"]`)?h5(`resume`):wx?a5():wx||o5():s5()))}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&!wn.hidden&&s5()});function v5(){if(Q.clockS+=m,bn.use&&!hx&&(hx=!0,m5(),wn.hidden))return;bn.use||(hx=!1),Cx.tick($,bx,Q,bn.use);let t=st(Q),n=at(fx,$);dx.tick($,Q,bx,Cx,bn,E(n,$)<b.moorM),Q.unsafe=dx.unsafe,t?.kind===`transfer`&&(bn.brake=!0),(Cx.fouled||bn.use&&t&&E(t,$)<t.radiusM)&&(bn.brake=!0);let r=Q.job?.type===`tow`&&t?.kind===`deliver`,i=Q.needs,a=bn.turn;if(i.water===0&&(bn.turn*=b.emptyWaterRatio),Q.job?.type===`cargo`&&(bn.turn*=.85),Sn($,bn,bx,Cx.clear&&E(n,$)>120,(Cx.slow?.5:1)*(r?.6:1)*(i.food<=0?b.emptyFoodRatio:1),!i.fuel&&isFinite(e[$.key].rangeM)),bn.turn=a,ut(Q,$,r),t&&lt(Q,$,bn)&&(t.kind!==`escape`||dx.quiet>=x.quietS)){let e=function(e,t,n){let r=n.sites[t.site];return n.isDock(r)&&ot(e,r),tt.stageDone(e)===`done`?tt.complete(e,t.site):null}(Q,t,fx);if(t.kind===`transfer`){d5(t.x,t.z);return}if(e!==null&&Cx.notify(`+`+e+` Job done`,Q.clockS),Q.boat!==$.key){d5($.x,$.z);return}vx(),i5.now()}tt.sail(Q,$.moved);let o=Q.track.at(-1);Math.hypot($.x-o[0],$.z-o[1])>=y.trackM&&(Q.track.push([Math.round($.x),Math.round($.z)]),Q.track.length>1200&&(Q.track=Q.track.filter((e,t)=>t%2==0))),Q.clockS-t5>4&&!Q.unsafe&&$.depth>1&&(Q.safePose={...$},t5=Q.clockS),Q.needs.hull<=0&&p5()}function y5(e){if(requestAnimationFrame(y5),wn.hidden){if(mx&&z(`balance`)){r5.update(e);for(let e=0;e<Math.min(r5.getDelta(),.1)/m;e++)ht(Q,mx,b.pricesTk[mx]);ri(Q)}return}r5.update(e);let t=Math.min(r5.getDelta(),.15);for(Ex+=t,ur();Ex>=.016666666666666666&&!wn.hidden;)v5(),Ex-=m;if(wn.hidden)return;bx.stream($.x,$.z,$.yaw);let n=pt(Q)?`night`:ft(Q)<7||ft(Q)>17?`dawn`:`day`;Sx.mood!==n&&Sx.setMood(n),Sx.draw($,Cx,dx,Q,at(fx,$),Ex/m,Q.clockS+Ex,t),e>=e5&&(yx(),e5=e+140)}document.fonts.load(`700 18px "Anek Bangla"`).then(o5),requestAnimationFrame(y5);