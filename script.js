const reasons = {

1:"You always make me laugh",
2:"You always make the effort to give your time the best you can",
3:"You always manage to give me butterflies ober the phone",
4:"Distance doesnt stop us from  including eachother from our lives",
5:"Your stupid jokes that make me laugh all the time",
6:"How close we feel to one another even though we are miles apart",
7:"You remember little details i told you before that i even forgot i told you",
8:"When you baby me and make me feel like your little girl",
9:"The playlist you made for me",
10:"Your voice is so soothing i instantly feel 10x better when i hear it",
11:"You know me so well that you know when im upset",
12:"The rare moments where youre actually sweet and gentle with me",
13:"How you handle stress perfectly under any circumstamces",
14:"How you never let me win purposely because you know it feels better when i beat fyou fr lol",
15:"When you talk about your interests like football and your video games",
16:"When you stream and I can just listen to your voice and watch you beat other peoples asses",
17:"When your protective over me",
18:"When you genuinely care  about me and ask with genuine worry and not because you feel forced to care",
19:"When you look EXTRA handsome and delicious when you have just woken up",
20:"Your sexy ass goatee",
21:"When you look at me with love in your eyes",
22:"When you randomly tell me that you love me",
23:"When you reassure me and tell me things i already know so i can feel better",
24:"That all love songs make me think of you instantly",
25:"The effort ive seen from you to speak to all the people in my circle, especially with my family",
26:"You make me believe in forever",
27:"The fact that no one could ever replace the space you hold within my heart",
28:"When you help me calm down when i stress out fro the smallest things to the biggest",
29:"When we sleep on the the phone together",
30:"When we play uno of roblox hehe",
31:"The most beautiful flowers you have sent me before still on my instagram highlights even though you took down the one of me but i still want everyone to see how much you love me",
32:"The fact you encourage me to text you as much as i want to and you dont mind at all",
33:"When we watched movies and shows together",
34:"I love when we talk about our futures together",
35:"When you tell me you want to marry me",
36:"You chose me over some cali hoe bitch<3",
37:"The way you brough beauty back into me",
38:"When you make me feel pretty with no makeup",
39:"When you lock tf in your game and your mouth slighly opens like the cutie you are",
40:"The way we give eachother kisses through the phone",
41:"Your the only person i wanna spend my time with after a long, tiring day",
42:"When you were obessed with me in the beginning",
43:"When you give me compliments when i send you photos of myself",
44:"When we can laugh and joke like idiots",
45:"When you trust me with things you couldnt just tell anybody",
46:"When you stay up longer just to talk to me",
47:"You never complained about how expensive it will be to see me, just that you wanna be in a responsible place to be able to",
48:"Everytime i go to sleep i imagine a scenario of us, while prtending to be sleeping on your chest",
49:"When you give me another chance each time i loose a bet we did on uno",
50:"When you admit youre wrong and im right",
51:"When you are patient with me",
52:"That you are the person I wanna call no matter where tf I am",
53:"When i wake up i instantly check my phoen to see if i got anything from you",
54:"When you tell me all the things you're gonna do to me..tehe",
55:"That no matter where I am, I always think about if you were right there with me",
56:"When you send me tiktoks",
57:"When you send me reels",
58:"When you manage to make me laugh even i could be crying my eyes out",
59:"When i reread our messages from before just to read all the sweet messages you have sent me",
60:"When you say you miss me",
61:"When i get a random call from you",
62:"When you call me back after i got mad at you for something",
63:"The fact my camera roll  is basically full of you from our facetimes hehe",
64:"When i miss you and i watch the live photos of you im always automatically smiling",
65:"When you heart all my messages",
66:"When you talk about me to people in your life",
67:"67 LOLOLOL jokes aside when you tell me that you're proud of me",
68:"When you reassure me on my body and that you love it the way it is",
69:"what we are gonna be doing hehhehe",
70:"The fact that time has already flew so fast and i hope it gets faster to when we get to see eachother",
71:"When we played the forst game on roblox when we first met and  you handled everything and so sweet to me was the biggest green flag from you",
72:"Our little minecraft worlds we made for eachother on valentines",
73:"That you lock screen is of my eyes",
74:"That you want me to be the mother of our future children",
75:"My call history is 99% you, (1% family & friends)",
76:"That our souls touched before we have physicallly",
77:"When you make fun of my brtish accent and when you try it you sound so silly",
78:"Only you can annoy me to the max that i still love with all my heart",
79:"My name looks good with your last name",
80:"When you sing to your favourite songs",
81:"The fact you still love me even though my heart is so sensitive",
82:"You make time for me whenever you can",
83:"You only call me by name when we do it",
84:"When you apolgise without me begging you to",
85:"When you stalk my location",
86:"When i pick up the phone and you say hi in the sweetest way possible",
87:"When youre playing you game on call and you gimmie kisses in the middle",
88:"You never say IF when we talk about  our future, only WHEN",
89:"I love when you leave your camera when you go to sleep and i stare at you and stroke your lil cute face on my screen lol",
90:"My siblings literally ask to speak to your dumbass",
91:"When you deal with my 123456789034 personalities cuz you love me",
92:"When you give me a hand in any game that we play",
93:"That you believe in us no matter what someone else might tell you about the distance",
94:"You use the email i made for you to apply for jobss",
95:"You keep the gifts i got you on your deskk tehe",
96:"You have the most perfect, nicest teeth ever which matches your perfect smile",
97:"You actually got me flowers for national womens day which is mostly important in slavic culture",
98:"When we sang together hehe",
99:"You have a big ahh picture of me on your ceiling to replace dem previous hoe ass bitches before<3",
100:"That I have belief we will make the distance work and it is only tempoary! And I love you forever and ever, te amo muchisimo mi papisito chulloo<3",
};

const grid = document.getElementById("heartGrid");

for (let i = 1; i <= 100; i++) {

    const heart = document.createElement("button");

    heart.className = "heart";

    heart.innerHTML = "❤️<br>" + i;

    heart.onclick = function () {

        document.getElementById("card").classList.remove("hidden");

        document.getElementById("title").innerHTML =
            "💖 Reason #" + i;

        document.getElementById("reason").innerHTML =
            reasons[i];

        heart.classList.add("opened");

    };

    grid.appendChild(heart);

}
