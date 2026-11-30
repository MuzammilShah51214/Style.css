(function () {
  const ALLOWED_DOMAINS = ["muzammilshah51214.github.io", "www.muzammilshah51214.github.io"];
  const currentHost = window.location.hostname.toLowerCase();
  const isAuthorized = ALLOWED_DOMAINS.includes(currentHost);

  const moviesData = [
    // ===== Original 3 movies =====
    { title: "Zombied 2026", year: "2026", type: "stream", streamUrl: "https://intlvodv2.akamaized.net/PAKISTANIMOVIES/ZombeidfullmovieWithoutMN/master.m3u8", poster: "https://d34080pnh6e62j.cloudfront.net/images/NewVideoOnDemandThumb/1793355066324x432.jpg", alt: "Zombied" },
    { title: "Love-Guru-2025", year: "2025", type: "stream", streamUrl: "https://github.com/MuzammilShah51214/Turkish-Dramas/releases/download/Love-Guru-2025/3199737_720p.mp4", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkQl9pNkgKLSbCklCbtY1BsItqtq_pnSROy_GhgXVQXz9eIWuqAZ0bAyk&s=10", alt: "Love-Guru-2025" },
    { title: "psycho-2026", year: "2025", type: "stream", streamUrl: "https://github.com/MuzammilShah51214/Pakistani-Movies/releases/download/Psycho-2026/psycho-2026-urdu-cleaned-720p-hq-hdtc-x264-vidomon.mp4", poster: "https://images.moviebuff.com/a6a1f6ce-9632-4b3f-81ad-47ca2241377c?w=500", alt: "psycho-2026" },

    // ===== Tich Button =====
    { title: "Tich Button", year: "2023", type: "stream", streamUrl: "https://github.com/muzammil876/Pk-Movies/releases/download/Tich-Button/Cloudy.pk.-.Tich.Button.2023.Pakistani.-.DoodStream.mp4", poster: "https://thumb.wikimedia.org/wikipedia/en/thumb/e/e6/Tich_Button.jpg/250px-Tich_Button.jpg", alt: "Tich Button" },

    // ===== YouTube iframe movies =====
    { title: "Legend of Maula Jatt 2022", year: "2022", type: "youtube", videoId: "8-JcOBdkkhg", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgbggPRlccRRDWqiWcuGP2iMhCErjN-695NyT-W0hDlw&s=10", alt: "Legend of Maula Jatt 2022" },
    { title: "Umro Ayyar (2024)", year: "2024", type: "youtube", videoId: "ot3BVsr0Qjg", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRoa3koEW6emNgpQRANdN7CcwfC6p44Gqs6nahHylf3XQ&s=10", alt: "Umro Ayyar" },
    { title: "Baap 2025", year: "2025", type: "youtube", videoId: "mdnCoqDz7s8", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmqvVQbjv1PVP2Eb4gxzKtDJrqbGqt41GLpChH4iOmC4_T-9wqOSQg9lE&s=10", alt: "Baap 2025" },
    { title: "Punjaab Nahi Jaunge", year: "2017", type: "youtube", videoId: "iTly0DrLHeU", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJUdctyZHlCDPUeoHHQqKJn7aErMfj7Md3GQ&s", alt: "Punjaab nahi Jaunge" },
    { title: "Tere Pyar Main", year: "2019", type: "youtube", videoId: "3KohEQI6iwo", poster: "https://upload.wikimedia.org/wikipedia/en/0/08/Tere-Pyaar-Main-Dvd-copy.jpg", alt: "Tere Pyar Main" },
    { title: "Khulay Asman kay Neechay", year: "2019", type: "youtube", videoId: "E3vQDYND1Io", poster: "https://i.ytimg.com/vi/E3vQDYND1Io/sddefault.jpg", alt: "Khulay Asman kay Neechay" },
    { title: "Love Mein Gum", year: "2017", type: "youtube", videoId: "nykdL8K1JgA", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbiDL_AJFKyqpMqU2OeAc3qYByjXpVmz3AZa2onZ_DSDrbb1O6D6K8GjE&s=10", alt: "Love Mein Gum" },
    { title: "Ghar Kab Aao Gay", year: "2010", type: "youtube", videoId: "6lCJkaOf6lw", poster: "https://upload.wikimedia.org/wikipedia/en/e/ee/Ghar-Kab-Aayo-Gay-Dvd-copy.jpg", alt: "Ghar Kab Aao Gay" },
    { title: "Hum Aik Hain", year: "2004", type: "youtube", videoId: "5uyYdheuqfk", poster: "https://i.ytimg.com/vi/KLA1XUw-DQk/maxresdefault.jpg", alt: "Hum Aik Hain" },
    { title: "Mujhy Chand Chahiye", year: "2004", type: "youtube", videoId: "I9xvVJ2mhx0", poster: "https://i.pinimg.com/736x/3b/be/44/3bbe443ef4ed823b5e7de66e810d1704.jpg", alt: "Mujhy Chand Chahiye" },
    { title: "Monda Bigra Jaaye", year: "1995", type: "youtube", videoId: "k0Z98NRre_U", poster: "https://m.media-amazon.com/images/M/MV5BZDBkZmJiMjItNjljYi00OGQ1LWEwOWQtNGRiNGU2MmFmY2IzXkEyXkFqcGc@._V1_.jpg", alt: "Monda Bigra Jaaye" },
    { title: "Dil To Pagal Hai", year: "1995", type: "youtube", videoId: "ysdy8TExxgs", poster: "https://i.pinimg.com/736x/b1/c3/52/b1c352ef50dd0b5d449bd800e538cc85.jpg", alt: "Dil To Pagal Hai" },
    { title: "Commando", year: "1988", type: "youtube", videoId: "lz-fVUNd8As", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDS58h6ERNF0-Hze6ASJm8n9NEonfq-VJlnMOBpmIGUwieZyF66YtkmYE&s=10", alt: "Commando" },
    { title: "Musalman", year: "1990", type: "youtube", videoId: "8rG40PwcClU", poster: "https://www.desimovies.biz/cdn/shop/files/small_3052f08a-a2fc-4d2e-976c-3834da2f42cc_large.jpg", alt: "Musalman" },
    { title: "Soldier", year: "1998", type: "youtube", videoId: "orwGr7dblbw", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSW6U7nE1iMoajzDJH1GmPoMOEKJelluzrNXGack8esFWjYXziCnKagBYY&s=10", alt: "Soldier" },
    { title: "Sholay", year: "1975", type: "youtube", videoId: "cg4W7Z72pig", poster: "https://www.desimovies.biz/cdn/shop/files/small-min_51fa0e52-d128-44cc-bc88-2d0821d7e99c_large.jpg", alt: "Sholay" },
    { title: "Khoye Ho Tum Kahan", year: "2010", type: "youtube", videoId: "tM2XPBLKmBY", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTImIbl5edKaLz3B9f8xl3FHNIPuA-Z6V-QbA&s", alt: "Khoye Ho Tum Kahan" },
    { title: "Abhi Nahin To Kabhi Nain", year: "2010", type: "youtube", videoId: "8BHn_m-MNQI", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3hMvJALrQuVKeblB_68rqgJlQdsT2pWfICA&s", alt: "Abhi Nahin To Kabhi Nain" },
    { title: "Salakhain", year: "2010", type: "youtube", videoId: "kVJKsZHXdKc", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXabTPnlUjSOsHDi2UzP-eopDMcsY82mmGNQ&s", alt: "Salakhain" },
    { title: "Mere Mehboob 2001", year: "2001", type: "youtube", videoId: "7Q42bQs2uOw", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLXwQSGO5s-YW32m9KFIv-EP_Z2el0XllLVmQH1BdBfAMokhSyEzX4LK52&s=10", alt: "Mere Mehboob 2001" },
    { title: "Kun Bany Ga Carorpati", year: "2010", type: "youtube", videoId: "hrjIPoEoB-c", poster: "https://www.desimovies.biz/cdn/shop/products/kun_bany_ga_karorpati_copy_large.jpg?v=1489487291", alt: "Kun Bany Ga Carorpati" },
    { title: "Jaan Tere Naam", year: "1992", type: "youtube", videoId: "ykIcNqV5VEU", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRST8jEQOy9tnAxUakNGMp_jeRI7wJI3xSbcX7Olc5hqrz3Pwuoc5veRo&s=10", alt: "Jaan Tere Naam" },
    { title: "Janwar", year: "2010", type: "youtube", videoId: "vCsVVYAD_9U", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRrr-raOFJuM1hZ3DqWSb2-SbbRYaIc5JwgHDIM3RpuCV9kQJs_dL1ZHM&s=10", alt: "Janwar" },
    { title: "Ishq e Khuda", year: "2010", type: "youtube", videoId: "BK06jQl6C9A", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRRgNIA5xV9AB2y-ceygLfRJidzBQ-3VVFCQ&s", alt: "Ishq e Khuda" },
    { title: "Sangam", year: "2010", type: "youtube", videoId: "wmr2E61nVIE", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRoQ6sr0QHw-AsAn3JgR0illEDo5WFEdK3pUxxL4602PH4U1F2e-m9yDxsy&s=10", alt: "Sangam" },
    { title: "Choriyaan", year: "1998", type: "youtube", videoId: "BU49pUySNV8", poster: "https://upload.wikimedia.org/wikipedia/en/d/dc/Choorian_(1998_film).jpg", alt: "Choriyaan" },
    { title: "Khuda Kay Liye", year: "2007", type: "youtube", videoId: "916OdvhlkWc", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0uQHc2R0hCt7EafSpYDo94z7sIa-72bCJ-TaSwfN21dIxe53TXd6vGZLc&s=10", alt: "Khuda Kay Liye" },
    { title: "Dil Deewana Hai", year: "2010", type: "youtube", videoId: "b2Oi8JslQeI", poster: "https://www.desimovies.biz/cdn/shop/products/BookletCoverScan600pxl_2f5936cf-27be-43bd-bce4-34eb13a1ff40_large.jpg", alt: "Dil Deewana Hai" },
    { title: "Dunya Dekhy Gi", year: "2010", type: "youtube", videoId: "Cb2Oqu_yd6M", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrc4l98gouIW8uXuYHGFlA8cckgJ-c4J4hbsZtFZOUAyBdo2ddXtGtEEI&s=10", alt: "Dunya Dekhy Gi" },
    { title: "Tera Jado Chal Gaya", year: "2010", type: "youtube", videoId: "W_LU--OIMF0", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvIuFH39HmKrS0sF5gy2DAXKh9fCGhLC95WQ&s", alt: "Tera Jado Chal Gaya" },
    { title: "Hum Tumhare Hain", year: "2010", type: "youtube", videoId: "xhwV0GBTZ4c", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvR6GVnw4GFCUuxRzzQ4OZkDSo3a6u1pOquXjDzj01rkBhuiu6Z4seAIQk&s=10", alt: "Hum Tumhare Hain" },

    // ===== Vidly / stream movies =====
    { title: "Taxali-Gate 2024", year: "2024", type: "stream", streamUrl: "https://github.com/MuzammilShah51214/ZEE-TV-HD-DRAMAS/releases/download/Vip-2023/Taxali-Gate.mp4", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTSFvEnMebJjdCjDg2uvze8DKohhf-aScrPAXaEjBzMg&s=10", alt: "Taxali-Gate" },
    { title: "Vip-Movie_2024", year: "2024", type: "stream", streamUrl: "https://github.com/MuzammilShah51214/Movies.mp4/releases/download/Vip-Movie_2024/363041.mp4", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRoQFfpRGcRNcjwinaxQp7e5scqVkxKTjgePphHFUFmSw&s=10", alt: "Vip-Movie_2024" },
    { title: "PeechyToDekho 2022", year: "2022", type: "stream", streamUrl: "https://github.com/MuzammilShah51214/Movies.mp4/releases/download/PeechyToDekho/PeechyToDekho.mp4", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVFKShtP227VV-is_9ggcbIEz5EFhC_wGGMo5fRd_mRz1Y6wItIsr9RIAK&s=10", alt: "PeechyToDekho" },
    { title: "Chhalawa 2019", year: "2019", type: "stream", streamUrl: "https://d1jfc1x2reg057.cloudfront.net/titan/_definst_/vidly_vod/content/smil:video/pakistani/chhalawa-2019/movie/Chhalawa_2019.smil/index.m3u8", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQiL9uoKxtqR2W69j2Hh3sxbyuifpmDZ-nUHoHEFGDhQxpsX1glgIA1uqA&s=10", alt: "Chhalawa" },
    { title: "Parey Hut Love", year: "2019", type: "stream", streamUrl: "https://d1jfc1x2reg057.cloudfront.net/titan/_definst_/vidly_vod/content/smil:video/pakistani/parey_hut_love-2019/movie/Parey_Hut_Love_update_04.smil/index.m3u8", poster: "https://aryfilms.com/uploads/2021/04/Parey-Hut-Love-poster-360x618_c.jpg", alt: "Parey Hut Love" },
    { title: "London Nahi Jaunga", year: "2022", type: "stream", streamUrl: "https://1a-1791.com/video/fw/s8/2/y/P/p/c/yPpci.caa.mp4?u=0&b=0", poster: "https://upload.wikimedia.org/wikipedia/en/6/64/London_Nahi_Jaunga.JPG", alt: "London Nahi Jaunga" },
    { title: "Superstar 2019", year: "2019", type: "stream", streamUrl: "https://ucarecdn.com/6ded39d1-e764-4a29-a27f-0c169cd3ccdb/Superstar2019Urdu480pHDTV_wwwFullmazaOrg.mp4", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrTU8wieXStLGKIPLUAg1lwBgV-MzhzNWFSQ&s", alt: "Superstar 2019" },
    { title: "Chakker 2022", year: "2022", type: "stream", streamUrl: "https://ucarecdn.com/867a7839-5a0f-4833-9542-21be38ed40a5/Chakkar2022PakistaniFullMovieWatchOnlineFreeCloudypk.mp4", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0IXv99N987oq2iJCwlEsF2vi9Pg5CsA20Ig&s", alt: "Chakker 2022" },
    { title: "Thori Setting Thora Pyar", year: "2022", type: "stream", streamUrl: "https://ucarecdn.com/c2b40650-9688-44a8-846a-8ee4737cea64/ThoriSettingThoraPyar2022PakistaniFullMovieWatchOnlineFreeCloudypk.mp4", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAGkHDND2gNAneU9ziKD-Aze2qJLosjYSZmM8vSqU-8Or0adZUPBk1sLY&s=10", alt: "Thori Setting Thora Pyar" },
    { title: "Leech 2024", year: "2024", type: "stream", streamUrl: "https://d1jfc1x2reg057.cloudfront.net/titan/_definst_/vidly_vod/content/smil:video/movies/leech-2024/movie/Leech_Updated.smil/index.m3u8", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbsBYetIRq3b4InIxLZTrioJW9LtskTuWZwK1n70CLOaBdqiStREb3fHQ0&s=10", alt: "Leech 2024" },
    { title: "Na Baligh Afraad", year: "2024", type: "stream", streamUrl: "https://d1jfc1x2reg057.cloudfront.net/titan/_definst_/vidly_vod/content/smil:video/movies/na_baligh_afraad-2024/movie/Na_Baligh_Afraad.smil/index.m3u8", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQKg-tn5qqW0arMr13tVWcG7Q6lc6kKAxswoF3Odrnti8wl8OYk9ZgvVc&s=10", alt: "Na Baligh Afraad" },
    { title: "Hum Tum Aur Woo", year: "2024", type: "stream", streamUrl: "https://d1jfc1x2reg057.cloudfront.net/titan/_definst_/vidly_vod/content/smil:video/movies/hum_tum_aur_woo-2024/movie/Hum_Tum_Aur_Woo.smil/index.m3u8", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPeHB73KYLrejrRWCUsiOYjhqDrS9djNO4RyK3MIwK-okF4rr83qhgF-OO&s=10", alt: "Hum Tum Aur Woo" },
    { title: "Gunjal", year: "2023", type: "stream", streamUrl: "https://d1jfc1x2reg057.cloudfront.net/titan/_definst_/vidly_vod/content/smil:video/movies/pakistani/gunjal-2023/movie/Gunjal.smil/index.m3u8", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOEi8vAbZBbGzxDJjhhKbrhngxOVJyDPPtsmPWm3Yq2VdRprZxslGqp1Y&s=10", alt: "Gunjal" },
    { title: "Ramchand Pakistani", year: "2023", type: "stream", streamUrl: "https://d1jfc1x2reg057.cloudfront.net/titan/_definst_/vidly_vod/content/smil:video/movies/ramchand_pakistani-2023/movie/Ramchand_Pakistani.smil/index.m3u8", poster: "https://static.vidly.tv/image/movies/ramchand_pakistani-2023/movie/Ramchand_Pakistani_1280x720.jpg", alt: "Ramchand Pakistani" },
    { title: "Madaari", year: "2023", type: "stream", streamUrl: "https://d1jfc1x2reg057.cloudfront.net/titan/_definst_/vidly_vod/content/smil:video/movies/madaari-2023/movie/Madaari.smil/index.m3u8", poster: "https://static.vidly.tv/image/movies/madaari-2023/movie/Madaari_1280x720.webp", alt: "Madaari" },
    { title: "Daadal", year: "2023", type: "stream", streamUrl: "https://d1jfc1x2reg057.cloudfront.net/titan/_definst_/vidly_vod/content/smil:video/movies/daadal-2023/movie/Daadal.smil/index.m3u8", poster: "https://static.vidly.tv/image/movies/daadal-2023/movie/Daadal_1280x720.webp", alt: "Daadal" },
    { title: "Quaid-e-Azam Zindabad", year: "2022", type: "stream", streamUrl: "https://d1jfc1x2reg057.cloudfront.net/titan/_definst_/vidly_vod/content/smil:video/movies/pakistani/quaid_e_azam_zindabad-2022/movie/Quaid_E_Azam_Zindabaad.smil/index.m3u8", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcReKffm-__sD4RC2fyrDWRUh_M5kWOgWzuSJZ8-WxdD0QQwtn67X9dUE-dr&s=10", alt: "Quaid-e-Azam Zindabad" },
    { title: "Chaudhry", year: "2022", type: "stream", streamUrl: "https://d1jfc1x2reg057.cloudfront.net/titan/_definst_/vidly_vod/content/smil:video/movies/chaudhary-2022/movie/Chaudhary.smil/index.m3u8", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhnlrWqbUTQBfHBZyKIY-W3Vxe66IE8ANDLieGiFwFkveEso6_s-UkhGI&s=10", alt: "Chaudhry" },
    { title: "Ghabrana Nahi Hai", year: "2022", type: "stream", streamUrl: "https://d1jfc1x2reg057.cloudfront.net/titan/_definst_/vidly_vod/content/smil:video/music/ghabrana_nahi_hai-2022/movie/Ghabrana_Nahi_Hai.smil/index.m3u8", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSux2YgyVc48bvu9gMuxNI_aJCQMEOLJVeVX8IhUAPLVwCnQj6iO8Ny7YM&s=10", alt: "Ghabrana Nahi Hai" },
    { title: "Parde Mein Rehne Do", year: "2022", type: "stream", streamUrl: "https://d1jfc1x2reg057.cloudfront.net/titan/_definst_/vidly_vod/content/smil:video/movies/parde_mein_rehne_do-2022/movie/Parde_Mein_Rehne_Do.smil/index.m3u8", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQuM9lKzrnI1lwo8Rf4cw0mg0f2gFmS1CEd9c3lKclBKthJtBhbnXTrmwE&s=10", alt: "Parde Mein Rehne Do" },
    { title: "Dum Mastam", year: "2022", type: "stream", streamUrl: "https://d1jfc1x2reg057.cloudfront.net/titan/_definst_/vidly_vod/content/smil:video/movies/dum_mastam-2022/movie/Dum_Mastam.smil/index.m3u8", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3JaAefoekRBy5_5A6d959aTTuTrYFpEJICw&s", alt: "Dum Mastam" },
    { title: "Intezaar", year: "2022", type: "stream", streamUrl: "https://d1jfc1x2reg057.cloudfront.net/titan/_definst_/vidly_vod/content/smil:video/movies/intezaar-2022/movie/Intezaar.smil/index.m3u8", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwWTGXkzFvHMu8MvJWo81eGV2d6cOqBgKxLkQK60GqDeAV0ISdQo4hwkU&s=10", alt: "Intezaar" },
    { title: "Gol Gappo", year: "2022", type: "stream", streamUrl: "https://d1jfc1x2reg057.cloudfront.net/titan/_definst_/vidly_vod/content/smil:video/movies/golgappo-2022/movie/GolGappo.smil/index.m3u8", poster: "https://static.vidly.tv/image/movies/golgappo-2022/movie/GolGappo_1280x720.webp", alt: "Gol Gappo" },
    { title: "Khel Khel Mein", year: "2021", type: "stream", streamUrl: "https://d1jfc1x2reg057.cloudfront.net/titan/_definst_/vidly_vod/content/smil:video/music/khel_khel_mein-2021/movie/Khel_Khel_Mein.smil/index.m3u8", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTY6MF5cmRKVivq561c9Gu5pUrChbY8QrhKUw&s", alt: "Khel Khel Mein" },
    { title: "Adiala", year: "2021", type: "stream", streamUrl: "https://d1jfc1x2reg057.cloudfront.net/titan/_definst_/vidly_vod/content/smil:video/movie/adiala-2021/movie/Adiala.smil/index.m3u8", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbfuyXNeXS7PsBMxlKweSA5DbrnMGR9whdXyyGryE7dtHIfV0v9c4Rjcc&s=10", alt: "Adiala" },
    { title: "Lockdown 370", year: "2023", type: "stream", streamUrl: "https://d1jfc1x2reg057.cloudfront.net/titan/_definst_/vidly_vod/content/smil:video/movies/lockdown_370-2023/movie/Lockdown_370.smil/index.m3u8", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZlMNKxKZTz1VR44wvt7qNZTJue99EloselTU3nKIDD_Q4jhGQbSI2zCM&s=10", alt: "Lockdown 370" },
    { title: "DODA Part 1", year: "2022", type: "stream", streamUrl: "https://d1jfc1x2reg057.cloudfront.net/titan/_definst_/vidly_vod/content/smil:video/movies/doda-2022/movie/DODA_Part_01.smil/index.m3u8", poster: "https://static.vidly.tv/image/movies/doda-2022/movie/DODA_Part_01_1280x720.webp", alt: "DODA Part 1" },
    { title: "DODA Part 2", year: "2022", type: "stream", streamUrl: "https://d1jfc1x2reg057.cloudfront.net/titan/_definst_/vidly_vod/content/smil:video/movies/doda-2022/movie/DODA_Part_02.smil/index.m3u8", poster: "https://static.vidly.tv/image/movies/doda-2022/movie/DODA_Part_02_1280x720.webp", alt: "DODA Part 2" },
    { title: "Love Terha Hai", year: "2020", type: "stream", streamUrl: "https://d1jfc1x2reg057.cloudfront.net/titan/_definst_/vidly_vod/content/smil:video/movie/love_terha_hai-2020/movie/Love_Terha_Hai.smil/index.m3u8", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbTyjbodJJRmeleru9b6y4RBjrIH6Xu1L87xBkX8AfPyvcfGXEqWzWxMU&s=10", alt: "Love Terha Hai" },
    { title: "Tevar", year: "2019", type: "stream", streamUrl: "https://d1jfc1x2reg057.cloudfront.net/titan/_definst_/vidly_vod/content/smil:video/movies/tevar-2019/movie/Tevar.smil/index.m3u8", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKEu3ebTs-wyVJYTjQXMBeqEbbdRJU07AxmGqvr28T27A0O9azTj2UGRg&s=10", alt: "Tevar" },
    { title: "Baaji", year: "2019", type: "stream", streamUrl: "https://d1jfc1x2reg057.cloudfront.net/titan/_definst_/vidly_vod/content/smil:video/pakistani/baaji-2019/movie/Baaji.smil/index.m3u8", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSA9XUGgLZCYnAacACksQAi3OWIVPCWIp1rsg&s", alt: "Baaji" },
    { title: "Kataksha", year: "2019", type: "stream", streamUrl: "https://d1jfc1x2reg057.cloudfront.net/titan/_definst_/vidly_vod/content/smil:video/movies/kataksha-2019/movie/Kataksha.smil/index.m3u8", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTW8bCeCWr2Ic7M9bfow2g5zYiEnpbpqUcHeepDWYxYu3aaU7KZIcgloZI&s=10", alt: "Kataksha" },
    { title: "Wrong No. 2", year: "2019", type: "stream", streamUrl: "https://d1jfc1x2reg057.cloudfront.net/titan/_definst_/vidly_vod/content/smil:video/pakistani/wrong_no_2-2019/movie/Wrong_No_2.smil/index.m3u8", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcReigHve4cYwM5BJTEpazLKGHqkwuOlP9-s6Q&s", alt: "Wrong No. 2" },
    { title: "SherDil", year: "2019", type: "stream", streamUrl: "https://d1jfc1x2reg057.cloudfront.net/titan/_definst_/vidly_vod/content/smil:video/pakistani/sherdil-2019/movie/SherDil_Updated.smil/index.m3u8", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTl2XnU8jWtfG657cKSe1WOLIw50dCYH6ZZVVRWSC4tu746IaVbtt-qF5E&s=10", alt: "SherDil" },
    { title: "Load Wedding", year: "2018", type: "stream", streamUrl: "https://d1jfc1x2reg057.cloudfront.net/titan/_definst_/vidly_vod/content/smil:video/pakistani/load_wedding-2018/movie/Load_Wedding_2018.smil/index.m3u8", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNvz-P-3ivJ9CDEQcyFOyKsIs61C4MKrFyaFgDk7PDCOzxhTpnIfS55Ds&s=10", alt: "Load Wedding" },
    { title: "Motorcycle Girl", year: "2018", type: "stream", streamUrl: "https://d1jfc1x2reg057.cloudfront.net/titan/_definst_/vidly_vod/content/smil:video/movies/motorcycle_girl-2018/movie/Motorcycle_Girl.smil/index.m3u8", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNrAxhW4v7sTilNSE8R31jWp3AdOpm0KHW3Q&s", alt: "Motorcycle Girl" },
    { title: "Maan Jao Naa", year: "2018", type: "stream", streamUrl: "https://d1jfc1x2reg057.cloudfront.net/titan/_definst_/vidly_vod/content/smil:video/movies/maan_jao_naa-2018/movie/Maan_Jao_Naa.smil/index.m3u8", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwlhbcrdcWyd0ADJWBRHp41Rkvur2TBzVFNZs_ybEhyhpCWBIbmanJBe0&s=10", alt: "Maan Jao Naa" },
    { title: "Geo Sar Utha Kay", year: "2017", type: "stream", streamUrl: "https://d1jfc1x2reg057.cloudfront.net/titan/_definst_/vidly_vod/content/smil:video/pakistani/geo_sar_utha_kay-2017/movie/Geo_Sar_Utha_Kay.smil/index.m3u8", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYElAOWX3SQwdglDgYuhh0y7zWEPLDD8TN0A&s", alt: "Geo Sar Utha Kay" },
    { title: "Na Maloom Afraad 2", year: "2017", type: "stream", streamUrl: "https://d1jfc1x2reg057.cloudfront.net/titan/_definst_/vidly_vod/content/smil:video/pakistani/na_maloom_afraad_2-2017/movie/Na_Maloom_Afraad_2.smil/index.m3u8", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnjNEcXBbGRBrVa_2s5tILVuAzLuPh5RYMlkkqNmSh3CFGyEclsJ8bpw1f&s=10", alt: "Na Maloom Afraad 2" },
    { title: "Balu Mahi", year: "2017", type: "stream", streamUrl: "https://d1jfc1x2reg057.cloudfront.net/titan/_definst_/vidly_vod/content/smil:video/movies/balu_mahi-2017/movie/Balu_Mahi.smil/index.m3u8", poster: "https://upload.wikimedia.org/wikipedia/en/9/95/BaluMahi.jpg", alt: "Balu Mahi" },
    { title: "Oye Kuch Kar Guzar", year: "2016", type: "stream", streamUrl: "https://d1jfc1x2reg057.cloudfront.net/titan/_definst_/vidly_vod/content/smil:video/pakistani/oye_kuch_kar_guzar-2016/movie/Oye_Kuch_Kar_Guzar.smil/index.m3u8", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFtKGljXjbLefxwIF5jdWSGpLv7_uG5Po_jw&s", alt: "Oye Kuch Kar Guzar" },
    { title: "Lahore Se Aagey", year: "2016", type: "stream", streamUrl: "https://d1jfc1x2reg057.cloudfront.net/titan/_definst_/vidly_vod/content/smil:video/pakistani/lahore_se_aagey-2016/movie/Lahore_Se_Aagey.smil/index.m3u8", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQGSWZ3wNNPqCbDyh719v4CWi1aURalqeH_gqa9KxgQ8a9ECET5An70wE&s=10", alt: "Lahore Se Aagey" },
    { title: "Actor In Law", year: "2016", type: "stream", streamUrl: "https://d1jfc1x2reg057.cloudfront.net/titan/_definst_/vidly_vod/content/smil:video/pakistani/actor_in_law-2016/movie/Actor_In_Law.smil/index.m3u8", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQc6BDgXTbHEEu_YwoSksldCuowPASdMB1gyap0MUPuH1GWrr1TahQ2bHNz&s=10", alt: "Actor In Law" },
    { title: "Revenge of the Worthless", year: "2016", type: "stream", streamUrl: "https://d1jfc1x2reg057.cloudfront.net/titan/_definst_/vidly_vod/content/smil:video/movies/revenge_of_the_worthless-2016/movie/Revenge_Of_The_Worthless.smil/index.m3u8", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRULPzqHJ9iA4oUc8aHO3ihldXTl5OTFmWvdQmKChTLcv00X9-zkiHnVG4&s=10", alt: "Revenge of the Worthless" },
    { title: "Sawal 700 Crore Dollars Ka", year: "2016", type: "stream", streamUrl: "https://d1jfc1x2reg057.cloudfront.net/titan/_definst_/vidly_vod/content/smil:video/pakistani/sawal_700_crore_dollars_ka-2016/movie/Sawal_700_Crore_Dollars_Ka.smil/index.m3u8", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCVV0gMNhrlL7TH_9D-6XmqvVLLuFFUzMyUuPM8hc_7Ger8EDK7A_vQkF5&s=10", alt: "Sawal 700 Crore Dollars Ka" },
    { title: "Bachaana", year: "2016", type: "stream", streamUrl: "https://d1jfc1x2reg057.cloudfront.net/titan/_definst_/vidly_vod/content/smil:video/pakistani/bachaana-2016/movie/Bachaana_2016.smil/index.m3u8", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScdYihLhPUpwvZlWC6fH58SsvCDpd1R8pYCH_DKdLiPnSPDot2j1lpuh8S&s=10", alt: "Bachaana" },
    { title: "Ho Mann Jahaan", year: "2017", type: "stream", streamUrl: "https://d1jfc1x2reg057.cloudfront.net/titan/_definst_/vidly_vod/content/smil:video/pakistani/ho_mann_jahaan-2017/movie/Ho_Mann_Jahaan.smil/index.m3u8", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQq-yl2kfSXRlEHRZov1xRdSUhgmfNs3fe19z235c3Xvd-Rm_chVaju1l0&s=10", alt: "Ho Mann Jahaan" },
    { title: "Dekh Magar Pyar Se", year: "2015", type: "stream", streamUrl: "https://d1jfc1x2reg057.cloudfront.net/titan/_definst_/vidly_vod/content/smil:video/pakistani/dekh_magar_pyar_se-2015/movie/Dekh_Magar_Pyar_Se.smil/index.m3u8", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGCGwGDEweQV_ArmT07rUw3fx7VkjGxyTV7hmf7oxzHD4d0BUhU-4BZcw&s=10", alt: "Dekh Magar Pyar Se" },
    { title: "Shah", year: "2015", type: "stream", streamUrl: "https://d1jfc1x2reg057.cloudfront.net/titan/_definst_/vidly_vod/content/smil:video/pakistani/shah-2015/movie/Shah.smil/index.m3u8", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREtjxcPT1N10cVkuTTwEJVz-5OXefx1uhQzAwR7jdFaUvG0GaLW7PhhbI&s=10", alt: "Shah" },
    { title: "Karachi Se Lahore", year: "2015", type: "stream", streamUrl: "https://d1jfc1x2reg057.cloudfront.net/titan/_definst_/vidly_vod/content/smil:video/pakistani/karachi_se_lahore-2015/movie/Karachi_Se_Lahore.smil/index.m3u8", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRiid_rWfAZV04OleQDa48br0WnrYXd_XrUPcQ1MQHHtkq7pGA0r6gAnXmJ&s=10", alt: "Karachi Se Lahore" },
    { title: "Maya", year: "2015", type: "stream", streamUrl: "https://d1jfc1x2reg057.cloudfront.net/titan/_definst_/vidly_vod/content/smil:video/pakistani/maya-2015/movie/Maya.smil/index.m3u8", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtuMxbJb5Hr7XZYTxdWKz5-stLnFZagB3BZg&s", alt: "Maya" },
    { title: "Siyaah", year: "2013", type: "stream", streamUrl: "https://d1jfc1x2reg057.cloudfront.net/titan/_definst_/vidly_vod/content/smil:video/pakistani/siyaah-2013/movie/Siyaah.smil/index.m3u8", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQr8RAAr_M7bQCNJ3c5bix62P4-Vtlfkb9Pf9EGhr1qe0Jseu_FxMJQibM&s=10", alt: "Siyaah" },
    { title: "Ye Dil Aap Ka Hua", year: "2010", type: "stream", streamUrl: "https://github.com/MuzammilShah51214/MuzammilShah786/releases/download/Ye-dil-apka-hua/Pakistani.Movie._Ye.Dil.Aap.Ka.Hua_.Star.Cast.Javeed.Shaikh_.Momir.Rana_.Sana_.Saleem.Shaikh_.Veena.Malik_.Babar.Ali_.Badar.Khalil_.Ismail.Tara_.And.Sha.480P.mp4", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyLXG4zXVJOqfxzRTi9jBzlsnbfo0OeGd8F82ox7zI_oLOlQ26WLCT2iA&s=10", alt: "Ye Dil Aap Ka Hua" },
    { title: "Tu Jo Mila", year: "2022", type: "stream", streamUrl: "https://d1jfc1x2reg057.cloudfront.net/titan/_definst_/vidly_vod/content/smil:video/movies/tu_jo_mila-2022/movie/Tu_Jo_Mila.smil/index.m3u8", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-NEYUDCkmwOLF2ThnMN3lcSJ51X5Ntqwsm2q2675C-aRmp7vqYBHdIpw&s=10", alt: "Tu Jo Mila" },
    { title: "Jaana", year: "2022", type: "stream", streamUrl: "https://d1jfc1x2reg057.cloudfront.net/titan/_definst_/vidly_vod/content/smil:video/movies/jaana-2022/movie/Jaana.smil/index.m3u8", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRePS685KIPKnlObd4AyH9SUjKXcI3-1ZoC2yATInCG-djB0ddJpKkMe5zm&s=10", alt: "Jaana" },
    { title: "Dil Hai Tera Deewana", year: "2022", type: "stream", streamUrl: "https://d1jfc1x2reg057.cloudfront.net/titan/_definst_/vidly_vod/content/smil:video/movies/dil_hai_tera_deewana-2022/movie/Dil_Hai_Tera_Deewana.smil/index.m3u8", poster: "https://static.vidly.tv/image/movies/dil_hai_tera_deewana-2022/movie/Dil_Hai_Tera_Deewana_1280x720.jpg", alt: "Dil Hai Tera Deewana" },
    { title: "Umeed", year: "2022", type: "stream", streamUrl: "https://d1jfc1x2reg057.cloudfront.net/titan/_definst_/vidly_vod/content/smil:video/movies/umeed-2022/movie/Umeed.smil/index.m3u8", poster: "https://static.vidly.tv/image/movies/umeed-2022/movie/Umeed_1280x720.webp", alt: "Umeed" },
    { title: "Baseera", year: "2022", type: "stream", streamUrl: "https://d1jfc1x2reg057.cloudfront.net/titan/_definst_/vidly_vod/content/smil:video/movies/baseera-2022/movie/Baseera.smil/index.m3u8", poster: "https://static.vidly.tv/image/movies/baseera-2022/movie/Baseera_1280x720.webp", alt: "Baseera" },
    { title: "Andaaz", year: "2022", type: "stream", streamUrl: "https://d1jfc1x2reg057.cloudfront.net/titan/_definst_/vidly_vod/content/smil:video/movies/andaaz-2022/movie/Andaaz.smil/index.m3u8", poster: "https://static.vidly.tv/image/movies/andaaz-2022/movie/Andaaz_1280x720.webp", alt: "Andaaz" },
    { title: "Tu Mera Nahi", year: "2022", type: "stream", streamUrl: "https://d1jfc1x2reg057.cloudfront.net/titan/_definst_/vidly_vod/content/smil:video/movies/tu_mera_nahi-2022/movie/Tu_Mera_Nahi.smil/index.m3u8", poster: "https://static.vidly.tv/image/movies/tu_mera_nahi-2022/movie/Tu_Mera_Nahi_1661850852908_1280x720.webp", alt: "Tu Mera Nahi" },
    { title: "Tere Bina", year: "2022", type: "stream", streamUrl: "https://d1jfc1x2reg057.cloudfront.net/titan/_definst_/vidly_vod/content/smil:video/movies/tere_bina-2022/movie/Tere_Bina.smil/index.m3u8", poster: "https://static.vidly.tv/image/movies/tere_bina-2022/movie/Tere_Bina_1280x720.webp", alt: "Tere Bina" },
    { title: "Intezar", year: "2022", type: "stream", streamUrl: "https://d1jfc1x2reg057.cloudfront.net/titan/_definst_/vidly_vod/content/smil:video/movies/intezar-2022/movie/Intezar.smil/index.m3u8", poster: "https://static.vidly.tv/image/movies/intezar-2022/movie/Intezar_1280x720.webp", alt: "Intezar" },
    { title: "Aashiqui", year: "2022", type: "stream", streamUrl: "https://d1jfc1x2reg057.cloudfront.net/titan/_definst_/vidly_vod/content/smil:video/movies/aashiqui-2022/movie/Aashiqui.smil/index.m3u8", poster: "https://static.vidly.tv/image/movies/aashiqui-2022/movie/Aashiqui_1280x720.webp", alt: "Aashiqui" },
    { title: "Hawayein", year: "2022", type: "stream", streamUrl: "https://d1jfc1x2reg057.cloudfront.net/titan/_definst_/vidly_vod/content/smil:video/movies/hawayein-2022/movie/Hawayein.smil/index.m3u8", poster: "https://static.vidly.tv/image/movies/hawayein-2022/movie/Hawayein_1280x720.webp", alt: "Hawayein" },
    { title: "Ijazat", year: "2022", type: "stream", streamUrl: "https://d1jfc1x2reg057.cloudfront.net/titan/_definst_/vidly_vod/content/smil:video/movies/ijazat-2022/movie/Ijazat.smil/index.m3u8", poster: "https://static.vidly.tv/image/movies/ijazat-2022/movie/Ijazat_1280x720.webp", alt: "Ijazat" },
    { title: "Bas Ek Pal", year: "2022", type: "stream", streamUrl: "https://d1jfc1x2reg057.cloudfront.net/titan/_definst_/vidly_vod/content/smil:video/movies/bas_ek_pal-2022/movie/Bas_Ek_Pal.smil/index.m3u8", poster: "https://static.vidly.tv/image/movies/bas_ek_pal-2022/movie/Bas_Ek_Pal_1280x720.webp", alt: "Bas Ek Pal" },
    { title: "Inteqam", year: "2023", type: "stream", streamUrl: "https://d1jfc1x2reg057.cloudfront.net/titan/_definst_/vidly_vod/content/smil:video/movies/inteqam-2023/movie/Inteqam.smil/index.m3u8", poster: "https://static.vidly.tv/image/movies/inteqam-2023/movie/Inteqam_1280x720.webp", alt: "Inteqam" },
    { title: "Raqs", year: "2023", type: "stream", streamUrl: "https://d1jfc1x2reg057.cloudfront.net/titan/_definst_/vidly_vod/content/smil:video/movies/raqs-2023/movie/Raqs.smil/index.m3u8", poster: "https://static.vidly.tv/image/movies/raqs-2023/movie/Raqs_1280x720.webp", alt: "Raqs" },
    { title: "Ek Dil Hai", year: "2023", type: "stream", streamUrl: "https://d1jfc1x2reg057.cloudfront.net/titan/_definst_/vidly_vod/content/smil:video/movies/ek_dil_hai-2023/movie/Ek_Dil_Hai.smil/index.m3u8", poster: "https://static.vidly.tv/image/movies/ek_dil_hai-2023/movie/Ek_Dil_Hai_1280x720.webp", alt: "Ek Dil Hai" },
    { title: "Nadaniyaan", year: "2023", type: "stream", streamUrl: "https://d1jfc1x2reg057.cloudfront.net/titan/_definst_/vidly_vod/content/smil:video/movies/nadaniyaan-2023/movie/Nadaniyaan.smil/index.m3u8", poster: "https://static.vidly.tv/image/movies/nadaniyaan-2023/movie/Nadaniyaan_1280x720.webp", alt: "Nadaniyaan" },
    { title: "Tera Pyaar Hai Kaisa", year: "2023", type: "stream", streamUrl: "https://d1jfc1x2reg057.cloudfront.net/titan/_definst_/vidly_vod/content/smil:video/movies/tera_pyaar_hai_kaisa-2023/movie/Tera_Pyaar_Hai_Kaisa.smil/index.m3u8", poster: "https://static.vidly.tv/image/movies/tera_pyaar_hai_kaisa-2023/movie/Tera_Pyaar_Hai_Kaisa_1280x720.webp", alt: "Tera Pyaar Hai Kaisa" },
    { title: "Tum Mile", year: "2023", type: "stream", streamUrl: "https://d1jfc1x2reg057.cloudfront.net/titan/_definst_/vidly_vod/content/smil:video/movies/tum_mile-2023/movie/Tum_Mile.smil/index.m3u8", poster: "https://static.vidly.tv/image/movies/tum_mile-2023/movie/Tum_Mile_1280x720.webp", alt: "Tum Mile" },
    { title: "Jinnah (Urdu)", year: "1998", type: "stream", streamUrl: "https://d1jfc1x2reg057.cloudfront.net/titan/_definst_/vidly_vod/content/smil:video/movies/jinnah-1998/movie/Jinnah_Export_Urdu.smil/index.m3u8", poster: "https://static.vidly.tv/image/pakistani/jinnah/movie/jinnah_urdu_1_1280x720.webp", alt: "Jinnah (Urdu)" }
  ];

  
  window.renderProtectedMovies = function () {
    const grid = document.getElementById("movieGrid");
    const countEl = document.getElementById("movie-count");
    if (!grid) return;

    grid.innerHTML = "";

    if (!isAuthorized) {
      grid.innerHTML = `<p style="padding:16px;color:#ff4d6d;">Movies are only available on the official GitHub Pages website.</p>`;
      if (countEl) countEl.textContent = "0 titles";
      return;
    }

    moviesData.forEach((movie) => {
      const card = document.createElement("div");
      card.className = "stream-option";
      card.dataset.title = movie.title;
      card.dataset.year = movie.year;
      card.dataset.fav = "false";

      card.addEventListener("click", function () {
        if (typeof loadPlayer === "function") {
          loadPlayer(movie.streamUrl, movie.title);
        }
      });

      const favBtn = document.createElement("button");
      favBtn.className = "fav-btn";
      favBtn.type = "button";
      favBtn.title = "Add to Favorites";
      favBtn.textContent = "♡";
      favBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        if (typeof toggleFavorite === "function") {
          toggleFavorite(favBtn);
        }
      });

      const overlay = document.createElement("div");
      overlay.className = "watching-overlay";
      overlay.innerHTML = `<span class="watching-pill">Watching</span>`;

      const img = document.createElement("img");
      img.src = movie.poster;
      img.alt = movie.alt;
      img.loading = "lazy";

      const titleP = document.createElement("p");
      titleP.textContent = movie.title;

      card.appendChild(favBtn);
      card.appendChild(overlay);
      card.appendChild(img);
      card.appendChild(titleP);
      grid.appendChild(card);
    });

    if (typeof updateFavoriteButtons === "function") {
      updateFavoriteButtons();
    }
    if (typeof applyFilterAndSort === "function") {
      applyFilterAndSort();
    }
  };
})();
