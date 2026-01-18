const movies = [
    {
        name: "10 Cloverfield Lane",
        img: "https://upload.wikimedia.org/wikipedia/en/0/0e/10_Cloverfield_Lane.png",
        description: "YESSSSSSSSSSS I really like this movie. It has just the right amount of everything and kept me on the edge of my seat the whole time.",
        rating: "checkMark.png",
        ratingAlt: "Check Mark"
    },
    {
        name: "Afraid",
        img: "https://m.media-amazon.com/images/M/MV5BYjk2YjRhMGUtOGVjOC00ZTA0LTlhYzUtY2Y5OWZhYzQ0NmJkXkEyXkFqcGc@._V1_.jpg",
        description: "Hmmmmmmm. It's going to be a no from me. I didn't really like the plot or the ending, which is essentially the whole movie. Therefore, I did not like the movie.",
        rating: "bigX.png",
        ratingAlt: "Big X"
    },
    {
        name: "Alone",
        img: "https://images.justwatch.com/poster/318509516/s718/alone-2018.jpg",
        description: "I didn't really like this one. It was another one of those thrillers where the killer seems to get away with everything and it becomes more frustrating than fun to watch.",
        rating: "bigX.png",
        ratingAlt: "Big X"
    },
    {
        name: "American Psycho",
        img: "https://resizing.flixster.com/yYOBjRSNr4t1TSwSL8AU6cZ1xz4=/fit-in/705x460/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p24116_p_v8_aa.jpg",
        description: "No no no no no no no. No. There was so much filth in this movie. The plot was not worth sifting through all the trash.",
        rating: "bigX.png",
        ratingAlt: "Big X"
    },
    {
        name: "Black Swan",
        img: "https://m.media-amazon.com/images/I/61z-zAxE0wL._AC_UF894,1000_QL80_.jpg",
        description: "This one was stupid. I really didn't like the plot and there was a lot of violence, language, and sexual content. If the ending and overall plot was good I could've MAYBE looked past the other stuff. But nah.",
        rating: "bigX.png",
        ratingAlt: "Big X"
    },
    {
        name: "Blink Twice",
        img: "https://upload.wikimedia.org/wikipedia/en/thumb/5/56/Blink_Twice_poster.jpeg/250px-Blink_Twice_poster.jpeg",
        description: "I enjoyed this movie overall. I didn't like the violence or sexual innuendos but the plot was good and made you think. I like how it was a new concept I'd never seen before!",
        rating: "checkMark.png",
        ratingAlt: "Check Mark"
    },
    {
        name: "Bird-Box",
        img: "https://upload.wikimedia.org/wikipedia/en/thumb/b/bd/Bird_Box_%28film%29.png/220px-Bird_Box_%28film%29.png",
        description: "This one was a cool new concept which I really liked. I wish it was less violent but overall a good movie and you guessed it, made me think!",
        rating: "checkMark.png",
        ratingAlt: "Check Mark"
    },
    {
        name: "Brightburn",
        img: "https://m.media-amazon.com/images/M/MV5BZjM2YmQ1MzQtOWUzMC00N2I4LTk2NTktMDU3MjM3NDA0NmFhXkEyXkFqcGc@._V1_.jpg",
        description: "I was very hopeful for this one but it sucked. It was extremely violent and I really didn't like the ending of the movie nor the actions of a lot of the characters.",
        rating: "bigX.png",
        ratingAlt: "Big X"
    },
    {
        name: "Cabin in the Woods",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLT_FFqT2oYMMhYNCM4ivbHn7AevoyQBARMw&s",
        description: "Genuinely, what the heck is even this movie. It's so violent and also the ending is super weird. I did not like this one!",
        rating: "bigX.png",
        ratingAlt: "Big X"
    },
    {
        name: "Carry-On",
        img: "https://www.rogerebert.com/wp-content/uploads/2024/12/MV5BZDQwMjUzYWItOWFlYS00ZmJmLWFhNWUtMjY1NzkxM2M5ODg1XkEyXkFqcGc@._V1_-jpg.webp",
        description: "Yes yes yes! Not only was the plot pretty decent, it wasn't too violent either!",
        rating: "checkMark.png",
        ratingAlt: "Check Mark"
    },
    {
        name: "Circle",
        img: "https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p12253314_p_v10_ab.jpg",
        description: "I don't know why but this one gets me so good. It just is pure sociology/psychology and it is so cool to me that the entirety of the movie takes place in one location. I wasn't bored once during this movie.",
        rating: "checkMark.png",
        ratingAlt: "Check Mark"
    },
    {
        name: "Cube",
        img: "https://m.media-amazon.com/images/M/MV5BMTQ4ODAyNTg1NF5BMl5BanBnXkFtZTYwOTY2OTI5._V1_.jpg",
        description: "It was a very interesting concept and I liked how it made me think. However it is just extremely violent and I didn't like that.",
        rating: "bigX.png",
        ratingAlt: "Big X"
    },
    {
        name: "Deja Vu",
        img: "https://m.media-amazon.com/images/M/MV5BMTczMjBmNTMtNjRmMC00NWJjLWI3YTEtNTcyNGVhMWE0NGE3XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
        description: "I really liked the idea behind this and the 2000s cinematography. However, I felt that everything was diminished by the main character's motivations which I didn't understand.",
        rating: "bigX.png",
        ratingAlt: "Big X"
    },
    {
        name: "Don't Worry Darling",
        img: "https://upload.wikimedia.org/wikipedia/en/4/4c/Don%27t_Worry_Darling_Poster_2.jpg",
        description: "This honestly was really good. It had a good plot and twist in it but it kind of dragged on and had some unnecessary scenes. I also didn't like the sexual scenes that I had to keep skipping.",
        rating: "checkMark.png",
        ratingAlt: "Check Mark"
    },
    {
        name: "Drop",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwVBN4wBUFyPtUuQnUfq7UUNuKS7g2mG67Ag&s",
        description: "I liked this one! It was kind of unrealistic, but not in a bad way so I didn't mind. I had a good time watching it.",
        rating: "checkMark.png",
        ratingAlt: "Check Mark"
    },
    {
        name: "Escape Room",
        img: "https://m.media-amazon.com/images/I/91CVLmjQVJL.jpg",
        description: "I liked this one. It wasn't too violent and didn't have too much language. And the plot was enough to get me thinking. I like it!",
        rating: "checkMark.png",
        ratingAlt: "Check Mark"
    },
    {
        name: "Escape Room: Tournament of Champions",
        img: " https://upload.wikimedia.org/wikipedia/en/3/36/Escape_Room_Tournament_of_Champions_Movie_Poster.jpg",
        description: "This was another good movie! I enjoyed it, it felt very similar to the first one. I liked the twists both towards the beginning and end!",
        rating: "checkMark.png",
        ratingAlt: "Check Mark"
    },
    {
        name: "Fall",
        img: "https://upload.wikimedia.org/wikipedia/en/thumb/2/2a/Fall_%282022_film%29.jpg/250px-Fall_%282022_film%29.jpg",
        description: "Yessss. Yessss. So good! I loved it. The plot was so good and it still has me intrigued.",
        rating: "checkMark.png",
        ratingAlt: "Check Mark"
    },
    {
        name: "Fear",
        img: "https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p17926_p_v10_ak.jpg",
        description: "No. Really dumb and I didn't like the main character. I didn't enjoy the plot and I didn't enjoy the violence or sex scenes.",
        rating: "bigX.png",
        ratingAlt: "Big X"
    },
    // 
    {
        name: "Final Destination",
        img: "https://m.media-amazon.com/images/M/MV5BMjE1MjlmOWYtYzdjMS00OTgwLThjMDctZWU4N2FkZjgyNTJiXkEyXkFqcGc@._V1_.jpg",
        description: "I absolutely love this series. It truly is so engaging and makes me think. I never know what is coming next and I am always surprised! Love love love!",
        rating: "checkMark.png",
        ratingAlt: "Check Mark"
    },
    {
        name: "Five Nights at Freddys",
        img: "https://m.media-amazon.com/images/I/71LcVhJz3DL.jpg",
        description: "I had no issues with this movie. It was a solid, suspenseful, entertaining movie! I would watch it again.",
        rating: "checkMark.png",
        ratingAlt: "Check Mark"
    },
    {
        name: "Five Nights at Freddy's 2",
        img: "https://assets-prd.ignimgs.com/2025/11/05/five-nights-at-freddys-two-ver3-xlg-1762364698091.jpg",
        description: "I loved this one! It felt very connected to the first one and kept me on the edge of my seat the whole time. I was also so excited to see that there will be a third one!",
        rating: "checkMark.png",
        ratingAlt: "Check Mark"
    },
    {
        name: "Fractured",
        img: "https://m.media-amazon.com/images/M/MV5BMDViOTQwZDMtNjBiMS00YzU4LTllNGUtM2YwNjk4NGMwOTk3XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
        description: "Yeah! It gave me everything I was looking for. It had me questioning everything and the ending was great.",
        rating: "checkMark.png",
        ratingAlt: "Check Mark"
    },
    {
        name: "The Fugitive",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4jPOzbzH36kzPaUG1FNfwnG-LHDwxH2HPmA&s",
        description: "This one was good. I'll be so for real I don't remember it very well but I remember being intrigued and enjoying it without complaint.",
        rating: "checkMark.png",
        ratingAlt: "Check Mark"
    },
    {
        name: "The Game",
        img: "https://upload.wikimedia.org/wikipedia/en/2/22/The_Game_film_poster.jpg",
        description: "Man, I'm so upset with this movie, it really had the potential to be amazing but the end just completely ruined it. I would love the movie if it had a completely different ending.",
        rating: "bigX.png",
        ratingAlt: "Big X"
    },
    {
        name: "Get Out",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwVUa0MLfQhecjzycEya--49wFAlsuqyxS7w&s",
        description: "I liked this one! It had a really good plot that was very original and it made me think. I didn't enjoy the violence towards the end but it felt justified so I was more okay with it I think.",
        rating: "checkMark.png",
        ratingAlt: "Check Mark"
    },
    {
        name: "The Gift",
        img: "https://upload.wikimedia.org/wikipedia/en/9/97/The_Gift_2015_Film_Poster1.png",
        description: "Ehh it made me feel icky and I don't think I liked the decisions that ANY of the characters made. The only redeeming quality was Jason Bateman.",
        rating: "bigX.png",
        ratingAlt: "Big X"
    },
    {
        name: "Halloween",
        img: "https://upload.wikimedia.org/wikipedia/en/a/af/Halloween_%281978%29_theatrical_poster.jpg",
        description: "Honestly, I was expecting this to be way better than it was. It was so slow, which is probably normal for it's time though. Not great, but it got me laughing a couple times just because of how he was lurking everywhere!",
        rating: "bigX.png",
        ratingAlt: "Big X"
    },
    {
        name: "Happy Death Day",
        img: "https://www.movieposters.com/cdn/shop/products/f0e1c31c2376ca212fbef6c037ac6726_5b8025b9-1a78-43b6-9adc-b099f5afaffb_480x.progressive.jpg?v=1573651291",
        description: "This is a really good one. It is suspenseful but also has humor and funny moments. I liked it a lot and have watched it several times!",
        rating: "checkMark.png",
        ratingAlt: "Check Mark"
    },
    {
        name: "Hypnotic",
        img: "https://m.media-amazon.com/images/M/MV5BMGI4YzJmYmQtZWFjMC00ZDRhLWE3ZjgtM2E4YTJlNjkxMmM1XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
        description: "This one was pretty good. I don't know why but it wasn't super memorable but I don't have any problems with it. It was pretty average.",
        rating: "checkMark.png",
        ratingAlt: "Check Mark"
    },
    {
        name: "The Island",
        img: "https://m.media-amazon.com/images/I/71ugYlYCs0L._AC_UF894,1000_QL80_.jpg",
        description: "I didn't particularly enjoy this one, it was okay. It just felt too slow and wasn't engaging enough for me. Didn't have a wow factor.",
        rating: "bigX.png",
        ratingAlt: "Big X"
    },
    {
        name: "IT",
        img: "https://m.media-amazon.com/images/M/MV5BZGZmOTZjNzUtOTE4OS00OGM3LWJiNGEtZjk4Yzg2M2Q1YzYxXkEyXkFqcGc@._V1_.jpg",
        description: "I knew this movie was very popular so I wanted to watch and get a taste for it. Honestly, not my thing. It was just kinda violent and weird and eerie. Didn't make me feel good inside. So I don't think I will ever watch it again.",
        rating: "bigX.png",
        ratingAlt: "Big X"
    },
    {
        name: "IT Chapter Two",
        img: "https://m.media-amazon.com/images/I/81czMTo9y1L._AC_UF1000,1000_QL80_.jpg",
        description: "Well, since I watched the first one I just had to watch the second one so I could see how things were resolved. I can't quite tell if the second one was scarier but it was most definitely weirder. I'm glad things got resolved but the movie just made me feel icky like the first one.",
        rating: "bigX.png",
        ratingAlt: "Big X"
    },
    {
        name: "Leave the World Behind",
        img: "https://dnm.nflximg.net/api/v6/2DuQlx0fM4wd1nzqm5BFBi6ILa8/AAAAQVq22SLv3P2Y08ugPkQZCVIrFGuzr8tuSZ3KmNmsMs26VcWgOcxn0a30LUcWGIBOO1dsXZ5dBirPp5uJcIPAO38KqoMYAnkcF3jv5op297DsDnYPTlldkVpXRoy5uyE2z2irr1lOQq7M0H24g_IVVWAD.jpg?r=50a",
        description: "No no no. It was a waste of my time. Nothing happened the entire movie, it literally was just slow and eerie and boring.",
        rating: "bigX.png",
        ratingAlt: "Big X"
    },
    {
        name: "Level 16",
        img: "https://upload.wikimedia.org/wikipedia/en/7/73/Level_16_%282018_film_poster%29.jpg",
        description: "I don't really remember much from this movie. It was just kind of weird honestly. I mean the reveal of what was going on was kind of cool I guess but that's it.",
        rating: "bigX.png",
        ratingAlt: "Big X"
    },
    {
        name: "The Long Walk",
        img: "https://m.media-amazon.com/images/M/MV5BNmE4YmIxNWQtMzJhMy00NDI5LWFmYjEtMGYyMmFhNzdjODVmXkEyXkFqcGc@._V1_.jpg",
        description: "I actually really enjoyed this movie. I liked the concept and execution of it. The only downside was the gore and swearing, but that was it.",
        rating: "checkMark.png",
        ratingAlt: "Check Mark"
    },
    {
        name:"Ma",
        img: "https://filmfestivaltoday.com/wp-content/images/MA-poster_02.jpg",
        description: "Eh. I didn't like how violent it got in the end and the plot was mid but it was entertaining I guess. I don't think I would recommend this as a must watch though.",
        rating: "bigX.png",
        ratingAlt: "Big X"
    },
    {
        name: "Memento",
        img: "https://s3.amazonaws.com/nightjarprod/content/uploads/sites/249/2024/12/17151214/nWtySDlffTfwAa0rSfq61o33ZXV-scaled.jpg",
        description: "It's been a hot sec but this one was super unique and a fun watch. It incorporated mystery and a new concept wrapped in one. I loved it!",
        rating: "checkMark.png",
        ratingAlt: "Check Mark"
    },
    {
        name: "Missing",
        img: "https://musicart.xboxlive.com/7/321a6500-0000-0000-0000-000000000002/504/image.jpg",
        description: "I really liked the plot and that the entire movie was like it was on a computer screen. Overall a really good movie and I enjoyed it!",
        rating: "checkMark.png",
        ratingAlt: "Check Mark"
    },
    {
        name: "Nerve",
        img: "https://m.media-amazon.com/images/I/81qbeAH6sVL._AC_UF1000,1000_QL80_.jpg",
        description: "I enjoyed this movie, the plot was actually pretty good and made sense. I liked it!",
        rating: "checkMark.png",
        ratingAlt: "Check Mark"
    },
    {
        name: "Nightcrawler",
        img: "https://play-lh.googleusercontent.com/oyiuUW9RcvflGhrLk8eZ6I-zDPALJ3N9T4jfi5kBVO_Zh_onwdihIo3S3tsNqY5fh8Zd",
        description: "I just remember being bored and trying not to fall asleep. I thought Jake Gyllenhall did a great job of acting like a crazy person but overall I might need to watch it again because I just remember not loving it.",
        rating: "bigX.png",
        ratingAlt: "Big X"
    },     
    {
        name: "No Exit",
        img: "https://gruesomemagazine.com/wp-content/uploads/sites/6/2022/03/No-Exit-Poster-2-1-e1645203912981.jpg",
        description: "AHHHHH honestly so good. The plot was really good and suspenseful. Loved the twist in the movie!",
        rating: "checkMark.png",
        ratingAlt: "Check Mark"
    },
    {
        name: "Old",
        img: "https://upload.wikimedia.org/wikipedia/en/9/99/Old_%28film%29_poster.jpg",
        description: "I don't know why everyone dogs on this one, I enjoyed it from start to finish. I thought it was a very interesting concept and kept me entertained the whole time.",
        rating: "checkMark.png",
        ratingAlt: "Check Mark"
    },
    {
        name: "Parasite",
        img: "https://m.media-amazon.com/images/M/MV5BYjk1Y2U4MjQtY2ZiNS00OWQyLWI3MmYtZWUwNmRjYWRiNWNhXkEyXkFqcGc@._V1_.jpg",
        description: "Idk why everyone is obsessed with this one. Maybe because it was made in a different country and everyone wants to feel cool? Idk it was mid and there were some scenes that scarred me.",
        rating: "bigX.png",
        ratingAlt: "Big X"
    },
    {
        name: "The Platform",
        img: "https://m.media-amazon.com/images/M/MV5BYjUyZjNmYmMtNjA1My00ZWMyLTliZGQtODgzZjIxM2Y4NGI1XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
        description: "This was a really interesting concept to watch, I really did not like the violence though, as it dominated the entire film. I can't really remember the ending, which is weird... Idk man, this was a watch once maybe even never kind of movie.",
        rating: "bigX.png",
        ratingAlt: "Big X"
    },
    {
        name: "Run",
        img: "https://upload.wikimedia.org/wikipedia/en/4/45/Run_poster.jpeg",
        description: "I like! It was the right amount of everything. Not too much violence or language. A good plot that also made you think!",
        rating: "checkMark.png",
        ratingAlt: "Check Mark"
    },
    {
        name: "Scream",
        img: "https://m.media-amazon.com/images/I/5127F505WAL._AC_UF1000,1000_QL80_.jpg",
        description: "I wish I could've seen this movie before it was spoiled to me who the killers were. I can't quite decide if I liked this one or not. Overall, I think slashers just aren't my thing. I'm giving it the benefit of the doubt, here's a free checkmark.",
        rating: "checkMark.png",
        ratingAlt: "Check Mark"
    },
    {
        name: "Seven",
        img: "https://prod5.agileticketing.net/images/user/loft_4255/se7en_tmdb-191nkfp0ehp3uivwqgpbfmi4lv9_thumb.jpg",
        description: "I liked it but I didn't love it. I enjoyed the plot and the idea behind the movie. I just didn't really like the ending and I didn't feel like it had a proper conclusion.",
        rating: "checkMark.png",
        ratingAlt: "Check Mark"
    },
    {
        name: "The Shining",
        img: "https://s3.amazonaws.com/nightjarprod/content/uploads/sites/192/2022/05/05152719/b6ko0IKC8MdYBBPkkA1aBPLe2yz.jpg",
        description: "I don't know why the heck this movie is so popular. It was so bad! It was just really boring, slow, and weird. It was a waste of my time.",
        rating: "bigX.png",
        ratingAlt: "Big X"
    },
    {
        name: "Shutter Island",
        img: "https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p3531967_p_v13_an.jpg",
        description: "Yassssssss. People rave about this movie and for good reason! It has a stellar plot and really makes you think. I didn't like the language and violence but it didn't detract from the point of the movie.",
        rating: "checkMark.png",
        ratingAlt: "Check Mark"
    },
    {
        name: "Signs",
        img: "https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p30099_p_v8_ad.jpg",
        description: "No, just no. The plot sucks and it isn't even interesting to watch. It is so boring and the ending is stupid too.",
        rating: "bigX.png",
        ratingAlt: "Big X"
    },
    {
        name: "The Silence of the Lambs",
        img: "https://upload.wikimedia.org/wikipedia/en/8/86/The_Silence_of_the_Lambs_poster.jpg",
        description: "I had high expectations for this movie but ended up disappointed. I was so frustrated because some of the plot just seemed implausible. It was also just weird and there was nothing for me to like about it.",
        rating: "bigX.png",
        ratingAlt: "Big X"
    },
    {
        name: "Sinners",
        img: "https://m.media-amazon.com/images/M/MV5BNjIwZWY4ZDEtMmIxZS00NDA4LTg4ZGMtMzUwZTYyNzgxMzk5XkEyXkFqcGc@._V1_.jpg",
        description: "I was hyped for this one because I heard good things but I didn't really like it all that much. To start, I'm not a huge vampire person, and second, the first half was really slow. But the end scene was awesome!",
        rating: "bigX.png",
        ratingAlt: "Big X"
    },
    {
        name: "The Sixth Sense",
        img: "https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p23611_p_v8_ah.jpg",
        description: "This one is just amazing, very well done, well paced, and I could watch it again and again.",
        rating: "checkMark.png",
        ratingAlt: "Check Mark"
    },
    {
        name: "Speak No Evil",
        img: "https://www.peacocktv.com/dam/growth/assets/Campaign/P1/speak-no-evil/speak-no-evil-vertical.jpg?downsize=1200:*&output-format=webp&output-quality=70",
        description: "Another unique concept! I enjoyed this, however I began to be frustrated by the characters actions because I felt like I would do something completely different in their shoes. It just didn't hit.",
        rating: "bigX.png",
        ratingAlt: "Big X"
    },
    {
        name: "Split",
        img: "https://m.media-amazon.com/images/M/MV5BNTZjNmVjMzAtZjg2Mi00MWNmLTk5NTItOTExZDYwNTE2YmExXkEyXkFqcGc@._V1_.jpg",
        description: "This was actually pretty good! I really liked the psychology behind it, even if it may not be completely accurate. The only thing I would say is the end was actually kind of scary and scarred me lowkey but I still enjoyed it.",
        rating: "checkMark.png",
        ratingAlt: "Check Mark"
    },
    {
        name:"Trap",
        img: "https://resizing.flixster.com/IIyeKaClpiCxL8Qe4ewJA1bg6uQ=/fit-in/705x460/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p26478047_v_h9_am.jpg",
        description: "This movie sucked. It had potential to be really good, in fact, I really liked the first half of it but the second half got annoying and ridiculous. I don't wanna watch it again.",
        rating: "bigX.png",
        ratingAlt: "Big X"
    },
    {
        name: "Unbreakable",
        img: "https://m.media-amazon.com/images/S/pv-target-images/95f48c6cca01dfc95c51d0d6624c77c2c91cb92afdd01884c516a46a514dfcc6.jpg",
        description: "I liked this one. It was a bit slow but it was overall a cool concept and I liked the surpise at the end!",
        rating: "checkMark.png",
        ratingAlt: "Check Mark"
    }, 
    {
        name: "Unhinged",
        img: "https://m.media-amazon.com/images/I/91f4akao9mL.jpg",
        description: "Nah I didn't like it. The plot wasn't good enough for me and it became so predictable and just plain frustrating. It was like too impossible to be believable.",
        rating: "bigX.png",
        ratingAlt: "Big X"
    },
    {
        name: "Us",
        img: "https://play-lh.googleusercontent.com/3a6ZV1MgQ4iLwpU0rWUO-KO0VVW0NdEj7V8xjNk-mraZ66SIXbO-Ca08uUm82KnCPyzQowGr5bHGsgJAuZ0=w240-h480-rw",
        description: "Another fire movie. The plot is so good and it is just very fun to watch. Not too slow and not too fast. A great movie!",
        rating: "checkMark.png",
        ratingAlt: "Check Mark"
    },
    {
        name: "Vertigo",
        img: "https://s3.amazonaws.com/nightjarprod/content/uploads/sites/192/2024/06/26170546/15uOEfqBNTVtDUT7hGBVCka0rZz.jpg",
        description: "I was really excited for this one because I heard there was a crazy twist. But honestly it was very underwhelming. Probably because it was a movie from the 50s. Plus I just didn't relate to any of the characters nor care about them.",
        rating: "bigX.png",
        ratingAlt: "Big X"
    },
    {
        name: "Watcher",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJuHO4qz5psfFlF_Pbxf7djIIQIVayJ16sYg&s",
        description: "Please just close your blinds at night and keep to yourself. I didn't enjoy this one at all.",
        rating: "bigX.png",
        ratingAlt: "Big X"
    },
    {
        name: "The Woman in the Window",
        img: "https://themoviespoiler.com/wp-content/uploads/2021/05/woman_in_the_window.jpg",
        description: "Hmmmm I don't remember much because all I can remember is something really violent at the end. So I think it was good but it overall was slow and just creepy.",
        rating: "bigX.png",
        ratingAlt: "Big X"
    },
];

export default movies;
