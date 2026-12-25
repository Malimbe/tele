// Liste des chaines de MONSSIO : n=nom, g=rubrique, p=pays, u=adresse du direct
var CHAINES = [
 {
  "n": "France 24",
  "g": "Info",
  "p": "",
  "u": "https://live.france24.com/hls/live/2037179/F24_FR_HI_HLS/master_5000.m3u8",
  "l": "logos/france-24.png",
  "clair": 0
 },
 {
  "n": "Africanews",
  "g": "Info",
  "p": "",
  "u": "https://cdn-euronews.akamaized.net/live/eds/africanews-fr/25050/index.m3u8",
  "l": "logos/africanews.png",
  "clair": 1
 },
 {
  "n": "AL24 News",
  "g": "Info",
  "p": "",
  "u": "https://cdn.live.easybroadcast.io/abr_corp/66_al24_u4yga6h/corp/66_al24_u4yga6h_240p/chunks.m3u8",
  "l": "logos/al24-news.png",
  "clair": 1
 },
 {
  "n": "BFM Business",
  "g": "Info",
  "p": "",
  "u": "https://ncdn-live-bfm.pfd.sfr.net/shls/LIVE$BFM_BUSINESS/index.m3u8?end=END&start=LIVE",
  "l": "logos/bfm-business.png",
  "clair": 0
 },
 {
  "n": "BFM Tech & Co",
  "g": "Info",
  "p": "",
  "u": "https://ncdn-live-bfm.pfd.sfr.net/shls/LIVE$BFM_TECHANDCO/index.m3u8?end=END&start=LIVE",
  "l": "logos/bfm-tech-co.png",
  "clair": 0
 },
 {
  "n": "CGTN Français",
  "g": "Info",
  "p": "",
  "u": "https://francais-liveali.cgtn.com/hls/LSvev95OuFZtKLc6CeKEFYXj220802LSTeV6PO0Ut9r71Uq3k5goCA220802cd/playlist.m3u8",
  "l": "logos/cgtn-fran-ais.png",
  "clair": 0
 },
 {
  "n": "EbS",
  "g": "Info",
  "p": "",
  "u": "https://streams.prd.commavservices.eu/live/ebs/index.m3u8",
  "l": "logos/ebs.png",
  "clair": 0
 },
 {
  "n": "EbS+",
  "g": "Info",
  "p": "",
  "u": "https://streams.prd.commavservices.eu/live/ebsplus/index.m3u8",
  "l": "logos/ebs.png",
  "clair": 0
 },
 {
  "n": "Medi1TV Afrique",
  "g": "Info",
  "p": "",
  "u": "https://cdn.live.easybroadcast.io/abr_corp/83_medi1tv-afrique_tm7tu45/playlist.m3u8",
  "l": "logos/medi1tv-afrique.png",
  "clair": 1
 },
 {
  "n": "Medi1TV Maghreb",
  "g": "Info",
  "p": "",
  "u": "https://cdn.live.easybroadcast.io/abr_corp/83_medi1tv-maghreb_jnbspmg/playlist.m3u8",
  "l": "logos/medi1tv-maghreb.png",
  "clair": 1
 },
 {
  "n": "Euronews",
  "g": "Info",
  "p": "En français",
  "u": "https://2f6c5bf4.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/UmxheHhUVi1ldV9FdXJvbmV3c0ZyYW5jYWlzX0hMUw/playlist.m3u8",
  "l": "logos/euronews.png",
  "clair": 1
 },
 {
  "n": "DW English",
  "g": "Info",
  "p": "En anglais",
  "u": "https://amg01644-amg01644c1-amgplt0343.playout.now3.amagi.tv/ts-eu-w1-n2/playlist/amg01644-amg01644c1-amgplt0343/playlist.m3u8",
  "l": "logos/dw-english.png",
  "clair": 1
 },
 {
  "n": "Benin Web TV",
  "g": "Afrique francophone",
  "p": "Bénin",
  "u": "https://stream.beninwebtv.bj/2/live/stream.m3u8",
  "l": "logos/benin-web-tv.png",
  "clair": 0
 },
 {
  "n": "Daabaaru TV",
  "g": "Afrique francophone",
  "p": "Bénin",
  "u": "https://tv.daabaaru.bj/hls/live.m3u8",
  "l": "logos/daabaaru-tv.png",
  "clair": 0
 },
 {
  "n": "Digital Channel",
  "g": "Afrique francophone",
  "p": "Bénin",
  "u": "https://stream.digitalchannel.bj/live/ds_64de185c18c9d786a760f01e0e592348.m3u8",
  "l": "logos/digital-channel.png",
  "clair": 0
 },
 {
  "n": "Eden TV",
  "g": "Afrique francophone",
  "p": "Bénin",
  "u": "https://rtmp.edentv.bj/hls/stream.m3u8",
  "l": "logos/eden-tv.png",
  "clair": 0
 },
 {
  "n": "ICONE TV",
  "g": "Afrique francophone",
  "p": "Bénin",
  "u": "https://lecteur.iconetv.bj/hls/live/streamafrika.m3u8",
  "l": "logos/icone-tv.png",
  "clair": 0
 },
 {
  "n": "RTB",
  "g": "Afrique francophone",
  "p": "Burkina Faso",
  "u": "https://edge12.vedge.infomaniak.com/livecast/ik:rtblive1_8/manifest.m3u8",
  "l": "logos/rtb.png",
  "clair": 0
 },
 {
  "n": "Filinfo TV",
  "g": "Afrique francophone",
  "p": "Burkina Faso",
  "u": "https://d3t1ss6x7vm1uz.cloudfront.net/hls/master.m3u8",
  "l": "logos/filinfo-tv.png",
  "clair": 0
 },
 {
  "n": "RTB 3",
  "g": "Afrique francophone",
  "p": "Burkina Faso",
  "u": "https://edge13.vedge.infomaniak.com/livecast/ik:rtb3-1/manifest.m3u8",
  "l": "logos/rtb-3.png",
  "clair": 0
 },
 {
  "n": "RTNB Divertissement",
  "g": "Afrique francophone",
  "p": "Burundi",
  "u": "https://tv2-stream.rtnb.bi/hls/master.m3u8",
  "l": "logos/rtnb-divertissement.png",
  "clair": 0
 },
 {
  "n": "RTNB TV",
  "g": "Afrique francophone",
  "p": "Burundi",
  "u": "https://tv1-stream.rtnb.bi/hls/master.m3u8",
  "l": "logos/rtnb-tv.png",
  "clair": 0
 },
 {
  "n": "Dream Channel",
  "g": "Afrique francophone",
  "p": "Cameroun",
  "u": "https://webtv.dreamtv.cm/memfs/e4f1dd84-8a47-4164-add4-d024efd9a1fa.m3u8",
  "l": "logos/dream-channel.png",
  "clair": 0
 },
 {
  "n": "Balafon TV",
  "g": "Afrique francophone",
  "p": "Cameroun",
  "u": "https://broadcasting-channels.com:9044/hls/test.m3u8",
  "l": "logos/balafon-tv.png",
  "clair": 0
 },
 {
  "n": "CRTV News",
  "g": "Afrique francophone",
  "p": "Cameroun",
  "u": "https://live1.acangroup.org:1929/publiclive/crtv_news/playlist.m3u8",
  "l": "logos/crtv-news.png",
  "clair": 0
 },
 {
  "n": "For You TV",
  "g": "Afrique francophone",
  "p": "Cameroun",
  "u": "https://stream.az-multimedia.com:3325/live/foryoutvlive.m3u8",
  "l": "logos/for-you-tv.png",
  "clair": 0
 },
 {
  "n": "TV Al Bayane",
  "g": "Afrique francophone",
  "p": "Côte d'Ivoire",
  "u": "https://api.albayane.ci/streams/tv/playlist.m3u8",
  "l": "logos/tv-al-bayane.png",
  "clair": 0
 },
 {
  "n": "NTV",
  "g": "Afrique francophone",
  "p": "Côte d'Ivoire",
  "u": "https://strhlslb01.streamakaci.tv/str_ntv_ntv/str_ntv_ntv_multi/playlist.m3u8",
  "l": "logos/ntv.png",
  "clair": 0
 },
 {
  "n": "Espace TV",
  "g": "Afrique francophone",
  "p": "Guinée",
  "u": "https://edge11.vedge.infomaniak.com/livecast/ik:espacetv/manifest.m3u8",
  "l": "logos/espace-tv.png",
  "clair": 0
 },
 {
  "n": "Afrik Info TV",
  "g": "Afrique francophone",
  "p": "Guinée",
  "u": "https://kali.vdopanel.com:3119/hybrid/play.m3u8",
  "l": "logos/afrik-info-tv.png",
  "clair": 0
 },
 {
  "n": "Cavi TV",
  "g": "Afrique francophone",
  "p": "Guinée",
  "u": "https://broadlio.com/hls/tv/cavi-tv.m3u8",
  "l": "logos/cavi-tv.png",
  "clair": 0
 },
 {
  "n": "GMD TV",
  "g": "Afrique francophone",
  "p": "Guinée",
  "u": "https://srv1964792.hstgr.cloud/tv/index.m3u8",
  "l": "logos/gmd-tv.png",
  "clair": 0
 },
 {
  "n": "Kaback TV",
  "g": "Afrique francophone",
  "p": "Guinée",
  "u": "https://broadlio.com/hls/tv/kaback-tv.m3u8",
  "l": "logos/kaback-tv.png",
  "clair": 1
 },
 {
  "n": "Espoir TV",
  "g": "Afrique francophone",
  "p": "RD Congo",
  "u": "https://stream.berosat.live/hls/espoir-tv-stream/espoir-tv-stream.m3u8",
  "l": "logos/espoir-tv.png",
  "clair": 0
 },
 {
  "n": "EVI TV",
  "g": "Afrique francophone",
  "p": "RD Congo",
  "u": "https://mistserver.evi-tv.com/hls/evi_tv_live/index.m3u8",
  "l": "logos/evi-tv.png",
  "clair": 0
 },
 {
  "n": "Diaspora 24",
  "g": "Afrique francophone",
  "p": "Sénégal",
  "u": "https://vdo3.pro-fhi.net:3218/stream/play.m3u8",
  "l": "logos/diaspora-24.png",
  "clair": 0
 },
 {
  "n": "GMS TV",
  "g": "Afrique francophone",
  "p": "Sénégal",
  "u": "https://acasmedia6.acangroup.org/gmstv/gmstv_output/playlist.m3u8",
  "l": "logos/gms-tv.png",
  "clair": 0
 },
 {
  "n": "Louga TV",
  "g": "Afrique francophone",
  "p": "Sénégal",
  "u": "https://stream.sen-gt.com/Mbacke/myStream/playlist.m3u8",
  "l": "logos/louga-tv.png",
  "clair": 0
 },
 {
  "n": "Seneweb TV",
  "g": "Afrique francophone",
  "p": "Sénégal",
  "u": "https://vdo2.pro-fhi.net:3297/stream/play.m3u8",
  "l": "logos/seneweb-tv.png",
  "clair": 0
 },
 {
  "n": "Télé Tchad",
  "g": "Afrique francophone",
  "p": "Tchad",
  "u": "https://strhlslb01.streamakaci.tv/str_tchad_tchad/str_tchad_multi/playlist.m3u8",
  "l": "logos/t-l-tchad.png",
  "clair": 1
 },
 {
  "n": "Chandel TV",
  "g": "Afrique francophone",
  "p": "Togo",
  "u": "https://kali.vdopanel.com:3660/live/vj6jlam1rlive.m3u8",
  "l": "logos/chandel-tv.png",
  "clair": 0
 },
 {
  "n": "Télévision Espoir 47",
  "g": "Afrique francophone",
  "p": "Togo",
  "u": "https://cdn140m.panaccess.com/HLS/Espoir47/index.m3u8",
  "l": "logos/t-l-vision-espoir-47.png",
  "clair": 0
 },
 {
  "n": "CRTV Sports",
  "g": "Sport",
  "p": "Afrique",
  "u": "https://live1.acangroup.org:1929/publiclive/crtv_sport/playlist.m3u8",
  "l": "logos/crtv-sports.png",
  "clair": 0
 },
 {
  "n": "beIN SPORTS XTRA",
  "g": "Sport",
  "p": "En anglais",
  "u": "https://bein-xtra-bein.amagi.tv/playlist.m3u8",
  "l": "logos/bein-sports-xtra.png",
  "clair": 0
 },
 {
  "n": "beIN SPORTS XTRA Español",
  "g": "Sport",
  "p": "En espagnol",
  "u": "https://dc1644a9jazgj.cloudfront.net/beIN_Sports_Xtra_Espanol.m3u8",
  "l": "logos/bein-sports-xtra-espa-ol.png",
  "clair": 0
 },
 {
  "n": "FIFA+ (français)",
  "g": "Sport",
  "p": "Football, en français",
  "u": "https://37b4c228.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/UmFrdXRlblRWLWZyX0ZJRkFQbHVzRnJlbmNoX0hMUw/playlist.m3u8",
  "l": "logos/fifa-fran-ais.png",
  "clair": 0
 },
 {
  "n": "FIFA+ (anglais)",
  "g": "Sport",
  "p": "Football, en anglais",
  "u": "https://95cedebd.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/Vml6aW9fRklGQVBsdXNFbmdsaXNoX0hMUw/playlist.m3u8",
  "l": "logos/fifa-anglais.png",
  "clair": 0
 },
 {
  "n": "FIFA+ Women",
  "g": "Sport",
  "p": "Football féminin",
  "u": "https://cffda8ff.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/U2Ftc3VuZy1nYl9GSUZBUGx1c3dvbWVuX0hMUw/playlist.m3u8",
  "l": "logos/fifa-women.png",
  "clair": 1
 },
 {
  "n": "Real Madrid TV",
  "g": "Sport",
  "p": "Football, en anglais",
  "u": "https://rmtv.akamaized.net/hls/live/2043154/rmtv-en-web/master.m3u8",
  "l": "logos/real-madrid-tv.png",
  "clair": 1
 },
 {
  "n": "Red Bull TV",
  "g": "Sport",
  "p": "Sports extrêmes",
  "u": "https://3ea22335.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/UmFrdXRlblRWLWdiX1JlZEJ1bGxUVl9ITFM/playlist.m3u8",
  "l": "logos/red-bull-tv.png",
  "clair": 0
 },
 {
  "n": "SportsGrid",
  "g": "Sport",
  "p": "En anglais",
  "u": "https://sportsgrid-tribal.amagi.tv/playlist.m3u8",
  "l": "logos/sportsgrid.png",
  "clair": 0
 },
 {
  "n": "ACC Digital Network",
  "g": "Sport",
  "p": "En anglais",
  "u": "https://raycom-accdn-firetv.amagi.tv/playlist.m3u8",
  "l": "logos/acc-digital-network.png",
  "clair": 0
 },
 {
  "n": "PGA Tour",
  "g": "Sport",
  "p": "Golf",
  "u": "https://d11k1mnrgfposz.cloudfront.net/playlist.m3u8",
  "l": "logos/pga-tour.png",
  "clair": 0
 },
 {
  "n": "Unbeaten",
  "g": "Sport",
  "p": "En anglais",
  "u": "https://d1t5afz6qed3xk.cloudfront.net/Unbeaten.m3u8",
  "l": "logos/unbeaten.png",
  "clair": 0
 },
 {
  "n": "World Poker Tour",
  "g": "Sport",
  "p": "Poker",
  "u": "https://d2e00kr7m9coe4.cloudfront.net/scheduler/scheduleMaster/406.m3u8",
  "l": "logos/world-poker-tour.png",
  "clair": 0
 },
 {
  "n": "Ciné Nanar",
  "g": "Films",
  "p": "En français",
  "u": "https://zylo-cinenanar-rakuten.amagi.tv/playlist.m3u8",
  "l": "logos/cin-nanar.png",
  "clair": 0
 },
 {
  "n": "Ciné Western",
  "g": "Films",
  "p": "En français",
  "u": "https://amg00711-zylo-amg00711c8-rakuten-uk-2686.playouts.now.amagi.tv/playlist/amg00711-zylofast-cinewestern-rakutenuk/playlist.m3u8",
  "l": "logos/cin-western.png",
  "clair": 1
 },
 {
  "n": "Émotion'L",
  "g": "Films",
  "p": "En français",
  "u": "https://rakutenaa-zylo-emotional-rakuten-r1zkm.amagi.tv/playlist/rakutenAA-zylo-emotional-rakuten/playlist.m3u8",
  "l": "logos/motion-l.png",
  "clair": 0
 },
 {
  "n": "Scream'IN",
  "g": "Films",
  "p": "En français, horreur",
  "u": "https://rakutenaa-zylo-screamin-rakuten-p11ej.amagi.tv/playlist/rakutenAA-zylo-screamin-rakuten/playlist.m3u8",
  "l": "logos/scream-in.png",
  "clair": 0
 },
 {
  "n": "Fréquence Novelas",
  "g": "Films",
  "p": "En français, novelas",
  "u": "https://d20oth1416y9a1.cloudfront.net/playlist/amg00711-zylofast-frequencenovelas-rakutenus/playlist.m3u8",
  "l": "logos/fr-quence-novelas.png",
  "clair": 1
 },
 {
  "n": "MovieSphere",
  "g": "Films",
  "p": "Hollywood, en anglais",
  "u": "https://amg00353-lionsgatestudio-moviesphere-xumo-zh5u0.amagi.tv/playlist.m3u8",
  "l": "logos/moviesphere.png",
  "clair": 0
 },
 {
  "n": "MovieSphere UK",
  "g": "Films",
  "p": "Hollywood, en anglais",
  "u": "https://moviesphereuk-samsunguk.amagi.tv/playlist.m3u8",
  "l": "logos/moviesphere-uk.png",
  "clair": 0
 },
 {
  "n": "Maverick Black Cinema",
  "g": "Films",
  "p": "En anglais",
  "u": "https://maverick-maverick-black-cinema-3-us.roku.wurl.tv/playlist.m3u8",
  "l": "logos/maverick-black-cinema.png",
  "clair": 1
 },
 {
  "n": "GREAT! Movies",
  "g": "Films",
  "p": "En anglais",
  "u": "https://amg01753-narrativeentert-greatmovies-samsunguk-7z6eh.amagi.tv/playlist/amg01753-narrativeentert-greatmovies-samsunguk/playlist.m3u8",
  "l": "logos/great-movies.png",
  "clair": 0
 },
 {
  "n": "GREAT! Romance",
  "g": "Films",
  "p": "En anglais",
  "u": "https://amg01753-narrativeentert-greatchristmas-samsunguk-8atls.amagi.tv/playlist/amg01753-narrativeentert-greatchristmas-samsunguk/playlist.m3u8",
  "l": "logos/great-romance.png",
  "clair": 0
 },
 {
  "n": "Gravitas Movies",
  "g": "Films",
  "p": "En anglais",
  "u": "https://d6dg3ebeih71x.cloudfront.net/Gravitas_Movies.m3u8",
  "l": "logos/gravitas-movies.png",
  "clair": 0
 },
 {
  "n": "Nosferatu",
  "g": "Films libres à la demande",
  "p": "1922, horreur, film muet",
  "u": "https://archive.org/download/Nosferatu1922/Nosferatu.mp4",
  "film": 1,
  "l": "logos/film-nosferatu.jpg"
 },
 {
  "n": "La Nuit des morts-vivants",
  "g": "Films libres à la demande",
  "p": "1968, horreur, en anglais",
  "u": "https://archive.org/download/night_of_the_living_dead_dvd/Night.mp4",
  "film": 1,
  "l": "logos/film-la-nuit-des-morts-vivants.jpg"
 },
 {
  "n": "Le Voyage dans la Lune",
  "g": "Films libres à la demande",
  "p": "1902, Georges Méliès",
  "u": "https://archive.org/download/le-voyage-dans-la-lune-1902-georges-melies/Le%20Voyage%20Dans%20La%20Lune%20-%20%281902%29%20-%20Georges%20M%C3%A9li%C3%A8s.ia.mp4",
  "film": 1,
  "l": "logos/film-le-voyage-dans-la-lune.jpg"
 },
 {
  "n": "Sintel",
  "g": "Films libres à la demande",
  "p": "Fondation Blender, animation",
  "u": "https://archive.org/download/Sintel/sintel-2048-surround.mp4",
  "film": 1,
  "l": "logos/film-sintel.jpg"
 },
 {
  "n": "Tears of Steel",
  "g": "Films libres à la demande",
  "p": "Fondation Blender, science-fiction",
  "u": "https://archive.org/download/Tears-of-Steel/tears_of_steel_720p.mp4",
  "film": 1,
  "l": "logos/film-tears-of-steel.jpg"
 },
 {
  "n": "Big Buck Bunny",
  "g": "Films libres à la demande",
  "p": "Fondation Blender, animation",
  "u": "https://archive.org/download/BigBuckBunny_124/Content/big_buck_bunny_720p_surround.mp4",
  "film": 1,
  "l": "logos/film-big-buck-bunny.jpg"
 },
 {
  "n": "Cosmos Laundromat",
  "g": "Films libres à la demande",
  "p": "Fondation Blender, animation",
  "u": "https://archive.org/download/CosmosLaundromatFirstCycle/Cosmos%20Laundromat%20-%20First%20Cycle%20%281080p%29.mp4",
  "film": 1,
  "l": "logos/film-cosmos-laundromat.jpg"
 },
 {
  "n": "Elephants Dream",
  "g": "Films libres à la demande",
  "p": "Fondation Blender, animation",
  "u": "https://archive.org/download/ElephantsDream/ed_1024.mp4",
  "film": 1,
  "l": "logos/film-elephants-dream.jpg"
 },
 {
  "n": "Caminandes 1",
  "g": "Films libres à la demande",
  "p": "Fondation Blender, animation",
  "u": "https://archive.org/download/Caminandes1LlamaDrama/01_llama_drama_1080p.mp4",
  "film": 1,
  "l": "logos/film-caminandes-1.jpg"
 },
 {
  "n": "Caminandes 2",
  "g": "Films libres à la demande",
  "p": "Fondation Blender, animation",
  "u": "https://archive.org/download/Caminandes2GranDillama/02_gran_dillama_1080p.mp4",
  "film": 1,
  "l": "logos/film-caminandes-2.jpg"
 },
 {
  "n": "Caminandes 3",
  "g": "Films libres à la demande",
  "p": "Fondation Blender, animation",
  "u": "https://archive.org/download/CaminandesLlamigos/Caminandes_%20Llamigos-1080p.mp4",
  "film": 1,
  "l": "logos/film-caminandes-3.jpg"
 },
 {
  "n": "ABC News Live",
  "g": "Chaînes américaines",
  "p": "Info",
  "u": "https://abcnews-livestreams.akamaized.net/out/v1/42a9b78d0a1f4b6599bbdfb1ae512bc4/abcn-live-01-cmaf-manifest/abcn-live-01-index.m3u8",
  "l": "logos/abc-news-live.png",
  "clair": 1
 },
 {
  "n": "Cheddar News",
  "g": "Chaînes américaines",
  "p": "Info",
  "u": "https://hls.livecdn.io/cheddar.com/cheddar/playlist.m3u8",
  "l": "logos/cheddar-news.png",
  "clair": 0
 },
 {
  "n": "VOA",
  "g": "Chaînes américaines",
  "p": "Info",
  "u": "https://voa-ingest.akamaized.net/hls/live/2033874/tvmc06/playlist.m3u8",
  "l": "logos/voa.png",
  "clair": 0
 },
 {
  "n": "TiVi5 Monde",
  "g": "Enfants",
  "p": "",
  "u": "https://ott.tv5monde.com/Content/HLS/Live/channel(tivi5)/variant.m3u8",
  "l": "logos/tivi5-monde.png",
  "clair": 0
 },
 {
  "n": "Bénin TV Junior",
  "g": "Enfants",
  "p": "Bénin",
  "u": "https://strhls.streamakaci.tv/ortb/ortb2-multi/playlist.m3u8",
  "l": "logos/b-nin-tv-junior.png",
  "clair": 0
 },
 {
  "n": "Akili Kids!",
  "g": "Enfants",
  "p": "Kenya",
  "u": "https://m6.livecdn.io/akilikids.co.ke/akilikids.smil/playlist.m3u8",
  "l": "logos/akili-kids.png",
  "clair": 1
 },
 {
  "n": "TMA",
  "g": "Musique",
  "p": "",
  "u": "https://hls.tmacaraibes.com/live/index.m3u8",
  "l": "logos/tma.png",
  "clair": 1
 },
 {
  "n": "Ivoire Channel",
  "g": "Musique",
  "p": "Côte d'Ivoire",
  "u": "https://video1.getstreamhosting.com:1936/8244/8244/playlist.m3u8",
  "l": "logos/ivoire-channel.png",
  "clair": 0
 },
 {
  "n": "Chada TV",
  "g": "Musique",
  "p": "Maroc",
  "u": "https://edge13.vedge.infomaniak.com/livecast/ik:chadatv/manifest.m3u8",
  "l": "logos/chada-tv.png",
  "clair": 1
 },
 {
  "n": "A2i Music",
  "g": "Musique",
  "p": "Sénégal",
  "u": "https://stream.sen-gt.com/A2iMusic/myStream/playlist.m3u8",
  "l": "logos/a2i-music.png",
  "clair": 0
 },
 {
  "n": "1KZN TV",
  "g": "Afrique en anglais et langues locales",
  "p": "Afrique du Sud",
  "u": "https://cdn.freevisiontv.co.za/sttv/smil:1kzn.stream.smil/playlist.m3u8",
  "l": "logos/1kzn-tv.png",
  "clair": 0
 },
 {
  "n": "Cape Town TV",
  "g": "Afrique en anglais et langues locales",
  "p": "Afrique du Sud",
  "u": "https://cdn.freevisiontv.co.za/sttv/smil:ctv.stream.smil/playlist.m3u8",
  "l": "logos/cape-town-tv.png",
  "clair": 0
 },
 {
  "n": "Soweto TV",
  "g": "Afrique en anglais et langues locales",
  "p": "Afrique du Sud",
  "u": "https://cdn.freevisiontv.co.za/sttv/smil:soweto.stream.smil/playlist.m3u8",
  "l": "logos/soweto-tv.png",
  "clair": 1
 },
 {
  "n": "Lixdof TV",
  "g": "Afrique en anglais et langues locales",
  "p": "Ghana",
  "u": "https://2nbyjq47d53k-hls-live.5centscdn.com/Lixdofmultimedia/f55247a8bae691deb0ae56982af2d6bf.sdp/playlist.m3u8",
  "l": "logos/lixdof-tv.png",
  "clair": 0
 },
 {
  "n": "Kameme TV",
  "g": "Afrique en anglais et langues locales",
  "p": "Kenya",
  "u": "https://kamemetv.co.ke/hls/ktv.m3u8",
  "l": "logos/kameme-tv.png",
  "clair": 1
 },
 {
  "n": "Fortis TV",
  "g": "Afrique en anglais et langues locales",
  "p": "Nigeria",
  "u": "https://stream.fortistv.com/hls/fortis-news/index.m3u8",
  "l": "logos/fortis-tv.png",
  "clair": 1
 },
 {
  "n": "Galaxy TV",
  "g": "Afrique en anglais et langues locales",
  "p": "Nigeria",
  "u": "https://www.galaxytvonline.com/hls/flip/master.m3u8",
  "l": "logos/galaxy-tv.png",
  "clair": 0
 },
 {
  "n": "News Central",
  "g": "Afrique en anglais et langues locales",
  "p": "Nigeria",
  "u": "https://wf.newscentral.ng:8443/hls/stream.m3u8",
  "l": "logos/news-central.png",
  "clair": 0
 },
 {
  "n": "Rapid TV",
  "g": "Afrique en anglais et langues locales",
  "p": "Nigeria",
  "u": "https://stream-hls.castr-cdn.com/6a05a899db0ebd344a759542/live_9655bc604f8211f19e748901a3f596d0/index.m3u8",
  "l": "logos/rapid-tv.png",
  "clair": 0
 },
 {
  "n": "Silverbird News 24",
  "g": "Afrique en anglais et langues locales",
  "p": "Nigeria",
  "u": "https://tc1-atunwadigital.streamguys1.com/silverbird/silverbirdtv/playlist.m3u8",
  "l": "logos/silverbird-news-24.png",
  "clair": 0
 },
 {
  "n": "Wazobia Max",
  "g": "Afrique en anglais et langues locales",
  "p": "Nigeria",
  "u": "https://wazobia.live:8333/channel/wmax.m3u8",
  "l": "logos/wazobia-max.png",
  "clair": 0
 },
 {
  "n": "BBS TV",
  "g": "Afrique en anglais et langues locales",
  "p": "Ouganda",
  "u": "https://bbstv.ug/hls/ch01/index.m3u8",
  "l": "logos/bbs-tv.png",
  "clair": 0
 },
 {
  "n": "Bukedde TV 1",
  "g": "Afrique en anglais et langues locales",
  "p": "Ouganda",
  "u": "https://stream.hydeinnovations.com/bukedde1flussonic/index.m3u8",
  "l": "logos/bukedde-tv-1.png",
  "clair": 0
 },
 {
  "n": "KBS TV",
  "g": "Afrique en anglais et langues locales",
  "p": "Ouganda",
  "u": "https://kbstv.co.ug/live/abr/master.m3u8",
  "l": "logos/kbs-tv.png",
  "clair": 0
 },
 {
  "n": "Isibo TV",
  "g": "Afrique en anglais et langues locales",
  "p": "Rwanda",
  "u": "https://5c46fa289c89f.streamlock.net/pub2live/myStream/playlist.m3u8",
  "l": "logos/isibo-tv.png",
  "clair": 0
 },
 {
  "n": "TV1",
  "g": "Afrique en anglais et langues locales",
  "p": "Rwanda",
  "u": "https://live.tv1.rw/index.m3u8",
  "l": "logos/tv1.png",
  "clair": 0
 },
 {
  "n": "Libya Al Wataniya",
  "g": "Autres pays d'Afrique",
  "p": "Libye",
  "u": "https://cdn-globecast.akamaized.net/live/eds/libya_al_watanya/hls_roku/index.m3u8",
  "l": "logos/libya-al-wataniya.png",
  "clair": 0
 },
 {
  "n": "EcoTV",
  "g": "Autres pays d'Afrique",
  "p": "Mozambique",
  "u": "https://streaming.ecotv.co.mz/hls/index.m3u8",
  "l": "logos/ecotv.png",
  "clair": 0
 },
 {
  "n": "Dabanga TV",
  "g": "Autres pays d'Afrique",
  "p": "Soudan",
  "u": "https://hls.dabangasudan.org/hls/stream.m3u8",
  "l": "logos/dabanga-tv.png",
  "clair": 0
 },
 {
  "n": "El Watania 1",
  "g": "Autres pays d'Afrique",
  "p": "Tunisie",
  "u": "https://sw1.tanitweb.net/TunisiaTV/_definst_/watania1/chunklist.m3u8",
  "l": "logos/el-watania-1.png",
  "clair": 1
 },
 {
  "n": "El Watania 2",
  "g": "Autres pays d'Afrique",
  "p": "Tunisie",
  "u": "https://sw1.tanitweb.net/TunisiaTV/_definst_/watania2/playlist.m3u8?DVR",
  "l": "logos/el-watania-2.png",
  "clair": 1
 },
 {
  "n": "BAM-TV",
  "g": "Autres chaînes",
  "p": "",
  "u": "https://bamlive.tv/hls/bamtv.m3u8",
  "l": "logos/bam-tv.png",
  "clair": 0
 },
 {
  "n": "Carac 1",
  "g": "Autres chaînes",
  "p": "",
  "u": "https://edge13.vedge.infomaniak.com/livecast/ik:event/manifest.m3u8",
  "l": "logos/carac-1.png",
  "clair": 0
 },
 {
  "n": "DBM TV",
  "g": "Autres chaînes",
  "p": "",
  "u": "https://dbmtv.vedge.infomaniak.com/livecast/dbmtv/playlist.m3u8",
  "l": "logos/dbm-tv.png",
  "clair": 0
 },
 {
  "n": "ETV Guadeloupe",
  "g": "Autres chaînes",
  "p": "",
  "u": "https://edge12.vedge.infomaniak.com/livecast/ik:etvgp/manifest.m3u8",
  "l": "logos/etv-guadeloupe.png",
  "clair": 0
 },
 {
  "n": "Le Figaro TV",
  "g": "Autres chaînes",
  "p": "",
  "u": "https://figarotv-live.freecaster.com/live/freecaster/figarotv.m3u8",
  "l": "logos/le-figaro-tv.png",
  "clair": 1
 },
 {
  "n": "MAtélé",
  "g": "Autres chaînes",
  "p": "",
  "u": "https://live.matele.be/hls/live.m3u8",
  "l": "logos/mat-l.png",
  "clair": 0
 },
 {
  "n": "Monaco Info",
  "g": "Autres chaînes",
  "p": "",
  "u": "https://webtv.monacoinfo.com/live/prod/index.m3u8",
  "l": "logos/monaco-info.png",
  "clair": 0
 },
 {
  "n": "Savoir média",
  "g": "Autres chaînes",
  "p": "",
  "u": "https://hls.savoir.media/live/stream.m3u8",
  "l": "logos/savoir-m-dia.png",
  "clair": 0
 },
 {
  "n": "Tébéo",
  "g": "Autres chaînes",
  "p": "",
  "u": "https://tebeo.streamakaci.tv/tebeo/tebeo-multi/playlist.m3u8",
  "l": "logos/t-b-o.png",
  "clair": 1
 },
 {
  "n": "TV Monaco",
  "g": "Autres chaînes",
  "p": "",
  "u": "https://production-fast-mcrtv.content.okast.tv/channels/2116dc08-1959-465d-857f-3619daefb66b/b702b2b9-aebd-436c-be69-2118f56f3d86/master.m3u8",
  "l": "logos/tv-monaco.png",
  "clair": 0
 },
 {
  "n": "Zitata TV",
  "g": "Autres chaînes",
  "p": "",
  "u": "https://live.zitata.tv/direct-hls/playlist.m3u8",
  "l": "logos/zitata-tv.png",
  "clair": 0
 },
 {
  "n": "BFM Alsace",
  "g": "Régions BFM",
  "p": "",
  "u": "https://ncdn-live-bfm.pfd.sfr.net/shls/LIVE$BFM_ALSACE/index.m3u8?end=END&start=LIVE",
  "l": "logos/bfm-alsace.png",
  "clair": 0
 },
 {
  "n": "BFM Côte d'Azur",
  "g": "Régions BFM",
  "p": "",
  "u": "https://ncdn-live-bfm.pfd.sfr.net/shls/LIVE$BFM_NICECOTEDAZUR/index.m3u8?end=END&start=LIVE",
  "l": "logos/bfm-c-te-d-azur.png",
  "clair": 0
 },
 {
  "n": "BFM DICI Alpes du Sud",
  "g": "Régions BFM",
  "p": "",
  "u": "https://ncdn-live-bfm.pfd.sfr.net/shls/LIVE$BFM_DICI_ALPESDUSUD/index.m3u8?end=END&start=LIVE",
  "l": "logos/bfm-dici-alpes-du-sud.png",
  "clair": 0
 },
 {
  "n": "BFM DICI Haute-Provence",
  "g": "Régions BFM",
  "p": "",
  "u": "https://ncdn-live-bfm.pfd.sfr.net/shls/LIVE$BFM_DICI_HAUTEPROVENCE/index.m3u8?end=END&start=LIVE",
  "l": "logos/bfm-dici-haute-provence.png",
  "clair": 0
 },
 {
  "n": "BFM Grand Lille",
  "g": "Régions BFM",
  "p": "",
  "u": "https://ncdn-live-bfm.pfd.sfr.net/shls/LIVE$BFMGRANDLILLE/index.m3u8?end=END&start=LIVE",
  "l": "logos/bfm-grand-lille.png",
  "clair": 0
 },
 {
  "n": "BFM Grand Littoral",
  "g": "Régions BFM",
  "p": "",
  "u": "https://ncdn-live-bfm.pfd.sfr.net/shls/LIVE$BFMGRANDLITTORAL/index.m3u8?end=END&start=LIVE",
  "l": "logos/bfm-grand-littoral.png",
  "clair": 0
 },
 {
  "n": "BFM Lyon",
  "g": "Régions BFM",
  "p": "",
  "u": "https://ncdn-live-bfm.pfd.sfr.net/shls/LIVE$BFM_LYON/index.m3u8?end=END&start=LIVE",
  "l": "logos/bfm-lyon.png",
  "clair": 0
 },
 {
  "n": "BFM Marseille",
  "g": "Régions BFM",
  "p": "",
  "u": "https://ncdn-live-bfm.pfd.sfr.net/shls/LIVE$BFM_MARSEILLEPROV/index.m3u8?end=END&start=LIVE",
  "l": "logos/bfm-marseille.png",
  "clair": 0
 },
 {
  "n": "BFM Normandie",
  "g": "Régions BFM",
  "p": "",
  "u": "https://ncdn-live-bfm.pfd.sfr.net/shls/LIVE$BFM_NORMANDIE/index.m3u8?end=END&start=LIVE",
  "l": "logos/bfm-normandie.png",
  "clair": 0
 },
 {
  "n": "BFM Var",
  "g": "Régions BFM",
  "p": "",
  "u": "https://ncdn-live-bfm.pfd.sfr.net/shls/LIVE$BFM_TOULONVAR/index.m3u8?end=END&start=LIVE",
  "l": "logos/bfm-var.png",
  "clair": 0
 }
];
