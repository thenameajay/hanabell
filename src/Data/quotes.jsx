const thoughts = [
    {
        "anime": "Vinland Saga",
        "character": "Thors",
        "quote": "You have no enemies. No one...Has any enemies. There is no one...That you should hurt"
    },
    {
        "anime": "Vinland Saga",
        "character": "Askeladd",
        "quote": "A fight you can't win becomes an obsession"
    },
    {
        "anime": "Vinland Saga",
        "character": "Canute",
        "quote": "The world...God's divine creation...Is so brimming with love...Yet there is no love in the hearts of men."
    },
    {
        "anime": "Vinland Saga",
        "character": "Askeladd",
        "quote": "Only those who do their jobs on the battlefield get the rewards they desire. That's the life of a warrior."
    },
    {
        "anime": "Vinland Saga",
        "character": "Askeladd",
        "quote": "You're young. Time is on your side. You'll grow up and I'll grow old. Someday you'll likely beat me. It's only natural. Even the strongest man must die."
    },
    {
        "anime": "Vinland Saga",
        "character": "Thorkell",
        "quote": "I'd had fifteen years to think about him. And I realized that it wasn't a matter of the life or death of flesh. What's important to a warrior is the soul...And where it lies."
    },
    {
        "anime": "Vinland Saga",
        "character": "Thorkell",
        "quote": "I love fighting, but even more than that, I hate losing! I only fight to win!!"
    },
    {
        "anime": "Vinland Saga",
        "character": "Leif Ericson",
        "quote": "Not all warriors fight on the battlefield with a sword in hand. A sailor makes his living battling the sea"
    },
    {
        "anime": "Vinland Saga",
        "character": "Father Willibald",
        "quote": "Let those who seek death find it."
    },
    {
        "anime": "Vinland Saga",
        "character": "Thorkell",
        "quote": "Doesn't it ever get boring always being on the winning side?"
    },
    {
        "anime": "Vinland Saga",
        "character": "Thors",
        "quote": "The only reason I must rely on this sword is because I am imperfect. A true warrior...Needs no sword"
    },
    {
        "anime": "Vinland Saga",
        "character": "Askeladd",
        "quote": "A man, slave to gold, holds a whip...And beats the slave he bought with that gold as if to claim HE is the master. He just doesn't see it for himself. Every living human being is a slave to something"
    },
    {
        "anime": "Vinland Saga",
        "character": "Father Willibald",
        "quote": "Love provides the worth of everything in the world. Without love...gold, silver, horses, and women...all are worthless."
    },
    {
        "anime": "Vinland Saga",
        "character": "Ylva",
        "quote": "Well, if they're dead, then that's the end of it. Crying about it gets you nothing but an empty stomach"
    },
    {
        "anime": "Vinland Saga",
        "character": "Canute",
        "quote": "Where in this world can a sane man be found? We're the same. We're all the same. None of us understands what it means to love all. Or the meaning of life...Or the meaning of death...Or the meaning of our own battles."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "Will you choose that ticket and live on as a man? Or will you choose this one and go back to being a woman? No matter what you choose, I'm sure you will continue to waver. But what's wrong with that? Manly? Womanly? Are those random values that others made up really what you were striving toward? If things were so clear cut, then neither men, women, you, or me would be leading such painful lives."
    },
    {
        "anime": "Sword Art Online",
        "character": "Kazuto Kirigaya",
        "quote": "There's no meaningful difference between a real and a virtual world. It's pointless to ask anyone who they really are. All you can do is accept and believe in them, because whoever they are in your mind, is their true identity."
    },
    {
        "anime": "Sword Art Online",
        "character": "Kazuto Kirigaya",
        "quote": "Real pain is the result of losing someone you care about."
    },
    {
        "anime": "Sword Art Online",
        "character": "Asuna Yūki",
        "quote": "I cried alone every single night. It felt like every day that passed here stole another piece of my real life away. After I cried, I'd go and fight as hard as I could. My only thought was winning, moving forward and getting stronger."
    },
    {
        "anime": "Sword Art Online",
        "character": "Kazuto Kirigaya",
        "quote": "I'd rather die with someone than let that person die before my eyes. More so if she's a girl like you."
    },
    {
        "anime": "Sword Art Online",
        "character": "Asuna Yūki",
        "quote": "If we make it back to the real world, I'll find you. And fall in love with you all over again."
    },
    {
        "anime": "Sword Art Online",
        "character": "Kazuto Kirigaya",
        "quote": "Everybody can fight. It's just a choice of whether you should."
    },
    {
        "anime": "Sword Art Online",
        "character": "Kazuto Kirigaya",
        "quote": "Levels are just numbers. In this world, strength is just an illusion. There are more important things."
    },
    {
        "anime": "Sword Art Online",
        "character": "Keiko Ayano",
        "quote": "It's impossible to work hard for something you don't enjoy."
    },
    {
        "anime": "Sword Art Online",
        "character": "Asuna Yūki",
        "quote": "I was just dreaming a little. About my old world. It's strange. In the dream, I wondered if everything here, in Aincard, if everything that had happened with you, was only a dream. I was really scared. I'm happy this wasn't a dream."
    },
    {
        "anime": "Sword Art Online",
        "character": "Kazuto Kirigaya",
        "quote": "If you married someone, that means you love every side of your significant other that you already know. So if you find a new side after to love, doesn't that mean you'll love your partner even more?"
    },
    {
        "anime": "Sword Art Online",
        "character": "Kazuto Kirigaya",
        "quote": "The main reason I got stronger was so I’d be able to survive."
    },
    {
        "anime": "Sword Art Online",
        "character": "Kazuto Kirigaya",
        "quote": "No matter what my heart will be forever yours and I will fight until the day I see you again."
    },
    {
        "anime": "Sword Art Online",
        "character": "Akihiko Kayaba",
        "quote": "In every world, once you die, you're gone."
    },
    {
        "anime": "Sword Art Online",
        "character": "Sachi",
        "quote": "Even if I die, you keep living okay? Live to see the end of this world, and to see why it was born. Live to see why a weak girl like me ended up here. And the reason you and I met."
    },
    {
        "anime": "Sword Art Online",
        "character": "Asuna Yūki",
        "quote": "When I began thinking of him as I fell asleep, I stopped having nightmares. I began to look forward to seeing him. For the first time since I arrived here, I was happy."
    },
    {
        "anime": "Sword Art Online",
        "character": "Kazuto Kirigaya",
        "quote": "Whether here or in the real world, you can cry when it hurts. There's no rule that you can't show feelings just because it's a game."
    },
    {
        "anime": "Sword Art Online",
        "character": "Kazuto Kirigaya",
        "quote": "You stole this world and it's people. You're a king of thieves, alone upon a stolen throne!"
    },
    {
        "anime": "Sword Art Online",
        "character": "Kazuto Kirigaya",
        "quote": "Rather than leaving someone to die, I'd much rather die together with them."
    },
    {
        "anime": "Sword Art Online",
        "character": "Asuna Yūki",
        "quote": "There is one thing I've learned here. To keep doing your best, up until the very end."
    },
    {
        "anime": "Sword Art Online",
        "character": "Klein",
        "quote": "Just consider hardships as another part of training and keep working hard."
    },
    {
        "anime": "Sword Art Online",
        "character": "Asuna Yūki",
        "quote": "Life isn't just doing things for yourself. It's possible to live in such a way that other people's happiness, makes you happy too."
    },
    {
        "anime": "Sword Art Online",
        "character": "Kazuto Kirigaya",
        "quote": "You can go anywhere you want in this world with a single blade. This may be a virtual world, but I feel more alive here than in the real world."
    },
    {
        "anime": "Sword Art Online",
        "character": "Kazuto Kirigaya",
        "quote": "If that bullet could also kill a player in the real world, and if you didn't shoot them, you or someone you loved would be killed, could you still pull the trigger?"
    },
    {
        "anime": "Sword Art Online",
        "character": "Lisbeth",
        "quote": "I too, was looking for something. Something real in this world. For me, it was the warmth of your hand."
    },
    {
        "anime": "Sword Art Online",
        "character": "Kazuto Kirigaya",
        "quote": "I'd rather trust and regret, than doubt and regret."
    },
    {
        "anime": "Sword Art Online",
        "character": "Yui",
        "quote": "Everyone smiles, when they are with you. Please... from now on, go and help people in my place. Share your happiness with them."
    },
    {
        "anime": "Sword Art Online",
        "character": "Kazuto Kirigaya",
        "quote": "It is pointless to question who someone really is. All you can do is believe and accept. Because the way you perceive someone is their true identity."
    },
    {
        "anime": "Sword Art Online",
        "character": "Kazuto Kirigaya",
        "quote": "No point in wondering who someone really is, all you can do is trust them and accept them for who they are. Because the person you come to know is who that person really is."
    },
    {
        "anime": "Sword Art Online",
        "character": "Asuna Yūki",
        "quote": "Sometimes the things that matter the most are right in front of you."
    },
    {
        "anime": "Sword Art Online",
        "character": "Kazuto Kirigaya",
        "quote": "All this time, I seriously thought that it's better to die than to live your life alone."
    },
    {
        "anime": "Sword Art Online",
        "character": "Akihiko Kayaba",
        "quote": "A person is very strong when he seeks to protect something."
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "The ideal tool for controlling people is fear. And nothing overwhelms people more than an unseen fear."
    },
    {
        "anime": "Code Geass",
        "character": "Shin Hyuga Shaing",
        "quote": "Belief in others is an illusion concocted by the clever to exploit the stupid."
    },
    {
        "anime": "Code Geass",
        "character": "Gene Smilas",
        "quote": "A skilled dictator is much more beneficial to humanity than a democracy of ignorant people."
    },
    {
        "anime": "Code Geass",
        "character": "Shirley Fenette",
        "quote": "Nothing is unforgivable. So if you cannot forgive him, it means you do not want to."
    },
    {
        "anime": "Code Geass",
        "character": "C.C.",
        "quote": "People... humans are the being who look for happiness. What the Britannian boy, Lelouch, wanted to have was nothing but a small happiness. It's nothing special. At least at the root of his motives, there were only humble wishes that were simply natural to any human. Who could ever disclaim such dreams and such vows? Who could ever have the right to do that? However, whoever you might be, without choice, you have to deal with others and with the world, and have yourself be regulated and set down. Therefore, in the face of the world's wills, your personal speculations are so ephemeral they can't help being overwhelmed. Sins and punishments, destiny and judgment. What stands in front of Lelouch is the past he brought forth by himself. Is it a hatred resulting from the fact that humans are humans? Nonetheless, for now, we should be grateful... Yes, at least, to the fact that humans are the beings who look for happiness. \nA remaining piece of hope, a faint sign of wishes will be born from despairs."
    },
    {
        "anime": "Code Geass",
        "character": "Charles Zi Britannia",
        "quote": "Only fools wage war."
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "When will the war end? When someone wins."
    },
    {
        "anime": "Code Geass",
        "character": "Suzaku Kururugi",
        "quote": "The best way to remove your lies is to make them come true."
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "I must spill yet more blood, so the blood already split will not be in vain."
    },
    {
        "anime": "Code Geass",
        "character": "Charles Zi Britannia",
        "quote": "All men are NOT created equal! Some are born smarter, or more beautiful, or with parents of greater status. Some, by contrast, are born of weak body or mind, or with few, if any, talents. All men are different! Yes, the very existence of man is discriminatory! That's why there is war, violence and unrest."
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "You will never be able to love anybody else until you love your self..."
    },
    {
        "anime": "Code Geass",
        "character": "Luciano Bradley",
        "quote": "I think being able to openly take away the most important thing people have... \"life\"... is the best thing that ever happened!"
    },
    {
        "anime": "Code Geass",
        "character": "Suzaku Kururugi",
        "quote": "A victory won through dishonesty means it's no victory at all."
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "Why don't you understand? Nunnally was blinded! My own sister was crippled! She knew... she knew that there were things in this world that she will never be able to do by herself! So her smile... Nunnally's smile... was her way of expressing gratitude!"
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "Before creation there must be destruction. If my soul stands in the way, then I'll toss it aside. Yes, I have no choice but to move forward."
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "The world is destined for even greater chaos."
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "Time flows constantly, it doesn't care about the people who are struggling."
    },
    {
        "anime": "Code Geass",
        "character": "C.C.",
        "quote": "False tears bring pain to those around you. A false smile brings pain to one self."
    },
    {
        "anime": "Code Geass",
        "character": "Diethard Ried",
        "quote": "At times the life of a single man is worth more than that of a million, I thought that'd be common sense to a soldier."
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "You can't change the world without getting your hands dirty."
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "You see, the world will not change through naive talks."
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "A life that lives without doing anything is the same as a slow death."
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "Why do people lie? It isn't only because they struggle against each other, it's also because there is something that they're seeking."
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "When there is evil in this world that justice cannot defeat, would you taint your hands with evil to defeat evil? Or would you remain steadfast and righteous even if it means surrendering to evil?"
    },
    {
        "anime": "Code Geass",
        "character": "Luciano Bradley",
        "quote": "Do you know the truth of the battlefield? Kill a man normally, and it's considered a crime. But kill many on the battlefield and you become a hero!"
    },
    {
        "anime": "Code Geass",
        "character": "C.C.",
        "quote": "Death may be my only freedom."
    },
    {
        "anime": "Code Geass",
        "character": "Suzaku Kururugi",
        "quote": "To desire some results, one must take actions."
    },
    {
        "anime": "Code Geass",
        "character": "Bismarck Waldstein",
        "quote": "Strength that knows no boundaries is merely violence."
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "The human heart is the source of all our power... We fight with the power of our hearts."
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "A life with no changes can’t be called life. You can only call it experience."
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "Being hurt on the outside is better than being hurt on the inside."
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "Our crying for them won't bring the dead back to life."
    },
    {
        "anime": "Code Geass",
        "character": "Milly Ashford",
        "quote": "Things that don't change go extinct."
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "But the mass we call \"world\" keeps turning, ignoring our individual desires."
    },
    {
        "anime": "Code Geass",
        "character": "Charles Zi Britannia",
        "quote": "The world lies! Thou shalt not commit murder, thou shalt not bear false witness, thou shalt not cheat, thou shalt not steal, thou shalt not covet thy neighbor's wife. All of these are lies! Mere illusions and nothing more! They don't want to be killed, they don't want to be robbed, using the twin lies of justice and morality, the weak are endeavoring to protect themselves. But the first truth is that the strong devour the weak, so let us feed upon people, upon wealth, upon riches and power! We, at Britannia, shall feast upon the raw flesh of the world itself! We will crush this deception and bring forth the truth! All Hail Britannia!"
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "The trick of real combat is that everyone is human."
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "Shut up! I did what I had to do. People lie to survive. No one is blameless."
    },
    {
        "anime": "Code Geass",
        "character": "C.C.",
        "quote": "In this world, evil can arise from the best of intentions. And there is good which can come from evil intentions."
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "Change will never come about if you don't make it happen."
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "Don't mistake borrowed power for your own ability!"
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "If strength is justice, then is powerlessness a crime?"
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "People don't give damn about reasons, but nobody can resist miracles."
    },
    {
        "anime": "Code Geass",
        "character": "C.C.",
        "quote": "There are times in life when you have to distance yourself from those you love, because you love them."
    },
    {
        "anime": "Code Geass",
        "character": "Lloyd Asplund",
        "quote": "I think that \"truth\" is something that is covered up most of the time."
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "We are Partners. If you are a Witch, then I am a Warlock."
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "To defeat evil, I shall become an even GREATER evil."
    },
    {
        "anime": "Code Geass",
        "character": "Shirley Fenette",
        "quote": "Lelou? I'm glad that I could talk to you in the end. You know? When I got my memories back, I was so scared... A fake teacher... Friends with no memories... Everyone was... lying to me... It was as if... the whole world was watching over me... Lelou, you've been fighting... all by yourself against this world... All by yourself... So that's why... I wanted to become the one thing truthful to you... I love you, Lelou. Even when I knew you killed my father... I couldn't... bring myself to hate you. Even when you tried to make me forget everything... I still fell... in love with you again... Even when my memories were altered... I still fell in love again... No matter how many times I'm reborn... I'm sure I'll... fall in love with you again, Lelou... This... is fate, right? So, it's okay, right, Lelou? That I fall in love with you when I'm reborn... No matter... how many times... I'll... fall in... love with you..."
    },
    {
        "anime": "Code Geass",
        "character": "Bismarck Waldstein",
        "quote": "War is merely one method of diplomacy. However, it is the least efficient one."
    },
    {
        "anime": "Code Geass",
        "character": "C.C.",
        "quote": "In their heart, everyone has faith that their victory exists. However, in the face of time and destiny, the act of faith is fruitless and fleeting at best."
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "Let's play this democracy game, shall we?"
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "I shall gamble on the geass known as people wishes. For the sake of the world's future."
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "Don't you think wishes are the same as Geass? Things you can't accomplish with your own powers, you ask assistance from others."
    },
    {
        "anime": "Code Geass",
        "character": "Jeremiah Gottwald",
        "quote": "It's not over yet!... Carve into your memories \"Jeremiah Gottwald\", the memorable name of the man that made you taste defeat!"
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "I am Lelouch Vi Britannia, son of the late Empress Marianne. The prince abandoned by his empire. If there are any that think they can go beyond my despair, then let them try."
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "If happiness had a form, what would it look like? It might be something like glass, because one doesn't notice it normally. However, it is actually there. As proof, if you look at it from a different angle, the glass will reflect light. It will state it's presence and existence more eloquently than any other thing in this world."
    },
    {
        "anime": "Code Geass",
        "character": "C.C.",
        "quote": "If you had the strength, you could live. This is our contract. In return for my gift of power, you must grant one of my wishes. If you enter this contract, you will live as a human, but also as one completely different. Different rules, different time, a different life.... The power of the king will make you lonely indeed. If you are prepared for that, then..."
    },
    {
        "anime": "Code Geass",
        "character": "Euphemia Li Britannia",
        "quote": "I order you to love me!.."
    },
    {
        "anime": "Code Geass",
        "character": "Nunnally Lamperouge",
        "quote": "I see... You're taking things awfully fast, but like they say, \"to each his own\". I suppose that's just how you operate---*Lelouch drops a teacup on the ground*"
    },
    {
        "anime": "Code Geass",
        "character": "C.C.",
        "quote": "Win through, Lelouch. Ignore your past, and the consequences of your actions."
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "*to C.C.* It's a contract, this time coming from me to you."
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "You foolish impostor, who tried to take Nunnally's place, I will use you until you dry up, then throw you away like a ragged cloth!"
    },
    {
        "anime": "Code Geass",
        "character": "Kallen Stadtfeld",
        "quote": "You know what this badass mother can do so back off!"
    },
    {
        "anime": "Code Geass",
        "character": "C.C.",
        "quote": "You revealed it much too fast. Such a bad sport, girl."
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "Fuhahahahaha, this is how you create panic."
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "Compete, fight, take, control. Beyond that lies the future! All Hail Britannia!"
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "I don't want to hear that from an eternally young and immortal witch."
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "From this moment on, this room shall be the very first territory of the United States of Japan!"
    },
    {
        "anime": "Code Geass",
        "character": "Kaguya Sumeragi",
        "quote": "Once you have won this war, you will need a wife someday, right? For you to have a life where you cannot reveal your identity to the world, I believe that there will be someone who can calm your soul?"
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "The world will change. I will change it."
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "I would like you to answer a question before you dispose of me. If being powerless is evil, is having power justice? Is revenge Evil? Can friendship coexist with justice..?"
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "I've made a contract with the devil, so I can't be friends with a god."
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "You've had only two choices ever since you joined the Order of the Black Knights. Either live with me, or die with me!"
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "I don't know why snow is white, but I find such white snow beautiful, and I don't dislike it at all."
    },
    {
        "anime": "Code Geass",
        "character": "Cecile Croomy",
        "quote": "Lloyd-san, shall I teach you the proper way to communicate with others?"
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "What are you doing, C.C.? Now you're all wet. Come on, we'll have to go to the washroom. I'll get you a change of clothes."
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "Terrorism is nothing more than childish harassment."
    },
    {
        "anime": "Code Geass",
        "character": "Suzaku Kururugi",
        "quote": "F*CK OFF!! *to Kallen while he's trying to kill Zero*"
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "...supposed to be dead? I have returned, your Majesty. In order to change EVERYTHING."
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "I am the 17th successor, the second in line to the throne. Lelouch Vi Britannia."
    },
    {
        "anime": "Code Geass",
        "character": "C.C.",
        "quote": "Why must I search through other people's underwear? You Owe me Big Time for this."
    },
    {
        "anime": "Code Geass",
        "character": "Jeremiah Gottwald",
        "quote": "*holding a hand to his face as he steps out in front of a car* I...I..I am not ORAAAAAAAAAAANGE. *falls and fails*"
    },
    {
        "anime": "Code Geass",
        "character": "C.C.",
        "quote": "I was just checking, you horny little punk."
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "Tss, useless terrorists!"
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "You are not alone. We are accomplices. If you are a witch, I will become a warlock."
    },
    {
        "anime": "Code Geass",
        "character": "C.C.",
        "quote": "Within the endless flow of time, I am alone."
    },
    {
        "anime": "Code Geass",
        "character": "C.C.",
        "quote": "*after a giant pizza is thrown into the air**Gasp* Pizza!"
    },
    {
        "anime": "Code Geass",
        "character": "Euphemia Li Britannia",
        "quote": "Everyone who calls themselves Japanese:I have a request. Can you all die?Erm...I hoped that you would all commit suicide, but is that impossible?Then can all the soldiers please annihilate them?"
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "That's right, I'm Zero. The leader of the Order of Black Knight. The one who declared war on the Holy Britannia Empire. And, a guy who is about to take over the world!"
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "Perhaps this is what I have always wished for since that day. The loss and destruction of all. That's right, one must destroy before creating. In that case, if my conscience becomes a hindrance to me, then I will simply erase it. I have no other choice but to move forward...therefore!"
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "Since that day, I've always been living a lie. The fact that I'm alive is a lie. My name is a lie, my background is a lie. It's full of lies. Fed up with the world that does not change at all, but I can't even let everything go because of this despair called \"lies\". But now I have in my hands...this power, therefore!"
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "Or have you realized it? That only those who are prepared to be shot have the right to shoot...! Lelouch Vi Britannia commands you all...to DIE!"
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "What's wrong? You aren't going to shoot? Your opponent's a student."
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "Hey, tell me, how should a Britannian who hates Britannia live?"
    },
    {
        "anime": "Code Geass",
        "character": "Lloyd Asplund",
        "quote": "That's not necessary. It's a waste of time. Let's get married."
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "Those with power, fear us! Those without power, seek us!"
    },
    {
        "anime": "Code Geass",
        "character": "C.C.",
        "quote": "*to Lelouch* No matter how great you make yourself sound, you're still just a naive boy who's all talk and who only dreams of victory in his head."
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "*Milay describes Lelouch as a subordinate* Subordinate..? Yeah, I guess I am."
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "That's easy. If someone wins, the fighting will end."
    },
    {
        "anime": "Code Geass",
        "character": "Lloyd Asplund",
        "quote": "Ah, I'm sorry. Sorry! *is punched by Cecile*"
    },
    {
        "anime": "Code Geass",
        "character": "Lloyd Asplund",
        "quote": "That contradiction might kill you someday."
    },
    {
        "anime": "Code Geass",
        "character": "Jeremiah Gottwald",
        "quote": "O-O-O-range?! DIE !!!"
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "Oh it has been a while. you are still in the army? But I don't have the time to deal with you, Orange-kun."
    },
    {
        "anime": "Code Geass",
        "character": "Jeremiah Gottwald",
        "quote": "Is Zero here? If you are around, fight with me...fight with me, Jeremiah Gottwald!"
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "Those who are allowed to shoot are those who are prepared to be shot."
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "I was dead until the moment I met you. I was a powerless corpse pretending to be alive. Living without power, without the ability to change my course, was akin to a slow death."
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "*evil laughter* It IS possible! Britannia can be destroyed!"
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "Lelouch vi Britannia commands you... Die!"
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "I Destroy worlds...I Create worlds..."
    },
    {
        "anime": "Code Geass",
        "character": "C.C.",
        "quote": "Fake tears can harm others, while a fake smile only harms oneself."
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "If the king doesn't move, then his subjects won't follow."
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "What are the Japanese?!"
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "Ever since that day my heart simply couldn't accept it. This fake life I was never able to fit into. All the time that was lost. These false memories planted in me giving me a life as one of the herd. And yet, the truth continues to guide me toward itself. That's right. It wasn't me who was wrong. It was the world. The world has to change so I will change it."
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "The only ones who should kill, are those who are prepared to be killed."
    },
    {
        "anime": "Code Geass",
        "character": "Kallen Stadtfeld",
        "quote": "Come on! You know what this badass mother can do!"
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "The world cannot be changed with pretty words alone."
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "I am not the one at fault, the world is."
    },
    {
        "anime": "Code Geass",
        "character": "C.C.",
        "quote": "Do you know why snow is white..? Because it forgot what colour it was."
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "The human heart is the source of all our power... We fight with the power of our hearts. "
    },
    {
        "anime": "Code Geass",
        "character": "C.C.",
        "quote": "There are times in life when you have to distance yourself from those you love, because you love them. "
    },
    {
        "anime": "Code Geass",
        "character": "Lloyd Asplund",
        "quote": "I think that \"\"truth\"\" is something that is covered up most of the time."
    },
    {
        "anime": "Code Geass",
        "character": "Luciano Bradley",
        "quote": "I think being able to openly take away the most important thing people have... \"\"life\"\"... is the best thing that ever happened!"
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "But the mass we call \"\"world\"\" keeps turning, ignoring our individual desires."
    },
    {
        "anime": "Code Geass",
        "character": "C.C.",
        "quote": "People... humans are the being who look for happiness. What the Britannian boy, Lelouch, wanted to have was nothing but a small happiness. It's nothing special. At least at the root of his motives, there were only humble wishes that were simply natural to any human. Who could ever disclaim such dreams and such vows? Who could ever have the right to do that? However, whoever you might be, without choice, you have to deal with others and with the world, and have yourself be regulated and set down. Therefore, in the face of the world's wills, your personal speculations are so ephemeral they can't help being overwhelmed. Sins and punishments, destiny and judgment. What stands in front of Lelouch is the past he brought forth by himself. Is it a hatred resulting from the fact that humans are humans? Nonetheless, for now, we should be grateful... Yes, at least, to the fact that humans are the beings who look for happiness."
    },
    {
        "anime": "Code Geass",
        "character": "Jeremiah Gottwald",
        "quote": "It's not over yet!... Carve into your memories \"\"Jeremiah Gottwald\"\", the memorable name of the man that made you taste defeat!"
    },
    {
        "anime": "Code Geass",
        "character": "Nunnally Lamperouge",
        "quote": "I see... You're taking things awfully fast, but like they say, \"\"to each his own\"\". I suppose that's just how you operate---*Lelouch drops a teacup on the ground*"
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "Since that day, I've always been living a lie. The fact that I'm alive is a lie. My name is a lie, my background is a lie. It's full of lies. Fed up with the world that does not change at all, but I can't even let everything go because of this despair called \"\"lies\"\". But now I have in my hands...this power, therefore!"
    },
    {
        "anime": "Attack On Titan",
        "character": "Ymir",
        "quote": "I want to survive...And see her again. As a person, I'm really lower than shit...But she knows that, and she smiles kindly at me anyway."
    },
    {
        "anime": "Attack On Titan",
        "character": "Hange Zoe",
        "quote": "Even if all we accomplished were small steps forward... We continued to give our lives if it meant that one day... humanity would be free from this terror."
    },
    {
        "anime": "Attack On Titan",
        "character": "Eren Jaeger",
        "quote": "No matter how messed up things get, you can always figure out the best solution."
    },
    {
        "anime": "Attack On Titan",
        "character": "Levi Ackerman",
        "quote": "The lesson you need to learn right now, can't be taught with words... only with action."
    },
    {
        "anime": "Attack On Titan",
        "character": "Reiner Braun",
        "quote": "There are times we can't run away, no matter how bad the odds are. When the people we're supposed to protect are threatened, we have to enter the fray and shield them. And it doesn't matter who or what the enemy is. We need to master skills and get stronger, with artillery as well as hand-do-hand combat. I think that's our responsibility as strong soldiers."
    },
    {
        "anime": "Attack On Titan",
        "character": "Hange Zoe",
        "quote": "Ever since I joined the survey corps, I've had people dying on me everyday. But... you understand, don't you? One day or another, everyone you care about eventually dies. It's something we simply can't accept. It's a realization that could drive you insane... It's painful... so painful... I get it. And still... we must keep moving forward."
    },
    {
        "anime": "Attack On Titan",
        "character": "Jean Kirstein",
        "quote": "I just really don't wanna meet a disappointing end, with someone burning my bones without even knowing who they belonged to."
    },
    {
        "anime": "Attack On Titan",
        "character": "Mikasa Ackerman",
        "quote": "I am strong. Stronger than all of you. Extremely strong. I can kill all the titans out there. Even if I am alone."
    },
    {
        "anime": "Attack On Titan",
        "character": "Eren Jaeger",
        "quote": "If you think reality is just living comfortably and following your own whims, can you seriously dare to call yourself a soldier?"
    },
    {
        "anime": "Attack On Titan",
        "character": "Armin Arlelt",
        "quote": "I was, I am, and I remain a soldier, sworn to devote my heart and soul to the restoration of humankind! There is no greater glory than than dying for that belief!"
    },
    {
        "anime": "Attack On Titan",
        "character": "Annie Leonhardt",
        "quote": "You are saying that innately, all people are good, and if they were to just assume their nature, this organization wouldn't be so rotten, right? But in my opinion, the structure of the organization, the way it is set up is what provides insight into what the true human nature really is."
    },
    {
        "anime": "Attack On Titan",
        "character": "Dot Pixis",
        "quote": "If it means mankind will live on, I don't mind being called a murderer"
    },
    {
        "anime": "Attack On Titan",
        "character": "Armin Arlelt",
        "quote": "When people are faced with a situation they don't understand, it's easy for fear to take hold."
    },
    {
        "anime": "Attack On Titan",
        "character": "Armin Arlelt",
        "quote": "I haven't lived all that long yet, but there is something I firmly believe in. The people who have the ability to change something in this world, all without exception, have the guts to abandon things important to them if they have to. They are those who can abandon even their humanity."
    },
    {
        "anime": "Attack On Titan",
        "character": "Armin Arlelt",
        "quote": "The strong feed upon weak. It's such an obligingly simple rule. Except in this world, my friends tried to be strong."
    },
    {
        "anime": "Attack On Titan",
        "character": "Grisha Jaeger",
        "quote": "Karla, nothing can surpass a human's curiosity."
    },
    {
        "anime": "Attack On Titan",
        "character": "Mr. Blouse",
        "quote": "Those who don't fulfill their obligation to others 'ave no right to ask 'em for such privilege..."
    },
    {
        "anime": "Attack On Titan",
        "character": "Levi Ackerman",
        "quote": "A lot of the times, you're going into a situation you know nothing about. So what you need is to be quick to act... and make tough decisions in worst-case scenarios."
    },
    {
        "anime": "Attack On Titan",
        "character": "Armin Arlelt",
        "quote": "You can't change anything unless you can discard part of yourself too. To surpass monsters, you must be willing to abandon your humanity."
    },
    {
        "anime": "Attack On Titan",
        "character": "Ymir",
        "quote": "I too used to believe that the world would be a better place if I hadn’t been born. I was hated merely for the fact that I existed, and I died for the happiness of many people. But there was one thing I wished for with all my heart... If I’m ever given a second chance in life, I want to live for only myself. That is my sincere wish."
    },
    {
        "anime": "Attack On Titan",
        "character": "Armin Arlelt",
        "quote": "I don't like the terms \"good person\" or \"bad person\" because it's impossible to be entirely good to everyone or entirely bad to everyone. To some, you are a good person, while to others, you are a bad person."
    },
    {
        "anime": "Attack On Titan",
        "character": "Ymir",
        "quote": "Just because you want other people to think of you as someone who'd literally die for another... dragging someone else to his death just for that... only a bad girl would do that, right?"
    },
    {
        "anime": "Attack On Titan",
        "character": "Marco Bodt",
        "quote": "You're not a strong person, so you can really understand how weak people feel. I mean... Most humans are weak, including me... But if I got an order from someone who saw things like I do, no matter how tough it was, I'd do my damnedest to carry it out."
    },
    {
        "anime": "Attack On Titan",
        "character": "Eren Jaeger",
        "quote": "On that day, mankind received a grim reminder. We lived in fear of the titans, and were disgraced to live in these cages we called walls."
    },
    {
        "anime": "Attack On Titan",
        "character": "Levi Ackerman",
        "quote": "If you don't want to die - think."
    },
    {
        "anime": "Attack On Titan",
        "character": "Erwin Smith",
        "quote": "Humanity will never stop fighting itself.. until it shrinks to a size of one or fewer."
    },
    {
        "anime": "Attack On Titan",
        "character": "Mikasa Ackerman",
        "quote": "Only victors are allowed to live... this world is merciless like that."
    },
    {
        "anime": "Attack On Titan",
        "character": "Ymir",
        "quote": "Living this way is my way of getting revenge!! I'm going to be living proof that your fate isn't decided at birth!! So what about you?! You're going to kill yourself, the ultimate act of submission. Is that how much you want to please the people who treated you like a nuisance?! Why are you trying to hurt yourself?! If your will is that strong... Then shouldn't you be able to change your fate?!"
    },
    {
        "anime": "Attack On Titan",
        "character": "Armin Arlelt",
        "quote": "You're only resorting to physical abuse because you can't prove that I'm wrong."
    },
    {
        "anime": "Attack On Titan",
        "character": "Mikasa Ackerman",
        "quote": "You're either incompetent or you're spineless cowards. How pathetic. You can just sit here and suck on your fingers. Yeah, do that."
    },
    {
        "anime": "Attack On Titan",
        "character": "Historia Reiss",
        "quote": "Even if you have your reasons and there are things you can't tell me, no matter what, I'm on your side."
    },
    {
        "anime": "Attack On Titan",
        "character": "Eren Jaeger",
        "quote": "I want to see and understand the world outside. I don't want to die inside these walls without knowing what's out there!"
    },
    {
        "anime": "Attack On Titan",
        "character": "Hange Zoe",
        "quote": "Even in moments of the deepest despair... I guess we can still find hope, huh?"
    },
    {
        "anime": "Attack On Titan",
        "character": "Armin Arlelt",
        "quote": "People who can't throw something important away, can never hope to change anything."
    },
    {
        "anime": "Attack On Titan",
        "character": "Historia Reiss",
        "quote": "There are many ways of thinking as there are people."
    },
    {
        "anime": "Attack On Titan",
        "character": "Ymir",
        "quote": "Do you always want to live hiding behind the mask you put up for the sake of others?! You're you, and there's nothing wrong with that."
    },
    {
        "anime": "Attack On Titan",
        "character": "Armin Arlelt",
        "quote": "Everyone can make a choice after they have learned what it will result in. It is so easy to say we should have done it this way afterwards. But you can't know what your choice will result in before actually choosing."
    },
    {
        "anime": "Attack On Titan",
        "character": "Eren Jaeger",
        "quote": "I don't have time to worry if it's right or wrong, you can't hope for a horror story with a happy ending!"
    },
    {
        "anime": "Attack On Titan",
        "character": "Armin Arlelt",
        "quote": "People are crazy for believing that these walls will protect us forever. Even though the walls have been intact for the past 100 years, there’s nothing that can guarantee they won’t be broken down today…"
    },
    {
        "anime": "Attack On Titan",
        "character": "Annie Leonhardt",
        "quote": "I just want the weak, who do get swept along with the flow, be considered human too."
    },
    {
        "anime": "Attack On Titan",
        "character": "Levi Ackerman",
        "quote": "The only thing we're allowed to do... is to believe that we won't regret the choice we made."
    },
    {
        "anime": "Attack On Titan",
        "character": "Marlowe Sand",
        "quote": "They'll learn that a man without reason is no different from an animal who defecates wherever it pleases."
    },
    {
        "anime": "Attack On Titan",
        "character": "Levi Ackerman",
        "quote": "I don't know which option you should choose. I could never advise you on that... No matter what kind of wisdom dictates you the option you pick, no one will be able to tell if it's right or wrong until you arrive to some sort of outcome from your choice."
    },
    {
        "anime": "Attack On Titan",
        "character": "Levi Ackerman",
        "quote": "The difference between your decision and ours is experience. But you don't have to rely on that. CHOOSE... Believe in yourself, or believe in the survey corps and me. I don't know... I never have. I can believe in my own abilities or the choices of the companions I trust. But no one ever knows how it will turn out. So choose for yourself, whichever decision you will regret the least."
    },
    {
        "anime": "Attack On Titan",
        "character": "Historia Reiss",
        "quote": "We need to stop living for others. From now on...Let's live for ourselves!!"
    },
    {
        "anime": "Attack On Titan",
        "character": "Armin Arlelt",
        "quote": "I think there are times people have to die... even if I don't like it."
    },
    {
        "anime": "Attack On Titan",
        "character": "Erwin Smith",
        "quote": "If we only focus on making the best moves, we will never get the better of our opponent. When necessary, we must be willing to take big risks, and be prepared to lose everything. Unless we change how we fight, we cannot win."
    },
    {
        "anime": "Attack On Titan",
        "character": "Mike Zacharias",
        "quote": "We will have lost only the moment humans give up and stop fighting. As long as they keep on fighting, our defeat is not certain."
    },
    {
        "anime": "Attack On Titan",
        "character": "Mikasa Ackerman",
        "quote": "There are only so many lives I can value. And...I decided who those people were six years ago. So...You shouldn't try to ask for my pity. Because right now, I don't have...Time to spare or room in my heart."
    },
    {
        "anime": "Attack On Titan",
        "character": "Levi Ackerman",
        "quote": "This is just my opinion, but when it comes to teaching somebody discipline... I believe pain is the most effective way."
    },
    {
        "anime": "Attack On Titan",
        "character": "Hannes",
        "quote": "You couldn't save your mom because you... weren't strong enough. I didn't face the Titan... because I wasn't brave enough."
    },
    {
        "anime": "Attack On Titan",
        "character": "Annie Leonhardt",
        "quote": "Going against the flow... takes a lot of courage. I respect that. Maybe people who can do it are just stupid, but... Well... What I'm sure of is that people like that are rare. So you can't call them common. You can't call them normal, either. People like you... get called special."
    },
    {
        "anime": "Attack On Titan",
        "character": "Armin Arlelt",
        "quote": "I'll sooner die than become burden."
    },
    {
        "anime": "Attack On Titan",
        "character": "Armin Arlelt",
        "quote": "We're going to explore the outside world someday, right? Far beyond these walls, there's flaming water, land made of ice, and fields of sand spread wide. It's the world my parents wanted to go to."
    },
    {
        "anime": "Attack On Titan",
        "character": "Hange Zoe",
        "quote": "If there's something you don't understand, learn to understand it."
    },
    {
        "anime": "Attack On Titan",
        "character": "Rico Brzenska",
        "quote": "Of course, every soldier is prepared to die. But these people aren't just pawns on a chessboard. They all have names, families and feelings in their hearts too. They are all humans who live and bleed. You have the responsibility to ensure their death will not be in vain. No matter what may come, remember this in your naive heart, and be ready to die to fulfill that duty."
    },
    {
        "anime": "Attack On Titan",
        "character": "Dot Pixis",
        "quote": "I wouldn´t mind being eaten, as long as it was by a scorchingly hot lady titan."
    },
    {
        "anime": "Attack On Titan",
        "character": "Eren Jaeger",
        "quote": "What is the point if those with the means and power do not fight?"
    },
    {
        "anime": "Attack On Titan",
        "character": "Mikasa Ackerman",
        "quote": "Once I'm dead, I won't even be able to remember you. So I'll win, no matter what. I'll live, no matter what!"
    },
    {
        "anime": "Attack On Titan",
        "character": "Erwin Smith",
        "quote": "If you begin to regret, you'll dull your future decisions and let others make your choices for you. All that's left for you then is to die. Nobody can foretell the outcome. Each decision you make holds meaning only by affecting your next decision."
    },
    {
        "anime": "Attack On Titan",
        "character": "Eren Jaeger",
        "quote": "If you win, you live. If you lose, you die. If you don't fight, you can't win!"
    },
    {
        "anime": "Attack On Titan",
        "character": "Levi Ackerman",
        "quote": "I think the best disciplining is pain."
    },
    {
        "anime": "Attack On Titan",
        "character": "Mikasa Ackerman",
        "quote": "This world is merciless, and it's also very beautiful."
    },
    {
        "anime": "Attack On Titan",
        "character": "Mikasa Ackerman",
        "quote": "If you think it's natural for people to sacrifice their own lives to save others, surely you understand that sometimes a single death can save many lives."
    },
    {
        "anime": "Attack On Titan",
        "character": "Eren Kruger",
        "quote": "There is no such thing as truth in this world. That is our reality. Anyone can become a God or a Devil. All it takes is for someone to claim that to be the truth."
    },
    {
        "anime": "Attack On Titan",
        "character": "Levi Ackerman",
        "quote": "The difference in judgement between you and me, originates from different rules derived from past experience."
    },
    {
        "anime": "Attack On Titan",
        "character": "Eren Jaeger",
        "quote": "Nothing can suppress a human's curiosity."
    },
    {
        "anime": "Attack On Titan",
        "character": "Mikasa Ackerman",
        "quote": "That's right... This world... is cruel. It hit me that living was like a miracle."
    },
    {
        "anime": "Attack On Titan",
        "character": "Hange Zoe",
        "quote": "I want everyone to feel safe again soon...I want this to be a world where people can without fighting each other."
    },
    {
        "anime": "Attack On Titan",
        "character": "Mikasa Ackerman",
        "quote": "You don't stand a single chance to win, unless you fight."
    },
    {
        "anime": "Attack On Titan",
        "character": "Eren Jaeger",
        "quote": "[referring to a group of thugs] I disposed of some dangerous beasts. Mere animals that just happened to resemble humans."
    },
    {
        "anime": "Attack On Titan",
        "character": "Armin Arlelt",
        "quote": "Willpower alone isn't enough in battle."
    },
    {
        "anime": "Attack On Titan",
        "character": "Armin Arlelt",
        "quote": "The people who have the ability to change something in this world, all, without exception, have guts to abandon things important to them if they have to."
    },
    {
        "anime": "Attack On Titan",
        "character": "Grisha Jaeger",
        "quote": "Karla, nothing can surpass a human's curiosity. "
    },
    {
        "anime": "Attack On Titan",
        "character": "Eren Jaeger",
        "quote": "On that day, mankind received a grim reminder. We lived in fear of the titans, and were disgraced to live in these cages we called walls. "
    },
    {
        "anime": "Attack On Titan",
        "character": "Eren Jaeger",
        "quote": "I want to see and understand the world outside. I don't want to die inside these walls without knowing what's out there! "
    },
    {
        "anime": "Attack On Titan",
        "character": "Armin Arlelt",
        "quote": "I don't like the terms \"\"good person\"\" or \"\"bad person\"\" because it's impossible to be entirely good to everyone or entirely bad to everyone. To some, you are a good person, while to others, you are a bad person."
    },
    {
        "anime": "The Garden of Words",
        "character": "Yukari Yukino",
        "quote": "A faint clap of thunder, clouded skies; perhaps rain comes. If so, will you stay here with me?"
    },
    {
        "anime": "The Garden of Words",
        "character": "Yukari Yukino",
        "quote": "A faint clap of thunder, clouded skies"
    },
    {
        "anime": "Naruto",
        "character": "Rock Lee",
        "quote": "A hero is not the one who never falls. He is the one that who gets up, again and again, never losing sights of his dreams."
    },
    {
        "anime": "5 Centimeters per Second",
        "character": "Takaki Toono",
        "quote": "Every minute felt like an eternity time, clearly as if it had malicious intent, slowly ebbed away from me, I clenched my teeth and keeping myself from crying was the only thing I could do..."
    },
    {
        "anime": "5 Centimeters per Second",
        "character": "Takaki Toono",
        "quote": "It must really be a lonelier journey than anyone could imagine. Cutting through absolute darkness, encountering nothing but the occasional hydrogen atom. Flying blindly into the abyss, believing therein lie the answers to the mysteries of the universe."
    },
    {
        "anime": "5 Centimeters per Second",
        "character": "Takaki Tohno",
        "quote": "I wonder when I got into the habit of writing messages to nobody."
    },
    {
        "anime": "5 Centimeters per Second",
        "character": "Takaki Toono",
        "quote": "The things I had to tell her...The things I hoped she would listen to...There were so many of them."
    },
    {
        "anime": "5 Centimeters per Second",
        "character": "Akari Shinohara",
        "quote": "Hey... They say it's five centimeters per second. *Takaki asks her what she means by that* The speed at which the sakura blossom petals fall... Five centimeters per second."
    },
    {
        "anime": "5 Centimeters per Second",
        "character": "Takaki Tohno",
        "quote": "I’m just trying to live my life, but it seems as if sadness always piles itself up around me. It’s in my bed, the toothbrush in my bathroom, and the memory of my cellphone. Over the past few years, I’ve wanted to move on, I’ve wanted to take hold of something I couldn’t reach. What that is, I have no idea. Not knowing where such obsessive thoughts were coming from, I simply drowned myself in my work. Then one day I realized that my heart was withering, and in it there was nothing but pain. And that my beliefs, that I once held so passionately, had completely disappeared."
    },
    {
        "anime": "5 Centimeters per Second",
        "character": "Takaki Toono",
        "quote": "At what speed must I live...to be able to see you again..?"
    },
    {
        "anime": "Naruto",
        "character": "Pain",
        "quote": "Learn to embrace the fear of feeling about what it's like to contemplate what it is to know true pain. Because when I had nothing and no one - I always had Pain."
    },
    {
        "anime": "Naruto",
        "character": "Hagoromo Ōtsutsuki",
        "quote": "The past does not exist to remind us that the future cannot be changed. It exists to remind us what the future can be."
    },
    {
        "anime": "Naruto",
        "character": "Sai",
        "quote": "Even if I force myself to smile. It seems I'm the type of person who ends up being hated."
    },
    {
        "anime": "Naruto",
        "character": "Madara Uchiha",
        "quote": "I'd be lying if I said things are going according to my plan... but beggars can't be choosers, right?"
    },
    {
        "anime": "Naruto",
        "character": "Pain",
        "quote": "Feel pain, think about pain, accept pain, know pain... Shinra Tensei!"
    },
    {
        "anime": "Naruto",
        "character": "Madara Uchiha",
        "quote": "It seems that you still want to dance but... You will not be able to make steps anymore."
    },
    {
        "anime": "Naruto",
        "character": "Itachi Uchiha",
        "quote": "Knowledge and awareness are vague, and perhaps better called illusions. Everyone lives within their own subjective interpretation."
    },
    {
        "anime": "Naruto",
        "character": "Itachi Uchiha",
        "quote": "In this moment, I am euphoric. Not because of any phony Shinobi's blessing. But because, I'm enlightened by my intelligence."
    },
    {
        "anime": "Naruto",
        "character": "Sasuke Uchiha",
        "quote": "(About Sakura) Was she having fun in her little make-believe fantasy of true love? As for me, I have absolutely no reason to love her and likewise, I can see no reason why she would love me."
    },
    {
        "anime": "Naruto",
        "character": "Itachi Uchiha",
        "quote": "I actually don't think something like perfection exists. That is I think why we are born able to absorb things... and by comparing ourselves with something else we can finally head in a good direction."
    },
    {
        "anime": "Naruto",
        "character": "Naruto Uzumaki",
        "quote": "There is no telling what kind of pain will come  after me, but... if I stop believing because of that, if the hero should change, it'll turn into another story from the one my master left behind. Then it wont be Naruto! I can't write novels like my master did. That's why the sequel has to come from the life I live no matter how great the pain, I'll continue walking because that's who Naruto is!"
    },
    {
        "anime": "Naruto",
        "character": "Madara Uchiha",
        "quote": "[Last words to Hashirama] As comrades, huh... well... if that's how... we... will.... *smiles*"
    },
    {
        "anime": "Naruto",
        "character": "Madara Uchiha",
        "quote": "Love is not necessary, power is the only true necessity."
    },
    {
        "anime": "Naruto",
        "character": "Madara Uchiha",
        "quote": "The longer you live... The more you realize that reality is just made of pain, suffering and emptiness..."
    },
    {
        "anime": "Naruto",
        "character": "Madara Uchiha",
        "quote": "People cannot show each other their true feelings. Fear, suspicion, and resentment never subside."
    },
    {
        "anime": "Naruto",
        "character": "Sasuke Uchiha",
        "quote": "Having too many bonds causes one to lose focus, weakening their strongest wish, their greatest desire."
    },
    {
        "anime": "Naruto",
        "character": "Sasuke Uchiha",
        "quote": "No man chooses evil because it is evil; he only mistakes it for happiness, the good he seeks"
    },
    {
        "anime": "Naruto",
        "character": "Obito Uchiha",
        "quote": "The moment people come to know love, they run the risk of carrying hate."
    },
    {
        "anime": "Naruto",
        "character": "Might Guy",
        "quote": "It's not always possible to do what we want to do, but it's important to believe in something before you actually do it."
    },
    {
        "anime": "Naruto",
        "character": "Pain",
        "quote": "Even innocent foolish children will grow up in the face of pain, until their thoughts and beliefs are the same as their doubts."
    },
    {
        "anime": "Naruto",
        "character": "Sasuke Uchiha",
        "quote": "No man chooses evil because it is evil"
    },
    {
        "anime": "Naruto",
        "character": "Sai",
        "quote": "It's because Sakura loves Sasuke that she doesn't want him to sink any lower. It's because she loves him that she wants to rescue him from the evil path he currently walks. Even if the only way to do it is to kill him with her own two hands, I believe, she's prepared to do it because she loves him."
    },
    {
        "anime": "Naruto",
        "character": "Pain",
        "quote": "How can you say that you will never change? That you will not change, no matter how great the pain you face? Can you continue believing in yourself forever? Can you guarantee it? Can you have such faith in yourself?!"
    },
    {
        "anime": "Naruto",
        "character": "Pain",
        "quote": "We are but men, drawn to act in the name of revenge that we deem to be justice. But... if there is justice in revenge then that same justice will breed only more revenge... and trigger a cycle of hatred."
    },
    {
        "anime": "Naruto",
        "character": "Haku",
        "quote": "I am of no more use as his tool. Please, kill me."
    },
    {
        "anime": "Naruto",
        "character": "Shino Aburame",
        "quote": "Trying to improve by learning from others that is what calls friendship."
    },
    {
        "anime": "Naruto",
        "character": "Jiraiya",
        "quote": "Getting dumped always makes a man stronger. But then again, men aren't meant to pursue happiness."
    },
    {
        "anime": "Naruto",
        "character": "Nara Shikamaru",
        "quote": "It's stupid to talk about things you're not. Be yourself and you'll be fine."
    },
    {
        "anime": "Naruto",
        "character": "Naruto Uzumaki",
        "quote": "If you don't like your destiny, don't accept it. Instead, have the courage to change it the way you want it to be!"
    },
    {
        "anime": "Naruto",
        "character": "Kimimaro",
        "quote": "Humans... Do humans have a purpose when they are born? I have been wondering recently. Because they are born, do they have an important duty? The meaning of being born... For humans to find that answer... It is the one freedom God gave them."
    },
    {
        "anime": "Naruto",
        "character": "Might Guy",
        "quote": "If you want to be free from your suffering, make up your mind. If you give up on your dream, you will suffer more."
    },
    {
        "anime": "Naruto",
        "character": "Gaara",
        "quote": "Family? Let me tell you what kind of link I have with them. They are just lumps of meat linked by hatred and murderous intent!"
    },
    {
        "anime": "Naruto",
        "character": "Shikaku Nara",
        "quote": "Legends from the distant past are always exaggerated, but eventually, someone outdoes them... that's when new legends are born!"
    },
    {
        "anime": "Naruto",
        "character": "Ino Yamanaka",
        "quote": "Oh, I'm sorry. Her head's so empty, so I mistook her for a vase and put flowers in her. You might want to spit that out quick, though. Those can be quite poisonous."
    },
    {
        "anime": "Naruto",
        "character": "Madara Uchiha",
        "quote": "Power is not will, it is the phenomenon of physically making things happen."
    },
    {
        "anime": "Naruto",
        "character": "Might Guy",
        "quote": "You're right, all efforts are pointless... If you don't believe in yourself."
    },
    {
        "anime": "Naruto",
        "character": "Kiba Inuzuka",
        "quote": "Akamaru, what's wrong boy? Have you forgotten my scent? We've always been together haven't we? We grew up together. Akamaru please, somewhere in there, there has to be a part of you that remembers. Show me that you remember. AKAMARU! Forgive me. Can you? I know that I've brought you nothing but pain and suffering. I broke my word. I swore I'd always protect you. Akamaru I'm sorry. Sorry I wasn't a better master. I'm here. Here for you. Forever."
    },
    {
        "anime": "Naruto",
        "character": "Chouji Akimichi",
        "quote": "This punch is heavier than life itself!"
    },
    {
        "anime": "Naruto",
        "character": "Nara Shikamaru",
        "quote": "There's no advantage to hurrying through life."
    },
    {
        "anime": "Naruto",
        "character": "Neji Hyuuga",
        "quote": "[To Hinata At Chuunin Exams] So you're not going to withdraw? Then don't blame me for what happens to you."
    },
    {
        "anime": "Naruto",
        "character": "Gaara",
        "quote": "BLOOOOOOOOOOOOOOOD!!! MY BLOOOOOOOOOOOOOD!!!"
    },
    {
        "anime": "Naruto",
        "character": "Kiba Inuzuka",
        "quote": "A wall's a wall and there's no wall I can't punch a hole through!"
    },
    {
        "anime": "Naruto",
        "character": "Naruto Uzumaki",
        "quote": "When I'm with Iruka-sensei, I think if that's what having a father is like... *to Sasuke* When I'm with you, I think if that's what having a brother is like."
    },
    {
        "anime": "Naruto",
        "character": "Rock Lee",
        "quote": "If you believe in your dreams, I will prove to you, that you can achieve your dreams just by working hard."
    },
    {
        "anime": "Naruto",
        "character": "Madara Uchiha",
        "quote": "Don't improvise what you cannot handle."
    },
    {
        "anime": "Naruto",
        "character": "Pain",
        "quote": "Because of the existence of love - sacrifice is born. As well as hate. Then one comprehends... one knows PAIN."
    },
    {
        "anime": "Naruto",
        "character": "Gaara",
        "quote": "People cannot win against their loneliness."
    },
    {
        "anime": "Naruto",
        "character": "Itachi Uchiha",
        "quote": "Kabuto: Isn't acknowledging what you can't do the same as giving up?\n\nItachi: No, it means to forgive yourself for what you aren't able to do. Your comrades are there to make up for what you cannot do and to prevent you from ignoring things that you actually might have been able to do."
    },
    {
        "anime": "Naruto",
        "character": "Gaara",
        "quote": "Three times now... We've fought world wars for our own nations, our own villages. We've hurt one another. We've hated one another. That hatred bred a lust for power, and that lust for power created ME. I was a Jinchuuriki, the embodiment of hatred and power. And I hated this world, and all the people in it... I wanted to destroy it with my own hands. The exact same thing Akatsuki is trying to do today. But one man, one ninja from Konoha stopped me. I was his enemy, yet he wept for me! I hurt him, yet he called me his friend! He saved me! My enemy, my fellow Jinchuuriki... He suffered the same pain as me, yet bore no ill will! There are no enemies here because we've all suffered at Akatsuki's hand! SO THERE IS NO SAND, NO STONE, NO LEAF, NO MIST, NO CLOUD! THERE ARE ONLY SHINOBI! And if you still hold a grudge against the Sand, then when this war is over, come and take my head instead! Our enemies are after the friend who saved my life! If they take him, if we hand him over, our world is finished! I want to protect him, and I want to protect our world! But I'm too young to protect it all on my own! All of you lend me your aid!"
    },
    {
        "anime": "Naruto",
        "character": "Neji Hyuuga",
        "quote": "Hinata... this is the unalterable difference in strength... the distinction that separates the elite from the failure. This is the unchangeable reality. From the moment you said you wouldn't run, your defeat was inevitable. The only possible outcome was your present despair... Withdraw!"
    },
    {
        "anime": "Naruto",
        "character": "Yashamaru",
        "quote": "Love is... care and devotion you feel for the precious ones around you."
    },
    {
        "anime": "Naruto",
        "character": "Gaara",
        "quote": "Naruto... Just so you know, there will be a war to protect the Eight-Tails and Nine-Tails. In other words - you. For the sake of the ninja world and as the Kazekage, I will guard you with my life. If as a member of Akatsuki, Sasuke Uchiha stands in the way of the ninja coalition... I will show him no mercy."
    },
    {
        "anime": "Naruto",
        "character": "Kimimaro",
        "quote": "I will see the truth of this world... LORD OROCHIMARU WILL SHOW ME!!!"
    },
    {
        "anime": "Naruto",
        "character": "Nara Shikamaru",
        "quote": "It's not because I'm lazy, it's just because I don't care."
    },
    {
        "anime": "Naruto",
        "character": "Haku",
        "quote": "I'm sure that the boy I killed, who shared that skill, must also have grown up knowing the pain of which I speak. We are special. We are powerful. And we are feared."
    },
    {
        "anime": "Naruto",
        "character": "Orochimaru",
        "quote": "Real power is forged from the desire smoldering in the heart. It fans into a flame and begins to burn with an intensity scarcely imagined to be possible."
    },
    {
        "anime": "Naruto",
        "character": "Hatake Kakashi",
        "quote": "A ninja must see underneath the underneath."
    },
    {
        "anime": "Naruto",
        "character": "Kimimaro",
        "quote": "Is there really a god? If there is one, why does he keep me confined in here?"
    },
    {
        "anime": "Naruto",
        "character": "Itachi Uchiha",
        "quote": "Those who cannot acknowledge themselves, will eventually fail."
    },
    {
        "anime": "Naruto",
        "character": "Naruto Uzumaki",
        "quote": "The pain of being alone is completely out of this world, isn't it? I don't know why, but I understand your feelings so much, it actually hurts."
    },
    {
        "anime": "Naruto",
        "character": "Gaara",
        "quote": "Now there's something I understand a little better. Hate, sadness, even joy. To be able to share it with another person... Naruto Uzumaki. From fighting him I learned that. He knew pain like I did and then he taught me that you can change your path. I wish that one day I can be needed by someone. Not as a frightening weapon... But as the sand's Kazekage."
    },
    {
        "anime": "Naruto",
        "character": "Iruka Umino",
        "quote": "[About Naruto] Well that's typical. Not happy unless he's giving people a heart attack."
    },
    {
        "anime": "Naruto",
        "character": "Pain",
        "quote": "Justice comes from vengeance, but that justice only breeds more vengeance."
    },
    {
        "anime": "Naruto",
        "character": "Rock Lee",
        "quote": "Stop it! How dare you disrespect an opponent that fought you with all he had!?"
    },
    {
        "anime": "Naruto",
        "character": "Gaara",
        "quote": "Bitter crimson tears flow from lifeless eyes, and mingle with the endless sands... Bestowing ever greater power upon the demon god."
    },
    {
        "anime": "Naruto",
        "character": "Madara Uchiha",
        "quote": "Man seeks peace, yet at the same time yearning for war... Those are the two realms belonging solely to man. Thinking of peace whilst spilling blood is something that only humans could do. They're two sides of the same coin... to protect something... another must be sacrificed."
    },
    {
        "anime": "Naruto",
        "character": "Orochimaru",
        "quote": "There probably isn't any meaning in life. Perhaps you can find something interesting to do while you are alive. Like how you found that flower. Like how I found you."
    },
    {
        "anime": "Naruto",
        "character": "Kimimaro",
        "quote": "[to the Sound Ninja Four] Which do you prefer? To die, or to obey?"
    },
    {
        "anime": "Naruto",
        "character": "Haku",
        "quote": "I want to make his dreams come true..."
    },
    {
        "anime": "Naruto",
        "character": "Kimimaro",
        "quote": "If Tayuya comes back, I'll kill her."
    },
    {
        "anime": "Naruto",
        "character": "Kabuto Yakushi",
        "quote": "Mm, she's strong and scary. I bet she's single."
    },
    {
        "anime": "Naruto",
        "character": "Nara Shikamaru",
        "quote": "Someday, I just want to marry a regular girl who isn't too ugly and not too pretty. Have two children, first a girl, then a boy. Retire after my daughter is married and my son becomes a successful ninja, and spend the rest of my life playing shōgi or Go. Then die of old age before my wife."
    },
    {
        "anime": "Naruto",
        "character": "Naruto Uzumaki",
        "quote": "When people have different opinions, you should apply the majority vote."
    },
    {
        "anime": "Naruto",
        "character": "Hatake Kakashi",
        "quote": "[thinking] If I'm still sane by the time I finish their training it'll be a miracle!"
    },
    {
        "anime": "Naruto",
        "character": "Kisame Hoshigaki",
        "quote": "[after learning Guy Sensei's name. Might Guy] Yeah, mighty stupid looking guy!"
    },
    {
        "anime": "Naruto",
        "character": "Orochimaru",
        "quote": "Maybe, just maybe, there is no purpose in life... but if you linger a while longer in this world, you might discover something of value in it."
    },
    {
        "anime": "Naruto",
        "character": "Sasori",
        "quote": "What's the point of something that disappears as soon as it's born?"
    },
    {
        "anime": "Naruto",
        "character": "Yashamaru",
        "quote": "Physical wounds will definitely bleed and may look painful \nbut over time they heal by themselves and if you apply medicine, \nthey will heal faster. What's troublesome are wounds of the heart. Nothing is harder to heal. They're a bit different from physical injuries. You can't apply medicine for one thing and sometimes, they never heal. There's only one cure for a wound of the heart. \nIt's a bit bothersome and you can only receive it from someone else. What is it? Love."
    },
    {
        "anime": "Naruto",
        "character": "Obito Uchiha",
        "quote": "I'm no one. I don't want to be anyone. All I care about is completing the moon's eye plan. This world is completely worthless. There is nothing left in it but misery."
    },
    {
        "anime": "Naruto",
        "character": "Jiraiya",
        "quote": "A person grows up when he's able to overcome hardships. Protection is important, but there are some things that a person must learn on his own."
    },
    {
        "anime": "Naruto",
        "character": "Nara Shikamaru",
        "quote": "He turned a room full of strangers into a room full of enemies with just one sentence."
    },
    {
        "anime": "Naruto",
        "character": "Neji Hyuuga",
        "quote": "Fear. That is what we live with. And we live it everyday. Only in death are we free of it."
    },
    {
        "anime": "Naruto",
        "character": "Gamabunta",
        "quote": "What's your wish? Peace? Money? Or the world? Whatever you wish for, it's something you have to get with your own strength!"
    },
    {
        "anime": "Naruto",
        "character": "Tobi",
        "quote": "It's too late to regret. Reality is just cruelly moving forward."
    },
    {
        "anime": "Naruto",
        "character": "Naruto Uzumaki",
        "quote": "Because they saved me from myself, they rescued me from my loneliness. They were the first to accept me for who I am. They're my friends."
    },
    {
        "anime": "Naruto",
        "character": "Jiraiya",
        "quote": "Rejection is a part of any man’s life. If you can’t accept and move past rejection, or at least use it as writing material - you’re not a real man."
    },
    {
        "anime": "Naruto",
        "character": "Haku",
        "quote": "Can you understand? Not having a dream... not being needed by anyone... The pain of merely being alive."
    },
    {
        "anime": "Naruto",
        "character": "Itachi Uchiha",
        "quote": "The ones who aren't able to acknowledge their own selves are bound to fail."
    },
    {
        "anime": "Naruto",
        "character": "Pain",
        "quote": "Pain is the way to bring peace."
    },
    {
        "anime": "Naruto",
        "character": "Hatake Kakashi",
        "quote": "I've lived longer than you. And times have been bad. I know the pain of loss. You and I haven't really been fortunate. It's true. But it could be worse. For me, and for you, too... We've found good friends, haven't we? Because of your losses, you should understand."
    },
    {
        "anime": "Naruto",
        "character": "Sakura Haruno",
        "quote": "It's always like this. The only things I can ever do for Naruto are the little things anyone could do..."
    },
    {
        "anime": "Naruto",
        "character": "Pain",
        "quote": "Even the most ignorant, innocent child will eventually grow up as they learn what true pain is. It affects what they say, what they think… and they become real people."
    },
    {
        "anime": "Naruto",
        "character": "Obito Uchiha",
        "quote": "Somewhere inside of me?! Take a good look, there's nothing inside of me anymore!!! I don't feel pain, I don't feel anything! You need to let that guilt go Kakashi. This wind hole wasn't your doing... It was made by this evil, cruel world."
    },
    {
        "anime": "Naruto",
        "character": "Naruto Uzumaki",
        "quote": "While you're alive, you need a reason for your existence. Being unable to find one is the same as being dead."
    },
    {
        "anime": "Naruto",
        "character": "Naruto Uzumaki",
        "quote": "When you give up, your dreams and everything else, they're gone."
    },
    {
        "anime": "Naruto",
        "character": "Gaara",
        "quote": "We have walked through the darkness of this world, that’s why we are able to see even a sliver of light."
    },
    {
        "anime": "Naruto",
        "character": "Kiba Inuzuka",
        "quote": "I must be a pretty pathetic owner for you to have bitten me, Akamaru...."
    },
    {
        "anime": "Naruto",
        "character": "Itachi Uchiha",
        "quote": "Now I feel that maybe knowing who I actually am is the key to reach perfection. Because that means knowing what I can and cannot do."
    },
    {
        "anime": "Naruto",
        "character": "Hatake Kakashi",
        "quote": "I really am... shinobi trash. But the one thing I still learned is this. That void is something that everyone helps you fill. Just because you face adversity and hardships, is no reason to give up on this world. A person willing to throw away all those memories... of their friends and comrades, will never find peace of mind. Resorting to something like that isn't going to bury that hole. If you persevere and endure, someone will be there to support you!"
    },
    {
        "anime": "Naruto",
        "character": "Itachi Uchiha",
        "quote": "True Change cannot be made if it is bound by laws and limitations, predictions and imagination."
    },
    {
        "anime": "Naruto",
        "character": "Pain",
        "quote": "Even children are forced to grow up in the face of pain."
    },
    {
        "anime": "Naruto",
        "character": "Kankuro",
        "quote": "[Thinking] What a sucker. He doesn't know I can re-establish control over my puppet within a blink of an eye. It's what makes me an expert puppet master. And so what if Crow's body is out of commission? I don't need his body. Every part of him is a lethal weapon. [To Shino] Looks like you underestimated me, bug boy. For the last time! There's enough poison on that to drop an elephant, so you're dead."
    },
    {
        "anime": "Naruto",
        "character": "Pain",
        "quote": "People are stupid. If I don't do this, there will be no peace. Eventually, time will pass and the pain will heal. Eventually, checkmate's power will weaken and people will begin fighting again. This time, they will use the weapon themselves and once more know true pain. And for the short time, peace will come again. It will give birth to short period of peace within this endless chain of hatred. That's my wish."
    },
    {
        "anime": "Naruto",
        "character": "Hatake Kakashi",
        "quote": "I've been around longer than you have, kid. And I've seen my share of troubles. You're not the only one who knows what it's like to lose somebody. It looks like neither of us has led a charming life, have we? Still, it's not that bad. At least you and I have been lucky enough to find new comrades to help fill the void."
    },
    {
        "anime": "Naruto",
        "character": "Haku",
        "quote": "That is when I realized that in all of the world no one needed me. I was alone."
    },
    {
        "anime": "Naruto",
        "character": "Kimimaro",
        "quote": "I've been wondering... There must be a purpose for people being born into this world. Why are we here? What does it mean? I've been thinking about it a lot lately. I realized that finding our purpose IS the meaning. That's why we're here. And the ones who find it... They're the only ones who are truly free."
    },
    {
        "anime": "Naruto",
        "character": "Sasuke Uchiha",
        "quote": "Tears and rain, fall down on my face, my body is unable to stay yet my heart is unwilling to leave."
    },
    {
        "anime": "Naruto",
        "character": "Neji Hyuuga",
        "quote": "The difference between stupidity and genius, is that genius has its limits."
    },
    {
        "anime": "Naruto",
        "character": "Hatake Kakashi",
        "quote": "Behind this mask is...Another mask! Pretty cool, huh?"
    },
    {
        "anime": "Naruto",
        "character": "Iruka Umino",
        "quote": "[when Naruto transforms into a woman in front of the whole class] CUT THE STUPID TRICKS! THIS IS YOUR LAST WARNING!!"
    },
    {
        "anime": "Naruto",
        "character": "Madara Uchiha",
        "quote": "Nine-Tails, you are merely a momentary life, a temporary existence of coalesced energy... energy that once was a single, ultimate form! An unstable force, lacking in intelligence or sapience, you require a guide to show you purpose. That guide is the Uchiha! The tailed beasts are but slaves to those with blessed eyes. Obey!"
    },
    {
        "anime": "Naruto",
        "character": "Hatake Kakashi",
        "quote": "Sorry I'm late guys, a black cat crossed my path so I had to go the long way."
    },
    {
        "anime": "Naruto",
        "character": "Chouji Akimichi",
        "quote": "[When Ino visits him in the hospital] Hehe. I'm also the type that gets girls to visit him. Take that, Shikamaru!"
    },
    {
        "anime": "Naruto",
        "character": "Iruka Umino",
        "quote": "When a person dies, he disappears, along with his past, current lifestyle, and his future. Many people die in missions and wars. They die easily and in surprisingly simple ways. Hayate was one of them. Those who die have goals and dreams. But everyone has something as important as those. Parents, siblings, friends, lovers... people who are important to you. They trust and help each other. The bond between the people important to you ever since birth and the string that binds them becomes thicker and stronger as time goes by... It's beyond reason. Those bound to you by that string will do that because it is important."
    },
    {
        "anime": "Naruto",
        "character": "Kankuro",
        "quote": "But I want to play around before some noisy people come!"
    },
    {
        "anime": "Naruto",
        "character": "Ohnoki",
        "quote": "It's because I've experienced pain in the past, that I can even consider what would be best for the future!"
    },
    {
        "anime": "Naruto",
        "character": "Kankuro",
        "quote": "You tick me off. I hate short people anyway. And you're so impertinent for someone younger than me. It makes me want to break you."
    },
    {
        "anime": "Naruto",
        "character": "Naruto Uzumaki",
        "quote": "Don't underestimate me! I don't quit and I don't run! You can act tough all you want! You're not gonna scare me off! No way! I don't care if I DO get stuck as a Genin for the rest of my life! I'll still be Hokage someday!"
    },
    {
        "anime": "Naruto",
        "character": "Hatake Kakashi",
        "quote": "The hole in one's heart gets filled by others around you. Friends won't flock to someone who abandons the memory of his friends and gives up on the world just because things don't go the way he wants them to. That won't help fill the hole in your heart. And people won't help those who run away and do nothing. As long as you don't give up, there will always be salvation."
    },
    {
        "anime": "Naruto",
        "character": "Jiraiya",
        "quote": "A place where someone still thinks about you is a place you can call home."
    },
    {
        "anime": "Naruto",
        "character": "Gaara",
        "quote": "One day I'd like to become something precious to others."
    },
    {
        "anime": "Naruto",
        "character": "Naruto Uzumaki",
        "quote": "Failing doesn't give you a reason to give up as long as you believe."
    },
    {
        "anime": "Naruto",
        "character": "Gaara",
        "quote": "If love is just a word, then why does it hurt so much if you realize it isn't there?"
    },
    {
        "anime": "Naruto",
        "character": "Jiraiya",
        "quote": "All the girls in Konoha are so hot these days."
    },
    {
        "anime": "Naruto",
        "character": "Kimimaro",
        "quote": "You've only seen one of my dances."
    },
    {
        "anime": "Naruto",
        "character": "Chouji Akimichi",
        "quote": "[talking about food] The last bite. It is the final one, and the most suitable one to enjoy the most. No matter what it costs, I will not give it up."
    },
    {
        "anime": "Naruto",
        "character": "Kimimaro",
        "quote": "I see...since I am no longer going to be Lord Orochimaru's vessel, my duty is to protect the vessel."
    },
    {
        "anime": "Naruto",
        "character": "Tenten",
        "quote": "The weaker you are the louder you bark."
    },
    {
        "anime": "Naruto",
        "character": "Hatake Kakashi",
        "quote": "Leaf Village Secret-Finger Justu...1,000 Years of Death!!! *sticks his fingers up Naruto's ass*"
    },
    {
        "anime": "Naruto",
        "character": "Kankuro",
        "quote": "A fair warning... we ninja of the Sand aren't as easygoing as those of the Leaf. But getting close to Kuroari so carelessly...isn't good!"
    },
    {
        "anime": "Naruto",
        "character": "Itachi Uchiha",
        "quote": "Self-sacrifice... A nameless shinobi who protects peace within its shadow. That is a true shinobi."
    },
    {
        "anime": "Naruto",
        "character": "Pain",
        "quote": "Human nature pursues strife."
    },
    {
        "anime": "Naruto",
        "character": "Pain",
        "quote": "Religion, ideology, resources, land, spite, love or just because. No matter how pathetic the reason, it's enough to start a war."
    },
    {
        "anime": "Naruto",
        "character": "Naruto Uzumaki",
        "quote": "When people are protecting something truly special to them, they truly can become... as strong as they can be."
    },
    {
        "anime": "Naruto",
        "character": "Naruto Uzumaki",
        "quote": "It's not the face that makes someone a monster, it's the choices they make with their lives."
    },
    {
        "anime": "Naruto",
        "character": "Naruto Uzumaki",
        "quote": "Hard work is worthless for those that don't believe in themselves."
    },
    {
        "anime": "Naruto",
        "character": "Jiraiya",
        "quote": "Rejection makes a man stronger."
    },
    {
        "anime": "Naruto",
        "character": "Orochimaru",
        "quote": "Darkness. When everything that you know and love is taken away from you so harshly. All you can think about is anger, hatred and even revenge. And no one can save you."
    },
    {
        "anime": "Naruto",
        "character": "Naruto Uzumaki",
        "quote": "Sakura-chan, you sure do love Sasuke, don't you?"
    },
    {
        "anime": "Naruto",
        "character": "Haku",
        "quote": "Often people have it wrong, mistakenly believing... that showing mercy to an enemy is kindness. They spare the foe whose life is in their hands. But don't you see? It's an empty existence, to go on living... alone and unloved... when defeat's already cost you your dream!"
    },
    {
        "anime": "Naruto",
        "character": "Hatake Kakashi",
        "quote": "In the shinobi world, those that break the written and unwritten rules are deemed trash... but be that as it may... Those that would desregard their comrades so easily are even worse than trash. And those who don't have the decency to respect the memories of their comrades are the worst."
    },
    {
        "anime": "Naruto",
        "character": "Obito Uchiha",
        "quote": "No one cared who I was until I put on a mask."
    },
    {
        "anime": "Naruto",
        "character": "Kimimaro",
        "quote": "Lets see, how should I kill you?"
    },
    {
        "anime": "Naruto",
        "character": "Itachi Uchiha",
        "quote": "He who forgives and acknowledges himself... that is what it truly means to be strong!"
    },
    {
        "anime": "Naruto",
        "character": "Itachi Uchiha",
        "quote": "It is not wise to judge others based on your own preconceptions and by their appearances."
    },
    {
        "anime": "Naruto",
        "character": "Kabuto Yakushi",
        "quote": "The more you want something, the harder it is to wait for it."
    },
    {
        "anime": "Naruto",
        "character": "Yashamaru",
        "quote": "A wound of a heart is different from a flesh wound. Unlike a flesh wound, there are no ointments to heal it, and there are times when they never heal."
    },
    {
        "anime": "Naruto",
        "character": "Orochimaru",
        "quote": "True power is forged from the desire smoldering in the heart, it fans into a flame and begins to burn with an intensity one scarcely imagines to be possible..."
    },
    {
        "anime": "Naruto",
        "character": "Iruka Umino",
        "quote": "I hate the fox, but the boy - I don't hate the boy."
    },
    {
        "anime": "Naruto",
        "character": "Naruto Uzumaki",
        "quote": "So shut up about \"destiny\" and...how people can't change! 'Cause... unlike me... you're not a \"failure\"."
    },
    {
        "anime": "Naruto",
        "character": "Sakura Haruno",
        "quote": "The things that are most important aren't written in books. You have to learn them by experiencing them yourself."
    },
    {
        "anime": "Naruto",
        "character": "Ino Yamanaka",
        "quote": "I believe you have the potential to bloom into something even more beautiful than the cosmos."
    },
    {
        "anime": "Naruto",
        "character": "Haku",
        "quote": "{TO NARUTO} Oh, by the way... I'm a boy"
    },
    {
        "anime": "Naruto",
        "character": "Hatake Kakashi",
        "quote": "Forget about revenge. The fate of those who seek revenge is grim. It's tragic, You will end up suffering and hurting yourself even more. Even if you do succeed in getting revenge, the only thing that remains is emptiness."
    },
    {
        "anime": "Naruto",
        "character": "Madara Uchiha",
        "quote": "....Would you consider dying together \"Teamwork\" as well?"
    },
    {
        "anime": "Naruto",
        "character": "Naruto Uzumaki",
        "quote": "If you don't like the hand that fate's dealt you with, fight for a new one!"
    },
    {
        "anime": "Naruto",
        "character": "Sakura Haruno",
        "quote": "Every one of us must do what's in their power! If we're going to die anyway, then it's better to die fighting than to do nothing!"
    },
    {
        "anime": "Naruto",
        "character": "Chouji Akimichi",
        "quote": "Chubbies rule!"
    },
    {
        "anime": "Naruto",
        "character": "Pain",
        "quote": "Do you understand pain a little now? If you don't share someone's pain, you can never understand them. But just because you understand them doesn't mean you can come to an agreement. That's the truth"
    },
    {
        "anime": "Naruto",
        "character": "Pain",
        "quote": "Love breeds sacrifice... which in turn breeds hatred. Then you can know pain."
    },
    {
        "anime": "Naruto",
        "character": "Shimura Danzo",
        "quote": "Emotion leads one to hate... and hate leads one to conflict and war."
    },
    {
        "anime": "Naruto",
        "character": "Orochimaru",
        "quote": "[To Sarutobi] What nonsense! In the grand scheme of time, you're nothing more than a trivial footnote in the brief history of a cluster of huts called the \"Leaf Village\"! In time, the Hokage Stone Faces will crumble and be worn down to nothing..."
    },
    {
        "anime": "Naruto",
        "character": "Kisame Hoshigaki",
        "quote": "Konoha's Uchiha clan and the Mist's Seven Shinobi-gatana seem petty before his name."
    },
    {
        "anime": "Naruto",
        "character": "Tsunade",
        "quote": "People become stronger because they have things they cannot forget. That's what you call growth."
    },
    {
        "anime": "Naruto",
        "character": "Nara Shikamaru",
        "quote": "I could say I'm not sad, but I'd be lying. The problem is the world won't let me stay a kid forever, so I can't lie around crying about it either."
    },
    {
        "anime": "Naruto",
        "character": "Itachi Uchiha",
        "quote": "People's lives don't end when they die. It ends when they lose faith."
    },
    {
        "anime": "Naruto",
        "character": "Neji Hyuuga",
        "quote": "People share only one common fate... death."
    },
    {
        "anime": "Naruto",
        "character": "Hatake Kakashi",
        "quote": "Hmmm...how do I put this? My first impression of this group...you're a bunch of idiots!"
    },
    {
        "anime": "Naruto",
        "character": "Nara Shikamaru",
        "quote": "Regardless of our limitations, we can always be of some use. Our power may seem insignificant... but it may just prove to be useful in the grand scheme of things. Stay focused. Never avert your eyes, because if an opening arises, even our insignificant power may be enough to determine the fate of the world. Which is why everyone must stay alert and ready to strike at any moment!"
    },
    {
        "anime": "Naruto",
        "character": "Naruto Uzumaki",
        "quote": "My power isn't the Rasengan or Sage Jutsu or the Nine Tails chakra. My power is right here. [points to the center of his chest]"
    },
    {
        "anime": "Naruto",
        "character": "Madara Uchiha",
        "quote": "In this world, wherever there is light - there are also shadows. As long as the concept of winners exists, there must also be losers. The selfish desire of wanting to maintain peace causes wars, and hatred is born to protect love."
    },
    {
        "anime": "Naruto",
        "character": "Ōnoki",
        "quote": "Never give up without even trying. Do what you can, no matter how small the effect it may have!"
    },
    {
        "anime": "Naruto",
        "character": "Itachi Uchiha",
        "quote": "I always lied to you telling you to forgive me. I used these hands to keep you at distance... I did not want you to get involved. But now... I think you could have changed father and mother. Perhaps even the entire Uchiha. If I would have stood in front of you and looked you in the eyes from the very beginning... talked to you instead of down to you... and been open about everything. But I failed, and speaking to you now, like this, isn't going to undo the permanent damage that's already been done to you. That's why I wanted to show you the truth. Even if it's just a little. And no matter what you decide to do from here on out, you never have to forgive me - I will always love you."
    },
    {
        "anime": "Naruto",
        "character": "Naruto Uzumaki",
        "quote": "People who continue to put their lives on the line to defend their faith become heroes and continue to exist on in legend."
    },
    {
        "anime": "Naruto",
        "character": "Itachi Uchiha",
        "quote": "Those who forgive themselves, and are able to accept their true nature... They are the strong ones!"
    },
    {
        "anime": "Naruto",
        "character": "Gaara",
        "quote": "Peace under an illusion is not true peace. It's only meaningful if the real world manages to accomplish it."
    },
    {
        "anime": "Naruto",
        "character": "Haku",
        "quote": "It is only through the eyes of others that our lives have any meaning."
    },
    {
        "anime": "Naruto",
        "character": "Hatake Kakashi",
        "quote": "Some people want power and they get mad when they don't get it. They take their fury out on everyone else. You don't want it, it becomes you."
    },
    {
        "anime": "Naruto",
        "character": "Orochimaru",
        "quote": "Either people change or they die before they do. It's one or the other."
    },
    {
        "anime": "Naruto",
        "character": "Haku",
        "quote": "Is there... somebody precious to you?"
    },
    {
        "anime": "Naruto",
        "character": "Kisame Hoshigaki",
        "quote": "Hmm... Itachi... it would be annoying if he moved around a lot. Perhaps we should cut off a leg or two?"
    },
    {
        "anime": "Naruto",
        "character": "Kisame Hoshigaki",
        "quote": "Hmhmhmhm, I think I will play with you a bit before killing you!"
    },
    {
        "anime": "Naruto",
        "character": "Hatake Kakashi",
        "quote": "I will show you my own move."
    },
    {
        "anime": "Naruto",
        "character": "Hatake Kakashi",
        "quote": "Gai...what I said earlier...I was out of line. I was being a self-righteous fool. I realize now that if I'd been in your shoes, I probably couldn't have stopped him, either."
    },
    {
        "anime": "Naruto",
        "character": "Anko Mitarashi",
        "quote": "Time's a-wastin' people, let's go!"
    },
    {
        "anime": "Naruto",
        "character": "Hatake Kakashi",
        "quote": "Sorry I'm late. You wouldn't believe the traffic."
    },
    {
        "anime": "Naruto",
        "character": "Zabuza Momochi",
        "quote": "His soul was as pure as snow."
    },
    {
        "anime": "Naruto",
        "character": "Naruto Uzumaki",
        "quote": "If we fight again... We're both gonna die."
    },
    {
        "anime": "Naruto",
        "character": "Itachi Uchiha",
        "quote": "I'll admit that you're stronger than before. But because of that, you seem to have lost sight of what's truly important. Now listen carefully. The people of the village, who once abhorred you, have begun to admire you. They think of you as a comrade. It's because you fought hard for their acceptance. You once said it was everyone who cares about you who helped you get where you are now. If you forget others because you have power, and become arrogant and egotistical, you'll eventually become just like Madara. No matter how powerful you become, do not try to shoulder everything alone. Becoming the Hokage doesn't mean people will acknowledge you. But when the people acknowledge you, you can become Hokage. Never forget your friends!"
    },
    {
        "anime": "Naruto",
        "character": "Kimimaro",
        "quote": "I don't hate the darkness. It was IN the darkness that I was raised."
    },
    {
        "anime": "Naruto",
        "character": "Kiba Inuzuka",
        "quote": "It's not bad enough they buried us alive in the oversized dung heap, but now they're stealing our chakra. You gotta give these guys credit for thoroughness!"
    },
    {
        "anime": "Naruto",
        "character": "Orochimaru",
        "quote": "It's human nature not to realize the true value of something, unless they lose it."
    },
    {
        "anime": "Naruto",
        "character": "Pain",
        "quote": "Just by living, people hurt others without even realizing it. So long as humanity exists, hate will also exist. There is no peace in this cursed world. War is just a crime paid for by the pain of the defeated..."
    },
    {
        "anime": "Naruto",
        "character": "Madara Uchiha",
        "quote": "Talking about peace whilst spilling blood, it's something that only humans can do."
    },
    {
        "anime": "Naruto",
        "character": "Itachi Uchiha",
        "quote": "Any technique is worthless before my eyes."
    },
    {
        "anime": "Naruto",
        "character": "Kabuto Yakushi",
        "quote": "[about the inefficacy of his attack against Tsunade] Did it not penetrate deep enough because of her fat breasts?"
    },
    {
        "anime": "Naruto",
        "character": "Nara Shikamaru",
        "quote": "*To Temari* It really doesn't matter to me if I ever become a chūnin or not, but I guess I shouldn't let myself be beaten by a female, so let's do it."
    },
    {
        "anime": "Naruto",
        "character": "Nara Shikamaru",
        "quote": "Laziness is the mother of all bad habits. But ultimately she is a mother and we should respect her."
    },
    {
        "anime": "Naruto",
        "character": "Naruto Uzumaki",
        "quote": "Once you question your own belief, it's over."
    },
    {
        "anime": "Naruto",
        "character": "Kiba Inuzuka",
        "quote": "I called you an idiot, idiot!"
    },
    {
        "anime": "Naruto",
        "character": "Nagato",
        "quote": "If you don't share someone's pain. You can never understand them."
    },
    {
        "anime": "Naruto",
        "character": "Ino Yamanaka",
        "quote": "Billboard brow!!!"
    },
    {
        "anime": "Naruto",
        "character": "Naruto Uzumaki",
        "quote": "Sasuke, I always knew you were alone. In the beginning I was glad because I thought you were like me - I wanted to talk to you! But you... didn't speak. You always had everyone watching you. You could do everything and we were too different. So I decided that you would become my rival. I didn't want to lose because I was called a loser all the time. Even when we became Team 7, I still thought this way. I always tried to lie but... but the truth is... I always wanted to be like you. I aspired to be like you. Because of that... I was glad that you wanted to fight me."
    },
    {
        "anime": "Naruto",
        "character": "Itachi Uchiha",
        "quote": "It's never been \"The one who becomes Hokage will be acknowledge by everyone\", it's \"The one who is acknowledge by everyone, becomes the Hokage\"."
    },
    {
        "anime": "Naruto",
        "character": "Hiruzen Sarutobi",
        "quote": "It doesn't matter what you do, if you live and die as you like. However, no matter what road you end up taking, remember to protect the people that are precious to you."
    },
    {
        "anime": "Naruto",
        "character": "Hatake Kakashi",
        "quote": "I don't know what this boy means to you, Gai, but I shouldn't have to tell you that we never bring our personal feelings into play. I didn't think you were capable of it."
    },
    {
        "anime": "Naruto",
        "character": "Sasuke Uchiha",
        "quote": "I have told you before, I'm an avenger. I don't care about this test, Chunin or whatever. 'Am I strong?' that's the answer I want."
    },
    {
        "anime": "Naruto",
        "character": "Nara Shikamaru",
        "quote": "*To himself, while fighting Temari* Oh man... those clouds are so lucky. so free. More to the point, I didn't feel like doing this in the first place. And I only became a ninja because I thought life would've been more interesting as one... I suppose things aren't gonna be that simple."
    },
    {
        "anime": "Naruto",
        "character": "Gaara",
        "quote": "I took the life of the woman I was supposed to call mother in the process of being born... in order to become the world's strongest shinobi... I became the incarnation of sand..."
    },
    {
        "anime": "Naruto",
        "character": "Nagato",
        "quote": "War brings death. And wounds and pain to both sides. There's nothing harder to accept, than the deaths of those you love. So you believe they could never die. Especially those who haven't known war."
    },
    {
        "anime": "Naruto",
        "character": "Naruto Uzumaki",
        "quote": "Sasuke! Sasuke! Sasuke! What does he have that I don't have?!"
    },
    {
        "anime": "Naruto",
        "character": "Haku",
        "quote": "Often people have it wrong, mistakenly believing...that showing mercy to an enemy is kindness. They spare the foe whose life is in their hands... But don't you see? It's an empty existence... to go on living... alone and unloved... when defeat's already cost you your dream!"
    },
    {
        "anime": "Naruto",
        "character": "Iruka Umino",
        "quote": "It seems like the small leaves in the Village of Konoha have inherited that \"will of fire\" you spoke of, Third. The fire on the leaves will eventually burn greater and stronger... It will flash its light and protect this village."
    },
    {
        "anime": "Naruto",
        "character": "Chouji Akimichi",
        "quote": "I'm not fat, I'm pleasingly plump!"
    },
    {
        "anime": "Naruto",
        "character": "Itachi Uchiha",
        "quote": "The village does have its dark side and its inconsistencies, but I'm still Konoha's Itachi Uchiha."
    },
    {
        "anime": "Naruto",
        "character": "Kimimaro",
        "quote": "[after Naruto does his Shadow Clone Jutsu] Oh, there sure is a lot of garbage scattered around here. But, trash is just trash after all. It simply needs to be cleaned up."
    },
    {
        "anime": "Naruto",
        "character": "Naruto Uzumaki",
        "quote": "If the father's responsibility is to protect the child... then my responsibility is to exceed the father."
    },
    {
        "anime": "Naruto",
        "character": "Itachi Uchiha",
        "quote": "No single thing is perfect by itself. That's why we're born to attract other things to make up for what we lack. I think we start walking in the right direction only after we start getting our counterparts beside us."
    },
    {
        "anime": "Naruto",
        "character": "Sasuke Uchiha",
        "quote": "I understand now. Even if I must take the devil's fruit, I must gain power. I am an avenger."
    },
    {
        "anime": "Naruto",
        "character": "Kisame Hoshigaki",
        "quote": "I'll enjoy shaving you to death."
    },
    {
        "anime": "Naruto",
        "character": "Genma Shiranui",
        "quote": "When captured birds grow wiser, they try to open the cage with their beaks. They don't give up, because they want to fly again."
    },
    {
        "anime": "Naruto",
        "character": "Tobi",
        "quote": "Not one wish ever gets granted in this world."
    },
    {
        "anime": "Naruto",
        "character": "Gaara",
        "quote": "Just because someone is important to you, it doesn't necessarily mean that, that person is good. Even if you knew that person was evil... People cannot win against their loneliness."
    },
    {
        "anime": "Naruto",
        "character": "Kiba Inuzuka",
        "quote": "Hinata, untie the ropes before you faint."
    },
    {
        "anime": "Naruto",
        "character": "Sasori",
        "quote": "True beauty lies in things that last forever, never rotting or fading."
    },
    {
        "anime": "Naruto",
        "character": "Kimimaro",
        "quote": "*referring to Orochimaru* I am not his pawn..! He is the one, the only one who ever gave my life meaning!! But how could the likes of you EVER UNDERSTAND THAT?!?"
    },
    {
        "anime": "Naruto",
        "character": "Gaara",
        "quote": "You can make a rain of 1,000 needles. I will make it rain blood."
    },
    {
        "anime": "Naruto",
        "character": "Itachi Uchiha",
        "quote": "Even the strongest of opponents always has a weakness."
    },
    {
        "anime": "Naruto",
        "character": "Naruto Uzumaki",
        "quote": "Listen to yourself whining and complaining like some sorry little victim! You can whimper all day for all I care, you're nothing but a coward!"
    },
    {
        "anime": "Naruto",
        "character": "Rock Lee",
        "quote": "My motto is to be stronger than yesterday, if I have to I'll be stronger than half a day ago, even a minute ago!"
    },
    {
        "anime": "Naruto",
        "character": "Hatake Kakashi",
        "quote": "I'm Hatake Kakashi. Things I like and things I hate? I don't feel like telling you that. My dreams for the future? Never really thought about that. As for my hobbies... I have lots of hobbies."
    },
    {
        "anime": "Naruto",
        "character": "Nara Shikamaru",
        "quote": "In life, nothing good comes out of hurrying."
    },
    {
        "anime": "Naruto",
        "character": "Might Guy",
        "quote": "DYNAMIC ENTRY!"
    },
    {
        "anime": "Naruto",
        "character": "Naruto Uzumaki",
        "quote": "To become Hokage is my dream!"
    },
    {
        "anime": "Naruto",
        "character": "Iruka Umino",
        "quote": "[as a child] Why should I be sad?! My parents died protecting the village from the monster fox. They're heroes, and I'm the son of those heroes! If I cry, it's because I'm happy! I'm not even sad that they went and left me all alone..."
    },
    {
        "anime": "Naruto",
        "character": "Sai",
        "quote": "The best way to escape reality without running is smiling even if it is obviously fake."
    },
    {
        "anime": "Naruto",
        "character": "Pain",
        "quote": "You think you're the only ones who matter. You think you can put off death. But that peace made you foolish and thoughtless. If you kill someone, someone else will kill you... this hatred binds us together."
    },
    {
        "anime": "Naruto",
        "character": "Nara Shikamaru",
        "quote": "It’s because we help out when they’re in trouble that we can count on them to come running when we need it."
    },
    {
        "anime": "Naruto",
        "character": "Pain",
        "quote": "Love is the reason why there is pain. When we lose someone precious to us, hate is born. Vengeance is the product of that hate and so death follows. But in death there is only more death. This will give rise to more pains. In this cursed world we live in, it is a cycle of hatred that will not cease. You and I seek the same thing that Jiraiya-sensei wanted. Let me ask you this: How will you confront this hatred in order to create peace?"
    },
    {
        "anime": "Naruto",
        "character": "Jiraiya",
        "quote": "Knowing what it feels to be in pain, is exactly why we try to be kind to others."
    },
    {
        "anime": "Naruto",
        "character": "Pain",
        "quote": "Sometimes you must hurt in order to know, fall in order to grow, lose in order to gain because life's greatest lessons are learned through pain."
    },
    {
        "anime": "Naruto",
        "character": "Gaara",
        "quote": "In order to escape a road of solitude, one has to work hard, and forge a new path with their own power."
    },
    {
        "anime": "Naruto",
        "character": "Gaara",
        "quote": "It's too bad I don't think of you as anything. If you get in my way... I'll kill you."
    },
    {
        "anime": "Naruto",
        "character": "Jirobou",
        "quote": "I don't know which is more pathetic; the fool, or those who follow him."
    },
    {
        "anime": "Naruto",
        "character": "Itachi Uchiha",
        "quote": "Teachings that do not speak of pain have no meaning, for humankind cannot gain anything in return."
    },
    {
        "anime": "Naruto",
        "character": "Hatake Kakashi",
        "quote": "If comrades that you trust gather around you, hope can take physical form and become visible. That`s what I believe..."
    },
    {
        "anime": "Naruto",
        "character": "Hatake Kakashi",
        "quote": "In society, those who don't have many abilities, tend to complain more."
    },
    {
        "anime": "Naruto",
        "character": "Naruto Uzumaki",
        "quote": "I will become a bigger badass than my father. And a stronger shinobi than my mother!"
    },
    {
        "anime": "Naruto",
        "character": "Sai",
        "quote": "A smile is the best way to get oneself out of a tight spot, even if it is a fake one. Surprisingly enough, everyone takes it at face value."
    },
    {
        "anime": "Naruto",
        "character": "Naruto Uzumaki",
        "quote": "I'm the only one who can bear the full brunt of your hate! It's my job, no one else's! I'll bear the burden of your hatred... and we'll die together!"
    },
    {
        "anime": "Naruto",
        "character": "Kimimaro",
        "quote": "Against the power of will I posses... The capability of my body is nothing."
    },
    {
        "anime": "Naruto",
        "character": "Choji Akamichi",
        "quote": "You can steal the very last bite of my very best food. You can mock me all you want. But if you insult my best friend, I will obliterate you."
    },
    {
        "anime": "Naruto",
        "character": "Nara Shikamaru",
        "quote": "*To Tayuya* How many times do I have to tell you? The first move is always a feint. It's the most basic thing, to land a hit with the second move."
    },
    {
        "anime": "Naruto",
        "character": "Madara Uchiha",
        "quote": "Wake up to reality! Nothing ever goes as planned in this world. The longer you live, the more you realize that in this reality only pain, suffering and futility exist."
    },
    {
        "anime": "Naruto",
        "character": "Tobirama Senju",
        "quote": "Grown-ups are idiots. If they really want to bring an end to this endless fighting, they need to sit down with one another and reach a truce."
    },
    {
        "anime": "Naruto",
        "character": "Hatake Kakashi",
        "quote": "I'm Hatake Kakashi. Things I like and things I hate? I don't feel like telling you that. My dreams for the future? Never really thought about that. As for my hobbies... I have lots of hobbies.\n\n\n"
    },
    {
        "anime": "Naruto",
        "character": "Orochimaru",
        "quote": "Real power is forged from the desire smoldering in the heart. It fans into a flame and begins to burn with an intensity scarcely imagined to be possible.\n"
    },
    {
        "anime": "Naruto",
        "character": "Itachi Uchiha",
        "quote": "You're such a child. You talk of nothing but pipe dreams... there are times when people must make painful choices."
    },
    {
        "anime": "Naruto",
        "character": "Temari",
        "quote": "*about Shikamaru* Amazing. This slacker-clown outsmarted me!"
    },
    {
        "anime": "Naruto",
        "character": "Temari",
        "quote": "Sharpen your kama at sunset."
    },
    {
        "anime": "Naruto",
        "character": "Temari",
        "quote": "*to Lee* Get yourself and that loser out of my way."
    },
    {
        "anime": "Naruto",
        "character": "Temari",
        "quote": "*to Shikamaru* You are awfully fragile. What kind of man are you?"
    },
    {
        "anime": "Naruto",
        "character": "Temari",
        "quote": "Wasn't much of a match...kinda boring."
    },
    {
        "anime": "Naruto",
        "character": "Gaara",
        "quote": "There are no enemies here because we've all suffered at Akatsuki's hand! So there is no Suna, no Iwa, no Konoha, no Kiri, and no Kumo! There are only \"shinobi\"!"
    },
    {
        "anime": "Naruto",
        "character": "Gaara",
        "quote": "He was the one who taught me to deepen my bond with my people. Thanks to him, I was able to regain my true self. That village has him, the one who cherishes a friend's bond more than anyone I know. Naruto Uzumaki... Knowing him and the friends he holds so dear, they will overcome this disaster and grow even stronger from it."
    },
    {
        "anime": "Naruto",
        "character": "Gaara",
        "quote": "This is where it all starts for me. Starting with this small bond. I too want to become someone who is needed, instead of a weapon that is feared. And as the Kazekage of Sunagakure."
    },
    {
        "anime": "Naruto",
        "character": "Gaara",
        "quote": "I know him well. He takes too many risks when it comes to his friends...that's why."
    },
    {
        "anime": "Naruto",
        "character": "Gaara",
        "quote": "*to Naruto* I think of you as a friend. I used to think \"friend\" was just another word... Nothing more, nothing less. But when I met you, I realized what was important was the word's meaning."
    },
    {
        "anime": "Naruto",
        "character": "Gaara",
        "quote": "*to Naruto* If you're truly prepared to take up the mantle of a Kage, then as Sasuke's friend, you know what you have to do."
    },
    {
        "anime": "Naruto",
        "character": "Gaara",
        "quote": "Peace under an illusion is not a true peace. It's only meaningful if the real world manages to accomplish it."
    },
    {
        "anime": "Naruto",
        "character": "Gaara",
        "quote": "When did you forsake yourselves?"
    },
    {
        "anime": "Naruto",
        "character": "Gaara",
        "quote": "Up until now, my bonds with others have only been ones of hatred and murder. But, seeing him fight so hard made me wonder what a bond really is. I think I understand a little now. Suffering, sadness...and joy. To be able to share it with another person. Naruto Uzumaki...when I fought him, I feel that is what he taught me."
    },
    {
        "anime": "Naruto",
        "character": "Gaara",
        "quote": "Perhaps the companionship of an evil person is preferable to loneliness."
    },
    {
        "anime": "Naruto",
        "character": "Gaara",
        "quote": "You're the same then. When you feel the honor of your idol under scrutiny... you become enraged, as if it were your own honor being questioned. The more precious your idol is to you... the harder you fight for him."
    },
    {
        "anime": "Naruto",
        "character": "Gaara",
        "quote": "I shall kill you. I will not cease to exist."
    },
    {
        "anime": "Naruto",
        "character": "Gaara",
        "quote": "*to Sasuke* You have the same eyes as I do...the eyes, filled with hatred and death, that long for strength... Just like mine. Your eyes tell me how badly you wish to kill the one who put you through the hell called loneliness."
    },
    {
        "anime": "Naruto",
        "character": "Gaara",
        "quote": "I am a relic they want to get rid of, so why do I exist and live? In order to exist you need a purpose, to exist for no reason is the same as being dead... I would love only myself and fight for only myself. If all other people exist to magnify that love, then there is no more a splendid universe than this one..."
    },
    {
        "anime": "Naruto",
        "character": "Gaara",
        "quote": "The corpse's bitter crimson tears flow and mingle with the endless sand, filling the chaos within me - and making me stronger."
    },
    {
        "anime": "Naruto",
        "character": "Gaara",
        "quote": "I finally understand... I'm alone. I won't believe in anyone, or love anyone. I'm alone."
    },
    {
        "anime": "Naruto",
        "character": "Gaara",
        "quote": "What does pain feel like?"
    },
    {
        "anime": "Naruto",
        "character": "Anko Mitarashi",
        "quote": "I wasn't cast aside. It was my choice, and mine alone."
    },
    {
        "anime": "Naruto",
        "character": "Anko Mitarashi",
        "quote": "*to Orochimaru* But why? How could you do this!? I don't get it, I've looked up to you more than anyone in the world!"
    },
    {
        "anime": "Naruto",
        "character": "Anko Mitarashi",
        "quote": "*about Sasuke* I don't care what the heck he is! If he stays, he's a danger to everyone! Don't you see!? As he gets stronger, so does the Curse Mark! That thing is feeding off his chakra! It's a Forbidden Jutsu that devours the one who bears it! It's incredible the kid's still standing. By now, he...should be dead."
    },
    {
        "anime": "Naruto",
        "character": "Anko Mitarashi",
        "quote": "*to Orochimaru* This is no time to reminisce, you're an S-class criminal, top of the most wanted list. You've got to be taken down, and it's only fitting that I'm the one to do it. 'Cause after all, you're the one that taught me everything, right, Sensei?"
    },
    {
        "anime": "Naruto",
        "character": "Anko Mitarashi",
        "quote": "*to Naruto* Tough guys like you usually leave their blood all over this forest."
    },
    {
        "anime": "Naruto",
        "character": "Might Guy",
        "quote": "He was a worthy opponent! A man who lived and died like a real shinobi! Kisame Hoshigaki! I'll remember that name for the rest of my life!"
    },
    {
        "anime": "Naruto",
        "character": "Might Guy",
        "quote": "*to Kisame* A failure will win even at the cost of their own life!"
    },
    {
        "anime": "Naruto",
        "character": "Might Guy",
        "quote": "That's it, Lee! Let the power of youth explode!!"
    },
    {
        "anime": "Naruto",
        "character": "Might Guy",
        "quote": "When a man struts around like a peacock, acting like Mr. Big Stuff, he should keep his promises. Even if it kills him."
    },
    {
        "anime": "Naruto",
        "character": "Might Guy",
        "quote": "Gahh! Kakashi! You make me so mad! Why do you have to act so cool?!"
    },
    {
        "anime": "Naruto",
        "character": "Might Guy",
        "quote": "You have the gift of perseverance, and that's what makes you a genius too!"
    },
    {
        "anime": "Naruto",
        "character": "Might Guy",
        "quote": "Don't let anything stir you up the path you have drawn for yourself! Forge ahead in the end! Stick to it Lee! Make me proud! Be everything you can be!"
    },
    {
        "anime": "Naruto",
        "character": "Might Guy",
        "quote": "You worked hard Lee, there's no doubt in my mind the surgery will be a success. You have the power to shape your own destiny. And on the one-in-one thousand, no, one in a million chance something to happen to go wrong, I will die right along with you. Since the day I met you, my nindō has been to train you to become the most splendid ninja possible. That's a promise!"
    },
    {
        "anime": "Naruto",
        "character": "Might Guy",
        "quote": "*to Neji* I was a failure when I was your age, but now I can even beat Kakashi, the elite genius. It's only a matter of time until Lee finally surpasses you!"
    },
    {
        "anime": "Naruto",
        "character": "Might Guy",
        "quote": "People call me the Leaf's Noble Gentleman!"
    },
    {
        "anime": "Naruto",
        "character": "Might Guy",
        "quote": "That's it, Lee! Run...run towards the setting sun!... But don't mess up your hair!"
    },
    {
        "anime": "Naruto",
        "character": "Might Guy",
        "quote": "Look deep into my eyes and accept my sincere apology! Also notice my handsome manly features."
    },
    {
        "anime": "Naruto",
        "character": "Might Guy",
        "quote": "*to Kakashi* What is with your attitude?! We'll never be young like this again!"
    },
    {
        "anime": "Naruto",
        "character": "Shino Aburame",
        "quote": "I kind of hate him."
    },
    {
        "anime": "Naruto",
        "character": "Shino Aburame",
        "quote": "If you fight me, you won't be able to recover. Forfeit and withdraw."
    },
    {
        "anime": "Naruto",
        "character": "Shino Aburame",
        "quote": "Never underestimate your opponent, no matter how small they may seem."
    },
    {
        "anime": "Naruto",
        "character": "Shino Aburame",
        "quote": "Even if it's been a while, you should remember your comrades faces. Why? Because otherwise you will hurt their feelings when they call out to you."
    },
    {
        "anime": "Naruto",
        "character": "Shino Aburame",
        "quote": "I hate explaining the same thing twice."
    },
    {
        "anime": "Naruto",
        "character": "Shino Aburame",
        "quote": "This is what a real trump card is."
    },
    {
        "anime": "Naruto",
        "character": "Kiba Inuzuka",
        "quote": "If I kick enough asses I might even end up Hokage!"
    },
    {
        "anime": "Naruto",
        "character": "Kiba Inuzuka",
        "quote": "Let's die together."
    },
    {
        "anime": "Naruto",
        "character": "Kiba Inuzuka",
        "quote": "*to Naruto* You? Hokage? You can't even beat me! No-one's deluded enough to think that you have what it takes to become the next Hokage, not even you! Tell you what, though... I'll become Hokage in your place!"
    },
    {
        "anime": "Naruto",
        "character": "Kiba Inuzuka",
        "quote": "Don't think you can run away from my nose."
    },
    {
        "anime": "Naruto",
        "character": "Kiba Inuzuka",
        "quote": "Heh, I don't know what's going on, but I'm always up for getting wild."
    },
    {
        "anime": "Naruto",
        "character": "Kiba Inuzuka",
        "quote": "Yahoo! Akamaru, let's do this!"
    },
    {
        "anime": "Naruto",
        "character": "Chouji Akimichi",
        "quote": "I'm gonna eat until I can eat no more!"
    },
    {
        "anime": "Naruto",
        "character": "Chouji Akimichi",
        "quote": "I can't forgive you for calling me fat! But even more than that... Not just for stealing the last chip... or calling me fat... most importantly I won't forgive anyone who insults my best friend!"
    },
    {
        "anime": "Naruto",
        "character": "Chouji Akimichi",
        "quote": "Fat!? I'm big boned!"
    },
    {
        "anime": "Naruto",
        "character": "Chouji Akimichi",
        "quote": "*to Shikamaru* I won't let even YOU eat the last barbecue chip!"
    },
    {
        "anime": "Naruto",
        "character": "Nara Shikamaru",
        "quote": "My master entrusted me with a lot, from big things to little things. It's the same for you an unlimited number of things, don't you think it's about time for us, to be the ones who entrust not the entrusted, it's a pain in the ass but I can't say that. Someday you'll be the one to treat others to ramen and you'll be called Master Naruto... We can't stay kids forever, like Asuma and Jiraiya, I wanna be as cool as them."
    },
    {
        "anime": "Naruto",
        "character": "Nara Shikamaru",
        "quote": "*about Temari* Subtle as a rhino... she might even be scarier than my mom."
    },
    {
        "anime": "Naruto",
        "character": "Nara Shikamaru",
        "quote": "*about women, to his father* If women made you a better person, I wouldn't want to know what you were like before."
    },
    {
        "anime": "Naruto",
        "character": "Nara Shikamaru",
        "quote": "*about girls* C'mon. You know what they're like. You can never figure them out. You never know where you could stand with them. The smallest things could put you in their bad side. Always playing little mind games with you. Trying to make you do what they want. They're just a big pain basically."
    },
    {
        "anime": "Naruto",
        "character": "Nara Shikamaru",
        "quote": "When you have that kid, I'll have to protect it. So I've gotta grow up to be a cool adult too!"
    },
    {
        "anime": "Naruto",
        "character": "Nara Shikamaru",
        "quote": "We're not stupid enough to go out there planning to die."
    },
    {
        "anime": "Naruto",
        "character": "Nara Shikamaru",
        "quote": "*to Hidan* That pathetic Lord Jashin or whatever isn't your God anymore. I am. The only one bringing down vengeance is me."
    },
    {
        "anime": "Naruto",
        "character": "Nara Shikamaru",
        "quote": "*to Hidan* See, you and I have different beliefs. I believe in the Will of Fire."
    },
    {
        "anime": "Naruto",
        "character": "Nara Shikamaru",
        "quote": "Ughh. Great. What's the point in setting the alarm if I'm going to wake up before it goes off? What a total waste. Now I've gotta shut it off but I don't feel like moving. But if I don't shut it off it will just keep ringing and ringing. Sigh. It makes me tired just thinking about the whole thing. Some mornings are such a drag..."
    },
    {
        "anime": "Naruto",
        "character": "Nara Shikamaru",
        "quote": "You would think just this once, when it was life or death, I could pull through."
    },
    {
        "anime": "Naruto",
        "character": "Nara Shikamaru",
        "quote": "How many times do I have to tell you? The first move is always a feint."
    },
    {
        "anime": "Naruto",
        "character": "Nara Shikamaru",
        "quote": "I never really liked Sasuke, but all the same, he's a member of the Hidden Leaf village, he's a comrade and I'll put my life on the line to help him, that's the way of our village. I know I usually seem like a pretty lazy guy, but not today. Because now, I'm responsible for your lives too."
    },
    {
        "anime": "Naruto",
        "character": "Nara Shikamaru",
        "quote": "Sometimes I wish I was just a cloud, floating along."
    },
    {
        "anime": "Naruto",
        "character": "Nara Shikamaru",
        "quote": "*about Ino* What a drag... I say a single thing against Sasuke, and I have to get that evil look from her eyes."
    },
    {
        "anime": "Naruto",
        "character": "Ino Yamanaka",
        "quote": "Who're you calling \"pig\", you billboard brow?!"
    },
    {
        "anime": "Naruto",
        "character": "Ino Yamanaka",
        "quote": "*to Sakura* You bloomed into a beautiful flower."
    },
    {
        "anime": "Naruto",
        "character": "Ino Yamanaka",
        "quote": "*talking about Naruto* I could almost fall for him."
    },
    {
        "anime": "Naruto",
        "character": "Rock Lee",
        "quote": "Wise words, Guy sensei! So simple but filled with such profound meaning!"
    },
    {
        "anime": "Naruto",
        "character": "Rock Lee",
        "quote": "The lotus of the Leaf Village blooms twice."
    },
    {
        "anime": "Naruto",
        "character": "Rock Lee",
        "quote": "I want to show I can be a splendid ninja as well even if I don't have ninjutsu or genjutsu... I want to prove it to the whole world!"
    },
    {
        "anime": "Naruto",
        "character": "Rock Lee",
        "quote": "Sakura, please go out with me! I'll protect you with my life!"
    },
    {
        "anime": "Naruto",
        "character": "Rock Lee",
        "quote": "A rock thrown at a pole will not hit, but if one does not aim at the pole, it will hit! That is the law I used!"
    },
    {
        "anime": "Naruto",
        "character": "Tenten",
        "quote": "Amazing... The brilliance of the blade... the design. They're all beautiful! I want to take them all home!"
    },
    {
        "anime": "Naruto",
        "character": "Tenten",
        "quote": "Three members of Team Guy specializes in Close-Contact battles so I often render aid from the distance. I don't mind providing back up, but I was hoping to find new ninja tools that would enable me to fight on the front lines."
    },
    {
        "anime": "Naruto",
        "character": "Tenten",
        "quote": "You're gonna fight Sasuke alone? And you think all of us are just gonna stand here and let you?!"
    },
    {
        "anime": "Naruto",
        "character": "Tenten",
        "quote": "Let's just say I don't like being kept in the dark!"
    },
    {
        "anime": "Naruto",
        "character": "Tenten",
        "quote": "I'm not running away and I'm not giving up. I will save this child."
    },
    {
        "anime": "Naruto",
        "character": "Tenten",
        "quote": "I won't let that happen. You're not getting off that easy. No way! The people you and Raiga killed, they all wanted to live but you didn't leave them that choice! You decided for them! Well you don't get to decide this time, ok?! You're gonna live and you're going to take some responsibility for all those people's lives you cut short!"
    },
    {
        "anime": "Naruto",
        "character": "Tenten",
        "quote": "I can't stand weak and indecisive people!"
    },
    {
        "anime": "Naruto",
        "character": "Tenten",
        "quote": "I want to be a great and powerful ninja! To walk in the footsteps of the legendary kunoichi, Tsunade!"
    },
    {
        "anime": "Naruto",
        "character": "Tenten",
        "quote": "It's not because they're girls you know, Neji. It's just that those two are using kid gloves. It doesn't matter if you're a man or woman in battle."
    },
    {
        "anime": "Naruto",
        "character": "Hiruzen Sarutobi",
        "quote": "*last words* When the tree leaves dance, one shall find flames. The fire's shadow will illuminate the village, and once again, tree leaves shall bud anew."
    },
    {
        "anime": "Naruto",
        "character": "Hiruzen Sarutobi",
        "quote": "It is a place where every year shinobi are born, raised, grow old, fight, and die to protect their home. These people are precious to me. We share a home, we share a life, and though we may not share ties of blood, they are precious to me. They are my family. And if I do fall, you still will fail. I am only one of a long line. I carry this title in trust for those Hokage who came before and those who will come after. I am the Third Hokage!"
    },
    {
        "anime": "Naruto",
        "character": "Hiruzen Sarutobi",
        "quote": "I wonder...do you have it, young as you are... the Will of Fire?"
    },
    {
        "anime": "Naruto",
        "character": "Hiruzen Sarutobi",
        "quote": "He has combined Shadow Clone with his own invention, the Sexy Jutsu. What a foolish ninja technique...and he could probably get me with it, too."
    },
    {
        "anime": "Naruto",
        "character": "Tsunade",
        "quote": "I am the Fifth Hokage... You've trampled on our ancestors treasure...their dream...and you will pay the price! As the Hokage, I will put a stop to you here and now!"
    },
    {
        "anime": "Naruto",
        "character": "Tsunade",
        "quote": "*talking to the advisers* People like Jiraiya...and Sarutobi, and Elder Chiyo of the Sand possessed something you two sorely lack. Do you know what that is!? ...Faith! My grandfather, the First Hokage, believed in you and entrusted you with the village. Now it's your turn to believe in these children and entrust it to them!"
    },
    {
        "anime": "Naruto",
        "character": "Tsunade",
        "quote": "Grow up... Death comes with being a shinobi. There are times when death is hard to accept, but if you don't get over it, there's no future..."
    },
    {
        "anime": "Naruto",
        "character": "Tsunade",
        "quote": "*to Orochimaru about Naruto* \"I will die before I let you touch him!"
    },
    {
        "anime": "Naruto",
        "character": "Tsunade",
        "quote": "Why am I putting my life on the line? Because now... I am the Fifth Hokage of the Village Hidden in the Leaves!"
    },
    {
        "anime": "Naruto",
        "character": "Tsunade",
        "quote": "Jiraiya, are you the one who taught him the Rasengan? Are you acting like a teacher by teaching him something he can't master? Don't give him any ideas! That's why this kid likes to daydream that he's going to become Hokage someday."
    },
    {
        "anime": "Naruto",
        "character": "Tsunade",
        "quote": "*about to fight Naruto* One of the Legendary Sannin taking on a snot-nosed Genin... I oughta be ashamed of myself."
    },
    {
        "anime": "Naruto",
        "character": "Kisame Hoshigaki",
        "quote": "*last words* Itachi-san... It seems that in the end... I'm not so terrible after all."
    },
    {
        "anime": "Naruto",
        "character": "Kisame Hoshigaki",
        "quote": "I get stronger in direct proportion to how strong my opponent is. I do not tire, and cannot be defeated."
    },
    {
        "anime": "Naruto",
        "character": "Kisame Hoshigaki",
        "quote": "*to Asuma* My massive blade, Samehada, doesn't slice... It shreds to ribbons!"
    },
    {
        "anime": "Naruto",
        "character": "Kisame Hoshigaki",
        "quote": "Sharks start out as eggs, but incubate and hatch in the womb. Sometimes the number of pups is less than the number of eggs that were fertilized. Do you know why? Cannibalism. The pups start eating each other within the mother's womb the moment they hatch. They start killing their siblings the moment they enter the world, viewing everything they see as nothing more than prey. As of today you and I are fellow members of Akatsuki. So be careful... of me."
    },
    {
        "anime": "Naruto",
        "character": "Kisame Hoshigaki",
        "quote": "I knew that from the first time I had to kill my comrades... Kill a Kiri ninja as a Kiri ninja. What does that make me? Am I a friend or foe? What is my purpose and my position? Where do I go? Where can I go? I'm well aware that my entire life has been a one giant lie."
    },
    {
        "anime": "Naruto",
        "character": "Zabuza Momochi",
        "quote": "*to Kakashi* I died as a human!"
    },
    {
        "anime": "Naruto",
        "character": "Zabuza Momochi",
        "quote": "*last words* You were always at my side, the least I can do is to be beside you at the end. I know it cannot be, but I wish I could go to where you have gone. How I wish I could join you there, Haku."
    },
    {
        "anime": "Naruto",
        "character": "Zabuza Momochi",
        "quote": "I can't think of a more fitting destination for a demon ninja, can you?! I'm told there are many demons down there - of all shapes and sizes! Oh yes, I should fit right in! You, on the other hand, Gatō... Well,I fear you're in for a long and very painful eternity!"
    },
    {
        "anime": "Naruto",
        "character": "Zabuza Momochi",
        "quote": "Even the unremarkable Demon of the Hidden Mist can die and become a real Demon in hell!"
    },
    {
        "anime": "Naruto",
        "character": "Zabuza Momochi",
        "quote": "Uh uh...I won't be joining Haku. Where he's gone I cannot follow. We wouldn't be welcome where Haku's gone to. Hell's where WE'RE going, Gatō!"
    },
    {
        "anime": "Naruto",
        "character": "Zabuza Momochi",
        "quote": "Well? Cat got your tongue? Are you so surprised to discover that I'm human? Even shinobi are human. No matter how hard we try, we always fail to escape that simple fact. Well at least, I have failed."
    },
    {
        "anime": "Naruto",
        "character": "Zabuza Momochi",
        "quote": "*to Naruto* Your words cut deep, deeper than any blade."
    },
    {
        "anime": "Naruto",
        "character": "Zabuza Momochi",
        "quote": "When you've hovered between life and death so many times that it doesn't faze you, you may be called a ninja. When you've become so deadly that your profile has been entered into my bingo book, then you may have earned the title ninja."
    },
    {
        "anime": "Naruto",
        "character": "Zabuza Momochi",
        "quote": "You're right. Those little people and their little dreams, why should I care about them?! I have my own dream!"
    },
    {
        "anime": "Naruto",
        "character": "Zabuza Momochi",
        "quote": "When I was your age, my hands were already soaked in blood..."
    },
    {
        "anime": "Naruto",
        "character": "Hinata Hyuuga",
        "quote": "I used to always cry and give up... I made many wrong turns... But you... You helped me find the right path... I always chased after you... I wanted to catch up to you... I wanted to walk beside you all the time... I just wanted to be with you... You changed me! Your smile is what saved me! That is why I'm not afraid to die protecting you! Because... I love you..."
    },
    {
        "anime": "Naruto",
        "character": "Hinata Hyuuga",
        "quote": "I won't let you lay another finger on Naruto!"
    },
    {
        "anime": "Naruto",
        "character": "Hinata Hyuuga",
        "quote": "*to Naruto* You make mistakes... but... because of those mistakes... you get the strength to stand up to them. That's why I think you are truly strong."
    },
    {
        "anime": "Naruto",
        "character": "Hinata Hyuuga",
        "quote": "*to Naruto* When I watch you, I feel strong, like I can do anything - that even I am worth something."
    },
    {
        "anime": "Naruto",
        "character": "Hinata Hyuuga",
        "quote": "You're wrong, Neji... Because I can see that you are suffering more than me... You are the one who is confused and suffering inside the fate of the head and branch families."
    },
    {
        "anime": "Naruto",
        "character": "Hinata Hyuuga",
        "quote": "Was I able to change myself...even a little, N-Naruto-kun?"
    },
    {
        "anime": "Naruto",
        "character": "Hinata Hyuuga",
        "quote": "I will never go back on my word, because that too is my ninja way!"
    },
    {
        "anime": "Naruto",
        "character": "Haku",
        "quote": "By the way, I'm a boy."
    },
    {
        "anime": "Naruto",
        "character": "Naruto Uzumaki",
        "quote": "My name is Uzumaki Naruto. I like ramen. I hate the three minutes you have to wait while the water boils. And my dream is to one day become a Hokage. Then everyone will have to respect me at last."
    },
    {
        "anime": "Naruto",
        "character": "Kankuro",
        "quote": "Sasori...your strength came because of your soul, not in spite of it. You tried to erase it, to become a puppet yourself, but couldn't change completely. Now you've got your immortal body, but you've fallen, sunk to the level of the puppets you used to control. You were supposed to be a top class ninja puppeteer, not a worthless nobody who lets someone else pull the strings."
    },
    {
        "anime": "Naruto",
        "character": "Kankuro",
        "quote": "How well or poorly we execute our ambush will have a huge impact on this war and how many casualties we suffer. If you wanna protect your friends and family, the only thing you should be thinking about is how to make this operation a success!"
    },
    {
        "anime": "Naruto",
        "character": "Kankuro",
        "quote": "*to Naruto* Aww, don't sweat it. Women always go weak in the knees for that cool, elite type of guy. So what can you do, am I right?"
    },
    {
        "anime": "Naruto",
        "character": "Kankuro",
        "quote": "Naruto... please save my little brother."
    },
    {
        "anime": "Naruto",
        "character": "Kankuro",
        "quote": "I'll show you the real power of the battle puppet Crow."
    },
    {
        "anime": "Naruto",
        "character": "Kankuro",
        "quote": "I can't back down when they show me no respect."
    },
    {
        "anime": "Naruto",
        "character": "Kankuro",
        "quote": "*thinking about Naruto* This brat...I'm going to kill him."
    },
    {
        "anime": "Naruto",
        "character": "Itachi Uchiha",
        "quote": "Growth occurs when one goes beyond one's limits. Realizing that is also part of training."
    },
    {
        "anime": "Naruto",
        "character": "Itachi Uchiha",
        "quote": "*last words* Forgive me Sasuke... It ends with this."
    },
    {
        "anime": "Naruto",
        "character": "Itachi Uchiha",
        "quote": "*to Kisame* Those who turn their hands against their comrades are sure to die a terrible death. Be prepared."
    },
    {
        "anime": "Naruto",
        "character": "Itachi Uchiha",
        "quote": "The people of this clan are all the same. You focus on the trivial, and lose sight of what's most important. Change is impossible, in this fog of ignorance. How can we evolve when regulation is all we know?"
    },
    {
        "anime": "Naruto",
        "character": "Itachi Uchiha",
        "quote": "I've had enough, there's no hope left for this pathetic clan."
    },
    {
        "anime": "Naruto",
        "character": "Itachi Uchiha",
        "quote": "Don't cry, Sasuke. Your big brother is here to protect you, no matter what happens."
    },
    {
        "anime": "Naruto",
        "character": "Itachi Uchiha",
        "quote": "You and I are flesh and blood. I'm always going to be there for you, even if it's only as an obstacle for you to overcome. Even if you do hate me. That's what big brothers are for."
    },
    {
        "anime": "Naruto",
        "character": "Obito Uchiha",
        "quote": "*last words* Just when me and Kakashi were becoming friends... I couldn't bring myself to confess to Rin... I wish I had more time with everyone..."
    },
    {
        "anime": "Naruto",
        "character": "Obito Uchiha",
        "quote": "*to Kakashi* I'm about to... die... but I'll become your eye."
    },
    {
        "anime": "Naruto",
        "character": "Obito Uchiha",
        "quote": "I believe the \"White Fang\" is a true hero!"
    },
    {
        "anime": "Naruto",
        "character": "Obito Uchiha",
        "quote": "*to Kakashi* I am Uchiha Obito and I will surpass you once I awaken my Sharingan!"
    },
    {
        "anime": "Naruto",
        "character": "Sasuke Uchiha",
        "quote": "I have already awakened."
    },
    {
        "anime": "Naruto",
        "character": "Naruto Uzumaki",
        "quote": "I don't understand what's going on, but I'll just pretend that I do. *nods head in agreement*"
    },
    {
        "anime": "Naruto",
        "character": "Kabuto Yakushi",
        "quote": "*to Naruto* Finding a new me, that is the lesson you taught me."
    },
    {
        "anime": "Naruto",
        "character": "Kabuto Yakushi",
        "quote": "I decided I wished to be like you as well, Naruto-kun, and for that reason...with Orochimaru-sama now intregrated into this body, I plan on finding a new \"me\", one stronger than Orochimaru-sama himself!"
    },
    {
        "anime": "Naruto",
        "character": "Kabuto Yakushi",
        "quote": "Hehehe...you can't beat me. You have no skills, unlike Sasuke."
    },
    {
        "anime": "Naruto",
        "character": "Kabuto Yakushi",
        "quote": "*to Naruto* You've just thrown it all away! Dreams don't come true when you're dead!"
    },
    {
        "anime": "Naruto",
        "character": "Kabuto Yakushi",
        "quote": "Little kids think life is so easy. That's why they go on and on about their dreams. That's why they never give up."
    },
    {
        "anime": "Naruto",
        "character": "Kabuto Yakushi",
        "quote": "Oh you look so beautiful... We're not here for a picnic you know."
    },
    {
        "anime": "Naruto",
        "character": "Sasuke Uchiha",
        "quote": "Don't worry, this will be over in five seconds."
    },
    {
        "anime": "Naruto",
        "character": "Naruto Uzumaki",
        "quote": "We're just some normal ninja, we don't want to see what's under your mask."
    },
    {
        "anime": "Naruto",
        "character": "Iruka Umino",
        "quote": "*to Naruto* Lord Jiraiya only had praise for you. He was always boasting about you, saying you were like his own grandchild. He had faith that you were the one who would inherit his will, and truly believed that you would one day be a great Hokage. Lord Jiraiya will always watch over you. Even this very minute, he's watching from somewhere. He wouldn't be happy seeing you sad like this. So...be your usual self, the one he praised so much. Don't stay depressed forever. For Lord Jiraiya himself, one of the Legendary Sannin...acknowledged you as his promising student!"
    },
    {
        "anime": "Naruto",
        "character": "Iruka Umino",
        "quote": "So I acted like an idiot. It was tough, has it been lonely for you Naruto, was it tough Naruto??"
    },
    {
        "anime": "Naruto",
        "character": "Itachi Uchiha",
        "quote": "We are humans, not fish. We don't know what kind of people we truly are until the moment before our deaths. As death comes to embrace you, you will realize what you are. That's what death is, don't you think?"
    },
    {
        "anime": "Naruto",
        "character": "Itachi Uchiha",
        "quote": "You are weak. Why are you so weak? Because you lack... hatred."
    },
    {
        "anime": "Naruto",
        "character": "Rock Lee",
        "quote": "If I can't do 400 push-ups, I'll hit the dummy 800 times! If I can't hit the dummy 800 times, I'll do 2000 jump ropes!"
    },
    {
        "anime": "Naruto",
        "character": "Rock Lee",
        "quote": "I am the Handsome Devil of the Hidden Leaf Village! My name is Rock Lee!"
    },
    {
        "anime": "Naruto",
        "character": "Rock Lee",
        "quote": "Guy-sensei is the coolest! He practically GLOWS with cool!"
    },
    {
        "anime": "Naruto",
        "character": "Jiraiya",
        "quote": "Stop calling me Ero-sennin!!"
    },
    {
        "anime": "Naruto",
        "character": "Jiraiya",
        "quote": "Baka, baka, baka!! They found out I was peeking! Now my research is ruined!"
    },
    {
        "anime": "Naruto",
        "character": "Naruto Uzumaki",
        "quote": "The only thing that can keep a fire from dying and give it more power, is wind."
    },
    {
        "anime": "Naruto",
        "character": "Naruto Uzumaki",
        "quote": "If I become as strong as you, will I really become like you? To die as a tool...that's...that's just too sad."
    },
    {
        "anime": "Naruto",
        "character": "Jiraiya",
        "quote": "*last words* The Tale of Naruto Uzumaki... yes... that has a nice ring to it."
    },
    {
        "anime": "Naruto",
        "character": "Jiraiya",
        "quote": "There, that ending...was a little better. The frog at the bottom of the well drifts off into the great ocean. Heh heh ...yep. Pretty damn honorable... pretty damn honorable..."
    },
    {
        "anime": "Naruto",
        "character": "Jiraiya",
        "quote": "*to Naruto* I think we all have to acknowledge you. Gamatatsu, Gamakichi, Sakura, Tsunade...and I... We all admit you've worked really hard. But I wonder what's pushing you forward."
    },
    {
        "anime": "Naruto",
        "character": "Jiraiya",
        "quote": "Never go back on your word...and never give up. That's your ninja way...and as your mentor ... I have no business whining! Because the student's ninja way should be the master's too! Isn't that so, Naruto?!"
    },
    {
        "anime": "Naruto",
        "character": "Jiraiya",
        "quote": "The true measure of a shinobi is not how he lives, but how he dies."
    },
    {
        "anime": "Naruto",
        "character": "Jiraiya",
        "quote": "*to Orochimaru about Sasuke* Because it's no fun to train a genius!"
    },
    {
        "anime": "Naruto",
        "character": "Jiraiya",
        "quote": "*to Orochimaru* You're wrong, that's not what makes a shinobi. You never did get it, a real ninja is one who endures no matter what gets thrown at him... Let me explain something to you, there is only one thing that matters if you are a shinobi, and it isn't the number of jutsu you possess. All you do need, is the guts to never give up."
    },
    {
        "anime": "Naruto",
        "character": "Jiraiya",
        "quote": "*to Naruto* Even I can tell that hatred is spreading. I wanted to do something about it...but I don't know what. I believe... that someday the day will come when people truly understand one another!! If I can't find the answer, it will be up to you to do it!!"
    },
    {
        "anime": "Naruto",
        "character": "Jiraiya",
        "quote": "When people get hurt, they learn to hate... When people hurt others, they become hated and racked with guilt. But knowing that pain allows people to be kind. Pain allows people to grow... and how you grow is up to you."
    },
    {
        "anime": "Naruto",
        "character": "Jiraiya",
        "quote": "Wherever someone thinks of you, that's where home is."
    },
    {
        "anime": "Naruto",
        "character": "Jiraiya",
        "quote": "I'm not a pervert... I'm a super pervert!"
    },
    {
        "anime": "Naruto",
        "character": "Jiraiya",
        "quote": "Die! Just Die! You have no talent at all!!"
    },
    {
        "anime": "Naruto",
        "character": "Jiraiya",
        "quote": "Shut up you flat-chested bitch Tsunade!"
    },
    {
        "anime": "Naruto",
        "character": "Neji Hyuuga",
        "quote": "You are the strongest enemy I have ever fought."
    },
    {
        "anime": "Naruto",
        "character": "Neji Hyuuga",
        "quote": "No one can determine another's destiny."
    },
    {
        "anime": "Naruto",
        "character": "Neji Hyuuga",
        "quote": "The heavens will not allow a pawn who can only seek victory at the cost of himself to advance..."
    },
    {
        "anime": "Naruto",
        "character": "Neji Hyuuga",
        "quote": "*about Gai* He's so childish. He acts like a seven-year-old!"
    },
    {
        "anime": "Naruto",
        "character": "Neji Hyuuga",
        "quote": "*about Lee and Gai* As usual, I can't keep up with their craziness."
    },
    {
        "anime": "Naruto",
        "character": "Neji Hyuuga",
        "quote": "Because Naruto... you saved me from the darkness."
    },
    {
        "anime": "Naruto",
        "character": "Neji Hyuuga",
        "quote": "All this time I've been called a genius, so I cannot lose."
    },
    {
        "anime": "Naruto",
        "character": "Neji Hyuuga",
        "quote": "Sasuke's out there right now, heading toward Orochimaru. We can't allow such evil to take someone from our village... that is not our way."
    },
    {
        "anime": "Naruto",
        "character": "Neji Hyuuga",
        "quote": "Naruto... Sometimes, your eyes are even better than mine."
    },
    {
        "anime": "Naruto",
        "character": "Neji Hyuuga",
        "quote": "Father, is a person's destiny a thing like a cloud flowing with an inescapable flow? Or can a person choose the flow he wishes... I still don't know the answer to this. Either way the destination may be the same in the end. However by choosing to live like the latter, a person can live and strive towards a goal. And in this match I have finally understood those who have that are truly strong. Father, I have but one goal, I want to become stronger... Enough not to lose to anyone... That's how I feel. Father, the birds are flying freely today... They look so happy."
    },
    {
        "anime": "Naruto",
        "character": "Neji Hyuuga",
        "quote": "There's no method but death to escape this horrible curse."
    },
    {
        "anime": "Naruto",
        "character": "Neji Hyuuga",
        "quote": "The curse represents a mark of the bird in a cage... It is... the symbol of being tied down to an inescapable destiny."
    },
    {
        "anime": "Naruto",
        "character": "Neji Hyuuga",
        "quote": "*to Naruto* These eyes of mine show me many things. One thing they've shown me...people's limitations are set, fixed, and unchangeable. Only a fool wastes his time trying to become something he can never be!"
    },
    {
        "anime": "Naruto",
        "character": "Neji Hyuuga",
        "quote": "Do you understand now? You have no way of beating me!"
    },
    {
        "anime": "Naruto",
        "character": "Neji Hyuuga",
        "quote": "Once a failure, always a failure. You can't change that."
    },
    {
        "anime": "Naruto",
        "character": "Neji Hyuuga",
        "quote": "Right now, Sasuke is in the darkness. The only one who can save him is you, Naruto."
    },
    {
        "anime": "Naruto",
        "character": "Naruto Uzumaki",
        "quote": "Try it trash! I'll return the pain a thousand times over!"
    },
    {
        "anime": "Naruto",
        "character": "Jiraiya",
        "quote": "I am, Jiraiya, the epitome of manliness! I shall fall for no woman's wiles! When you're me, you only need to flash that sexiness to have women fall at your feet."
    },
    {
        "anime": "Naruto",
        "character": "Ino Yamanaka",
        "quote": "WHAT?! Why wasn't he affected by my sexiness?!"
    },
    {
        "anime": "Naruto",
        "character": "Ino Yamanaka",
        "quote": "SHIKAMARU! Beat her up with a 16 HIT COMBO!"
    },
    {
        "anime": "Naruto",
        "character": "Ino Yamanaka",
        "quote": "There's no meaning to a flower unless it blooms."
    },
    {
        "anime": "Naruto",
        "character": "Gaara",
        "quote": "A soul needs a purpose to live...and so I concluded that my purpose was to kill everyone besides myself. I felt alive..."
    },
    {
        "anime": "Naruto",
        "character": "Gaara",
        "quote": "I fight for my sake only and live to love no one but myself."
    },
    {
        "anime": "Naruto",
        "character": "Gaara",
        "quote": "*young Gaara attempts to slash his wrist* It's no use, the sand gets in the way."
    },
    {
        "anime": "Naruto",
        "character": "Madara Uchiha",
        "quote": "The concept of hope is nothing more than giving up. A word that holds no true meaning."
    },
    {
        "anime": "Naruto",
        "character": "Madara Uchiha",
        "quote": "The Uchiha is a clan destined for revenge..."
    },
    {
        "anime": "Naruto",
        "character": "Madara Uchiha",
        "quote": "*to Minato, about his reason for attacking Konoha* Oh, you know...it's fun, it's part of my plan...to start a war...to bring peace..."
    },
    {
        "anime": "Naruto",
        "character": "Madara Uchiha",
        "quote": "It will be a new world... A world of truth, not lies."
    },
    {
        "anime": "Naruto",
        "character": "Madara Uchiha",
        "quote": "When a man learns to love, he must bear the risk of hatred."
    },
    {
        "anime": "Naruto",
        "character": "Hatake Kakashi",
        "quote": "*to Sasuke* No matter how far Orochimaru fell, he still loved him... Now I know how the Third Hokage felt."
    },
    {
        "anime": "Naruto",
        "character": "Hatake Kakashi",
        "quote": "*to Sakumo* Regardless of what happened, you did the best you could. I understand that now...you broke the rules for all our sakes - I'm proud of you now..."
    },
    {
        "anime": "Naruto",
        "character": "Hatake Kakashi",
        "quote": "*to Pain* The people from this village are different from your average village. Even if it means dying, there's not a single one of us, who would sell out a comrade."
    },
    {
        "anime": "Naruto",
        "character": "Hatake Kakashi",
        "quote": "*to Naruto* You've become as strong...if not stronger than me."
    },
    {
        "anime": "Naruto",
        "character": "Hatake Kakashi",
        "quote": "Like the fate of the two who founded the village of Konoha... Naruto and Sasuke...your fates are like theirs."
    },
    {
        "anime": "Naruto",
        "character": "Hatake Kakashi",
        "quote": "This place makes me think about the mistakes I've made in the past... and I've made a lot."
    },
    {
        "anime": "Naruto",
        "character": "Hatake Kakashi",
        "quote": "*to Orochimaru* I don't care if you are one of the legendary Sannin, the great shinobi of legend, I swear take one more step towards Sasuke and one of us will die here!"
    },
    {
        "anime": "Naruto",
        "character": "Hatake Kakashi",
        "quote": "I'm Kakashi Hatake. Things I like and things I hate...I don't feel like telling you that. My dreams for the future...never really thought about it. As for my hobbies...I have lots of hobbies."
    },
    {
        "anime": "Naruto",
        "character": "Rock Lee",
        "quote": "A genius, huh? What does that mean? \"Genius\"? So I was not born with a whole lot of natural talent, not gifted like Neji ...but I work hard and I never give up! That is my gift, that is my ninja way!"
    },
    {
        "anime": "Naruto",
        "character": "Orochimaru",
        "quote": "*to Sasuke* I refuse...to let this happen! I am Orochimaru! I am immortal! I will not die here! Destined to discover the true meaning behind everything! Destined to take control of everything in this world!!"
    },
    {
        "anime": "Naruto",
        "character": "Orochimaru",
        "quote": "When there is a true desire in the heart and that desire is strong... That is when he finds real strength that even he did not know he had!"
    },
    {
        "anime": "Naruto",
        "character": "Orochimaru",
        "quote": "Everything will be mine."
    },
    {
        "anime": "Naruto",
        "character": "Orochimaru",
        "quote": "*about Sasuke* When I watch this boy, I look back to the time I was called a genius, and think how ridiculous it was."
    },
    {
        "anime": "Naruto",
        "character": "Orochimaru",
        "quote": "*to Sasuke* How impressive. A thousand foes stand before you and you don't even bat an eyelid."
    },
    {
        "anime": "Naruto",
        "character": "Orochimaru",
        "quote": "*talking about Naruto* This child... intrigues me to no end!"
    },
    {
        "anime": "Naruto",
        "character": "Orochimaru",
        "quote": "Hate only gives birth to even more hate."
    },
    {
        "anime": "Naruto",
        "character": "Orochimaru",
        "quote": "I want to obtain all the jutsu and gain a true understanding of everything in this world. The first one to mix blue and yellow called the new color \"green\". I want to do something similar to that. If blue is the chakra, then yellow is the seal, and green is the jutsu... Just as there is no end to the variety of colors, there are so many thousands...tens of thousands of jutsu in the world as well. But in order to obtain every possible jutsu and truth, it would require an eternity. Only one who understands everything after spending such time on this can be fittingly called the Ultimate Being."
    },
    {
        "anime": "Naruto",
        "character": "Orochimaru",
        "quote": "*to Kabuto, talking about Tsunade) The best medicines always taste bitter."
    },
    {
        "anime": "Naruto",
        "character": "Sakura Haruno",
        "quote": "Naruto's here because he's made up his mind. My resolve is nothing compared to his now! I'm supposed to be a ninja, but all I've ever done is lean on him and cry... I was supposed to change that... I came here and I thought I was ready. But I can't do anything... I can't say anything. The only thing that remains for me...is to believe in them!"
    },
    {
        "anime": "Naruto",
        "character": "Sakura Haruno",
        "quote": "*about killing Sasuke* I... Sasuke... I... I thought I could do this..."
    },
    {
        "anime": "Naruto",
        "character": "Sakura Haruno",
        "quote": "I'm the one who made Naruto suffer the most... I've just been getting it wrong. Just been messing it up... I don't want to get it wrong anymore...don't want to screw it up anymore."
    },
    {
        "anime": "Naruto",
        "character": "Sakura Haruno",
        "quote": "*talking to Yamato* Same as always... I can only do the dumbest of things for Naruto..."
    },
    {
        "anime": "Naruto",
        "character": "Sakura Haruno",
        "quote": "A smile is the easiest way out of a difficult situation."
    },
    {
        "anime": "Naruto",
        "character": "Sakura Haruno",
        "quote": "*to Sasuke* I... I love you with all my heart!.. If you were to stay here with me, there would be no regrets...because every day we'd do something fun, we'd be happy I swear..! I would do anything for you! So...please, just stay with me!"
    },
    {
        "anime": "Naruto",
        "character": "Sakura Haruno",
        "quote": "I've always considered myself to be a true ninja...but those were just empty words, because Sasuke and Naruto were always in the lead! But now it's my turn to take the lead, and all of you can watch me from the background!"
    },
    {
        "anime": "Naruto",
        "character": "Sakura Haruno",
        "quote": "*to Ino* Didn't you know? Women have to be strong in order to survive!"
    },
    {
        "anime": "Naruto",
        "character": "Sakura Haruno",
        "quote": "All I've been doing is watching you two from behind... Now, get a good look at MY back!"
    },
    {
        "anime": "Naruto",
        "character": "Sakura Haruno",
        "quote": "*talking to Sasuke* On that day, you taught me that solitude is painful! I understand that so well right now. I have family, and I have friends but if you're gone... To me... It will be the same as being alone."
    },
    {
        "anime": "Naruto",
        "character": "Hatake Kakashi",
        "quote": "In the ninja world, those who break the rules are scum, that's true, but those who abandon their friends are worse than scum."
    },
    {
        "anime": "Naruto",
        "character": "Hatake Kakashi",
        "quote": "I won't allow my comrades to die. I'll protect you with my life. Trust me."
    },
    {
        "anime": "Naruto",
        "character": "Hatake Kakashi",
        "quote": "The next generation will always surpass the previous one. It's one of the never-ending cycles in life."
    },
    {
        "anime": "Naruto",
        "character": "Hatake Kakashi",
        "quote": "*making excuses for being late, as usual* Hello students, today I got lost on the road of life."
    },
    {
        "anime": "Naruto",
        "character": "Hatake Kakashi",
        "quote": "*making excuses for being late, as usual* A cute girl stopped me on the way, so I danced."
    },
    {
        "anime": "Naruto",
        "character": "Hatake Kakashi",
        "quote": "Naruto, it's nice that you removed the poison so spiritedly, but you'll bleed to death if you lose any more blood... Seriously..."
    },
    {
        "anime": "Naruto",
        "character": "Itachi Uchiha",
        "quote": "People live their lives bound by what they accept as correct and true. That's how they define \"reality\". But what does it mean to be \"correct\" or \"true\"? Merely vague concepts... Their \"reality\" may all be a mirage. Can we consider them to simply be living in their own world, shaped by their beliefs?"
    },
    {
        "anime": "Naruto",
        "character": "Itachi Uchiha",
        "quote": "If you want to kill me, despise me, hate me, and live in an unsightly way... Run, and cling to life, and then some day, when you have the same eyes as I do, come before me."
    },
    {
        "anime": "Naruto",
        "character": "Itachi Uchiha",
        "quote": "You aren't even worth killing, foolish little brother."
    },
    {
        "anime": "Naruto",
        "character": "Sasuke Uchiha",
        "quote": "If you think I'm just a foolish kid ruled by his emotions, that's fine. Following Itachi's path would be childish, the whispering of fools who don't know hatred. If anyone else tries to ridicule the way I live, I'll slaughter everyone they ever cared about. And then maybe they'll understand what it's like to taste... a little of my hatred."
    },
    {
        "anime": "Naruto",
        "character": "Sasuke Uchiha",
        "quote": "*Talking to Naruto* Just shut up for once! What the hell do you know about it?! It's not like you ever had a family in the first place! You were on your own right from the beginning, what makes you think you know anything about it?! Huh?! I'm suffering now because I had those ties, how on earth could you possibly understand, what it feels like to lose all that?!"
    },
    {
        "anime": "Naruto",
        "character": "Sasuke Uchiha",
        "quote": "*Introducing himself to Kakashi, Naruto and Sakura* My name is Sasuke Uchiha. I hate a lot of things, and I don't particularly like anything. What I have is not a dream, because I will make it a reality. I'm going to restore my clan, and kill a certain someone."
    },
    {
        "anime": "Naruto",
        "character": "Sasuke Uchiha",
        "quote": "I have long since closed my eyes... My only goal is in the darkness."
    },
    {
        "anime": "Naruto",
        "character": "Naruto Uzumaki",
        "quote": "Hey, you stupid fox! You're in my body and you owe me rent! So for payment, I'll take your chakra! You got that?!"
    },
    {
        "anime": "Naruto",
        "character": "Naruto Uzumaki",
        "quote": "The pain of being alone...is not an easy one to bear. Why is it...that I can understand your pain? But...I already have many people who are important to me now...and I can't let you hurt any of them. Even if I have to kill you!"
    },
    {
        "anime": "Naruto",
        "character": "Naruto Uzumaki",
        "quote": "I won't run away anymore... I won't go back on my word... That is my ninja way!"
    },
    {
        "anime": "Naruto",
        "character": "Sasuke Uchiha",
        "quote": "You're such a loser, Naruto."
    },
    {
        "anime": "Naruto",
        "character": "Sasuke Uchiha",
        "quote": "Are you alright, crybaby?"
    },
    {
        "anime": "Naruto",
        "character": "Sasuke Uchiha",
        "quote": "Naruto... I know you're special but, I AM MORE SPECIAL THAN YOU!"
    },
    {
        "anime": "Naruto",
        "character": "Deidara",
        "quote": "Shut up! I killed Sasuke Uchiha! And you're next, you art-hating sack of wrinkles!"
    },
    {
        "anime": "Naruto",
        "character": "Deidara",
        "quote": "*Before killing the Suna guards* Look at those fools. They have no appreciation for art. You have to feel art. And true art... is an EXPLOSION!"
    },
    {
        "anime": "Naruto",
        "character": "Deidara",
        "quote": "Art is a BANG!"
    },
    {
        "anime": "Naruto",
        "character": "Hidan",
        "quote": "Kakuzu... Could you get me my body, pleeease?"
    },
    {
        "anime": "Naruto",
        "character": "Sakura Haruno",
        "quote": "Inu pig!"
    },
    {
        "anime": "Naruto",
        "character": "Nara Shikamaru",
        "quote": "Man... What a drag..."
    },
    {
        "anime": "Naruto",
        "character": "Hatake Kakashi",
        "quote": "I'm telling you this because you don't get it. You think you get it, which is not the same as actually getting it. Get it?"
    },
    {
        "anime": "Naruto",
        "character": "Nara Shikamaru",
        "quote": "How troublesome..."
    },
    {
        "anime": "Naruto",
        "character": "Naruto Uzumaki",
        "quote": "A true hero always arrives late."
    },
    {
        "anime": "Naruto",
        "character": "Naruto Uzumaki",
        "quote": "If he rips my arms off, I'll kick him to death.\nIf he rips my legs off, I'll bite him to death!\nIf he rips my head off, I'll stare him to death!\nAnd if he gouges out my eyes, I'll curse him\nfrom beyond the grave..!"
    },
    {
        "anime": "Naruto",
        "character": "Naruto Uzumaki",
        "quote": "I am strong because I have people to protect."
    },
    {
        "anime": "Naruto",
        "character": "Itachi Uchiha",
        "quote": "Foolish brother, if you wish to kill me - hate me, detest me, and survive in an unsightly way. Run... run and cling to life."
    },
    {
        "anime": "Naruto",
        "character": "Obito Uchiha",
        "quote": "In the ninja world, those who don't follow the rules are trash. But, those who abandon their friends are even worse than trash."
    },
    {
        "anime": "Naruto",
        "character": "Naruto Uzumaki",
        "quote": "And my dream is to be the greatest Hokage! That way, people will stop disrespecting me and start treating me like I'm somebody. Someone important!"
    },
    {
        "anime": "Naruto",
        "character": "Hatake Kakashi",
        "quote": "Because you're the only shinobi in the world who can surpass the Fourth. Thats what I believe."
    },
    {
        "anime": "Naruto",
        "character": "Haku",
        "quote": "When people are protecting something truly precious to them. They truly can become...as strong as they need to be!"
    },
    {
        "anime": "Naruto",
        "character": "Gaara",
        "quote": "Not enough... blood."
    },
    {
        "anime": "Naruto",
        "character": "Naruto Uzumaki",
        "quote": "BELIEVE IT!!"
    },
    {
        "anime": "Naruto",
        "character": "Gaara",
        "quote": "I want to be needed, this is what I've learned from meeting and fighting Uzumaki Naruto."
    },
    {
        "anime": "Naruto",
        "character": "Rock Lee",
        "quote": "A dropout will beat a genius through hard work."
    },
    {
        "anime": "Naruto",
        "character": "Hatake Kakashi",
        "quote": "To know what is right and choose to ignore it is the act of a coward."
    },
    {
        "anime": "Naruto",
        "character": "Naruto Uzumaki",
        "quote": "If he rips my arms off, I'll kick him to death.\r\nIf he rips my legs off, I'll bite him to death!\r\nIf he rips my head off, I'll stare him to death!\r\nAnd if he gouges out my eyes, I'll curse him\r\nfrom beyond the grave..!"
    },
    {
        "anime": "Naruto",
        "character": "Hatake Kakashi",
        "quote": "Behind this mask is...Another mask! Pretty cool, huh? "
    },
    {
        "anime": "Naruto",
        "character": "Pain",
        "quote": "We are but men, drawn to act in the name of revenge that we deem to be justice. But... if there is justice in revenge then that same justice will breed only more revenge... and trigger a cycle of hatred.\n"
    },
    {
        "anime": "Naruto",
        "character": "Pain",
        "quote": "Love is the reason why there is pain. When we lose someone precious to us, hate is born. Vengeance is the product of that hate and so death follows. But in death there is only more death. This will give rise to more pains. In this cursed world we live in, it is a cycle of hatred that will not cease. You and I seek the same thing that Jiraiya-sensei wanted. Let me ask you this: How will you confront this hatred in order to create peace?\r\n\r\n"
    },
    {
        "anime": "Naruto",
        "character": "Yashamaru",
        "quote": "Physical wounds will definitely bleed and may look painful"
    },
    {
        "anime": "Naruto",
        "character": "Itachi Uchiha",
        "quote": "Kabuto: Isn't acknowledging what you can't do the same as giving up?"
    },
    {
        "anime": "Naruto",
        "character": "Madara Uchiha",
        "quote": "....Would you consider dying together \"\"Teamwork\"\" as well?"
    },
    {
        "anime": "Naruto",
        "character": "Jirobou",
        "quote": "I don't know which is more pathetic"
    },
    {
        "anime": "Naruto",
        "character": "Itachi Uchiha",
        "quote": "It's never been \"\"The one who becomes Hokage will be acknowledge by everyone\"\", it's \"\"The one who is acknowledge by everyone, becomes the Hokage\"\"."
    },
    {
        "anime": "Naruto",
        "character": "Orochimaru",
        "quote": "[To Sarutobi] What nonsense! In the grand scheme of time, you're nothing more than a trivial footnote in the brief history of a cluster of huts called the \"\"Leaf Village\"\"! In time, the Hokage Stone Faces will crumble and be worn down to nothing..."
    },
    {
        "anime": "Naruto",
        "character": "Naruto Uzumaki",
        "quote": "So shut up about \"\"destiny\"\" and...how people can't change! 'Cause... unlike me... you're not a \"\"failure\"\"."
    },
    {
        "anime": "Naruto",
        "character": "Iruka Umino",
        "quote": "It seems like the small leaves in the Village of Konoha have inherited that \"\"will of fire\"\" you spoke of, Third. The fire on the leaves will eventually burn greater and stronger... It will flash its light and protect this village."
    },
    {
        "anime": "Naruto",
        "character": "Gaara",
        "quote": "There are no enemies here because we've all suffered at Akatsuki's hand! So there is no Suna, no Iwa, no Konoha, no Kiri, and no Kumo! There are only \"\"shinobi\"\"!"
    },
    {
        "anime": "Naruto",
        "character": "Gaara",
        "quote": "*to Naruto* I think of you as a friend. I used to think \"\"friend\"\" was just another word... Nothing more, nothing less. But when I met you, I realized what was important was the word's meaning."
    },
    {
        "anime": "Naruto",
        "character": "Ino Yamanaka",
        "quote": "Who're you calling \"\"pig\"\", you billboard brow?!"
    },
    {
        "anime": "Naruto",
        "character": "Tsunade",
        "quote": "*to Orochimaru about Naruto* \"\"I will die before I let you touch him!"
    },
    {
        "anime": "Naruto",
        "character": "Obito Uchiha",
        "quote": "I believe the \"\"White Fang\"\" is a true hero!"
    },
    {
        "anime": "Naruto",
        "character": "Kabuto Yakushi",
        "quote": "I decided I wished to be like you as well, Naruto-kun, and for that reason...with Orochimaru-sama now intregrated into this body, I plan on finding a new \"\"me\"\", one stronger than Orochimaru-sama himself!"
    },
    {
        "anime": "Naruto",
        "character": "Rock Lee",
        "quote": "A genius, huh? What does that mean? \"\"Genius\"\"? So I was not born with a whole lot of natural talent, not gifted like Neji ...but I work hard and I never give up! That is my gift, that is my ninja way!"
    },
    {
        "anime": "Naruto",
        "character": "Orochimaru",
        "quote": "I want to obtain all the jutsu and gain a true understanding of everything in this world. The first one to mix blue and yellow called the new color \"\"green\"\". I want to do something similar to that. If blue is the chakra, then yellow is the seal, and green is the jutsu... Just as there is no end to the variety of colors, there are so many thousands...tens of thousands of jutsu in the world as well. But in order to obtain every possible jutsu and truth, it would require an eternity. Only one who understands everything after spending such time on this can be fittingly called the Ultimate Being."
    },
    {
        "anime": "Naruto",
        "character": "Itachi Uchiha",
        "quote": "People live their lives bound by what they accept as correct and true. That's how they define \"\"reality\"\". But what does it mean to be \"\"correct\"\" or \"\"true\"\"? Merely vague concepts... Their \"\"reality\"\" may all be a mirage. Can we consider them to simply be living in their own world, shaped by their beliefs?"
    },
    {
        "anime": "Naruto",
        "character": "Naruto Uzumaki",
        "quote": "If he rips my arms off, I'll kick him to death."
    },
    {
        "anime": "Sword Art Online",
        "character": "Konno Yuuki",
        "quote": "It's okay to live, even if there's no greater point to living."
    },
    {
        "anime": "Sword Art Online",
        "character": "Asada Shino",
        "quote": "If it's just a game, at least be brave enough to run towards the guns and die!"
    },
    {
        "anime": "Sword Art Online",
        "character": "Kazuto Kirigaya",
        "quote": "I thought that the closer the real and virtual world got, the better the future would be. But the more the boundary between them blurs, the more it starts to trick people."
    },
    {
        "anime": "Sword Art Online",
        "character": "Konno Yuuki",
        "quote": "There are things you can only share with someone by fighting. For instance, how serious you are."
    },
    {
        "anime": "Sword Art Online",
        "character": "Asuna Yūki",
        "quote": "It's better not to look for more meaning than there is in a name. You'll lose sight of a lot more than you notice."
    },
    {
        "anime": "Sword Art Online",
        "character": "Kazuto Kirigaya",
        "quote": "No one dies alone. When someone dies, the part of them that lives inside someone else also dies. You already live inside me."
    },
    {
        "anime": "Sword Art Online",
        "character": "Konno Yuuki",
        "quote": "I always say what exactly what I'm feeling, and if they don't like me, that's fine! It doesn't change the fact that I was close to their hearts."
    },
    {
        "anime": "Sword Art Online",
        "character": "Konno Yuuki",
        "quote": "God would never put us through all this suffering if he didn't think we could bear it."
    },
    {
        "anime": "Sword Art Online",
        "character": "Konno Yuuki",
        "quote": "Because of my last moments are such fulfillment.\nI can end my journey surrounded by so many people, in the arms of the person I love.\nI... I did my best to live, I lived here."
    },
    {
        "anime": "Sword Art Online",
        "character": "Kazuto Kirigaya",
        "quote": "I don't even know the real names of the two... no, three that I killed back then. I just close my eyes, put my hands over my ears and tried to forget it all."
    },
    {
        "anime": "Sword Art Online",
        "character": "Aki Natsuki",
        "quote": "You did it because you had to protect someone else. In medicine, there are times when you must pick who lives and who dies. Of course, that doesn't mean it's okay to kill someone if you have a good reason. But everyone involved has the right to consider the lives they saved. You have the right. You have the right to save yourself, by thinking of the people you've saved."
    },
    {
        "anime": "Sword Art Online",
        "character": "Konno Yuuki",
        "quote": "Sometimes you have to fight to get your point across."
    },
    {
        "anime": "Sword Art Online",
        "character": "Konno Yuuki",
        "quote": "You hit me with everything you had, so I decided I could trust you with everything I had."
    },
    {
        "anime": "Sword Art Online",
        "character": "Konno Yuuki",
        "quote": "Because of my last moments are such fulfillment."
    },
    {
        "anime": "Akame ga KILL!",
        "character": "Susanoo",
        "quote": "No matter how sturdy something appears, it should have some weakness."
    },
    {
        "anime": "Akame ga KILL!",
        "character": "Mine",
        "quote": "Only I can help myself, and in the future, I can make up for all my misfortunes and change the world into a place where there's no irrational discrimination and that's why there's no way in hell that I can die here!"
    },
    {
        "anime": "Akame ga KILL!",
        "character": "Run",
        "quote": "...There are two ways to change a country. Destroy it from the outside, or correct it from the inside."
    },
    {
        "anime": "Akame ga KILL!",
        "character": "Mine",
        "quote": "No one would help me. And that's when I understood... That only I could help myself."
    },
    {
        "anime": "Akame ga KILL!",
        "character": "Akame",
        "quote": "It's because I loved her the most that I wanted to kill her as swiftly as possible."
    },
    {
        "anime": "Akame ga KILL!",
        "character": "Sheele",
        "quote": "No matter how many good deeds you perform, your past sins cannot be erased."
    },
    {
        "anime": "Akame ga KILL!",
        "character": "Mine",
        "quote": "Wrong or not, I'll follow my own path!"
    },
    {
        "anime": "Akame ga KILL!",
        "character": "Tatsumi",
        "quote": "The reason doesn't matter. As long as tiny bit of hope exists, that's all that matters."
    },
    {
        "anime": "Akame ga KILL!",
        "character": "Bulat",
        "quote": "You won't survive if you just let your boiling blood dictate your actions."
    },
    {
        "anime": "Akame ga KILL!",
        "character": "Gensei",
        "quote": "Old, young, man, woman,  a life is a life. Sinner or Saint it makes no difference at all."
    },
    {
        "anime": "Akame ga KILL!",
        "character": "Wave",
        "quote": "Protecting the powerless is simply a soldier's duty!"
    },
    {
        "anime": "Akame ga KILL!",
        "character": "Esdeath",
        "quote": "I don't understand the feelings of the weak. The law of the world is survival at its fittest. Its how the weak are weeded out. It just means those people that died were too weak. Its only natural for the weak to perish."
    },
    {
        "anime": "Akame ga KILL!",
        "character": "Wave",
        "quote": "If you see a girl lookin' unhappy, be a man and help her."
    },
    {
        "anime": "Akame ga KILL!",
        "character": "Esdeath",
        "quote": "The weak are destined to lie beneath the boots of the strong. If that angers you, overcome your deficits."
    },
    {
        "anime": "Akame ga KILL!",
        "character": "Leone",
        "quote": "The lifespan of a human is certainly way too short. That's why you've got to make the most of it and live your life to the fullest."
    },
    {
        "anime": "Akame ga KILL!",
        "character": "Lubbock",
        "quote": "There is no way to train your heart to be invulnerable."
    },
    {
        "anime": "Akame ga KILL!",
        "character": "Mine",
        "quote": "People who abuse power they were born into piss me off more than anything else."
    },
    {
        "anime": "Akame ga KILL!",
        "character": "Esdeath",
        "quote": "I have so many things I want to say, so many things I want to ask you, but... When I see your face... None of that matters anymore!"
    },
    {
        "anime": "Akame ga KILL!",
        "character": "Wave",
        "quote": "When a man of the sea falls in love, he dives in head first!"
    },
    {
        "anime": "Akame ga KILL!",
        "character": "Bulat",
        "quote": "The hot blood that flows through my body... is not something that can be suppressed by other people!"
    },
    {
        "anime": "Akame ga KILL!",
        "character": "Tatsumi",
        "quote": "Everyone has their own reasons to fight! Sometimes, you have to settle it yourself or there's no way forward!"
    },
    {
        "anime": "Akame ga KILL!",
        "character": "Bulat",
        "quote": "You'll have some painful, despair-ridden experiences. In fact, most of them will be tragic. But we chose to walk this path. We'll take on the dirty work. And change the world. After we finish, we can disappear."
    },
    {
        "anime": "Akame ga KILL!",
        "character": "Gensei",
        "quote": "If a person continues killing, their heart changes into that of a demon without them even noticing."
    },
    {
        "anime": "Akame ga KILL!",
        "character": "Lubbock",
        "quote": "It isn't like I understand what you want. You want to change the world, huh? I understand, everyone feels that way... But it doesn't give you the right to treat other's lifes like toys. You can't just destroy what you want!"
    },
    {
        "anime": "Akame ga KILL!",
        "character": "Kurome",
        "quote": "To kill the one you love... If someone else will do it anyway, I'd rather do it myself."
    },
    {
        "anime": "Akame ga KILL!",
        "character": "Esdeath",
        "quote": "Panicking leads to an early grave."
    },
    {
        "anime": "Akame ga KILL!",
        "character": "Akame",
        "quote": "As the survivors, we carry the feelings of those who've passed away on our shoulders."
    },
    {
        "anime": "Your lie in April",
        "character": "Hiroko Seto",
        "quote": "As a musician, in the process of learning from a teacher, your differences breed a sense of discomfort which you should cherish. It's because of those differences that we have individuality."
    },
    {
        "anime": "Your lie in April",
        "character": "Kousei Arima",
        "quote": "Hold on. Don't go! Let's argue again. I'll bribe you with a canelé. I'll call you to kill time. I don't mind being Friend A. Please don't go. Please don't go. Please don't go...please don't leave me behind."
    },
    {
        "anime": "Your lie in April",
        "character": "Watari Ryouta",
        "quote": "Setbacks are inevitable to superstars. Adversity is what separates the good from the great. After all, stars can only shine during the night."
    },
    {
        "anime": "Your lie in April",
        "character": "Kaori Miyazono",
        "quote": "We’re all afraid, you know.. to get up on stage. Maybe you’ll mess up. Maybe they’ll totally reject you. Even so, you grit your teeth and get up on stage anyway. Something compels us… moves us to play music."
    },
    {
        "anime": "Your lie in April",
        "character": "Kaori Miyazono",
        "quote": "Was I able to live inside someone’s heart? Was I able to live inside your heart? Do you think you’ll remember me at least a little? You’d better not hit \"reset!\" Don’t forget me, okay? That’s a promise, okay? I'm glad it’s you, after all. Will I reach you? I hope I can reach you."
    },
    {
        "anime": "Your lie in April",
        "character": "Kousei Arima",
        "quote": "This silence belongs to us... and every single person out there, is waiting for us to fill it with something."
    },
    {
        "anime": "Your lie in April",
        "character": "Kousei Arima",
        "quote": "Even in the depths of the darkest oceans, some light always pierces through."
    },
    {
        "anime": "Your lie in April",
        "character": "Kousei Arima",
        "quote": "The more I concentrate, the more I get consumed by my performance. The sounds I play fade away from my reach, tangling up like flowers seized by the spring wind and vanish."
    },
    {
        "anime": "Your lie in April",
        "character": "Kaori Miyazono",
        "quote": "Music is freedom."
    },
    {
        "anime": "Your lie in April",
        "character": "Kaori Miyazono",
        "quote": "After the first note resonated through the hall, You became everything I yearn for."
    },
    {
        "anime": "Your lie in April",
        "character": "Tsubaki Sawabe",
        "quote": "Even though I'm bitter over losing, even though I'm depressed, even though my ankle hurts, and my eyes are smeared with tears...even though I've never felt worse...I wonder why the stars are sparkling like this. The scent of the music room in his hair. I can hear his slightly ragged breathing. His shoulder, wet with tears, is so warm. I am by his side. I wish time would just stand still."
    },
    {
        "anime": "Your lie in April",
        "character": "Kaori Miyazono",
        "quote": "Didn't you know... girls are greedy?"
    },
    {
        "anime": "Your lie in April",
        "character": "Kaori Miyazono",
        "quote": "Such a cruel boy. Telling me to dream one more time. I thought I was satisfied because my dream had come true... And I'd told myself it was enough... Yet here you are, watering this withered heart again."
    },
    {
        "anime": "Your lie in April",
        "character": "Tsubaki Sawabe",
        "quote": "I don't like this, I don't like this, I don't like this. Sure, I know that I have no right to be feeling this way. But I still don't like it! I just don't like it. We were always together. I was always by his side. During time of joy, and grief as well. But...I realize he's far away from me now... I'm not by his side...there's somebody else there... I don't like this! Look at me! Look at me, will you? Not with those eyes... Don't look at someone else!"
    },
    {
        "anime": "Your lie in April",
        "character": "Kousei Arima",
        "quote": "I want to hear it again, yet I don't want to hear it again. I want to see her, yet I don't want to see her. What do you call this kind of feeling again?"
    },
    {
        "anime": "Your lie in April",
        "character": "Kaori Miyazono",
        "quote": "So ephemeral and weak. But its shining with all its might. Thump, Thump, like a heartbeat. This is the light of life."
    },
    {
        "anime": "Your lie in April",
        "character": "Watari Ryouta",
        "quote": "It's only natural for the girl you're crushing on to be in love with someone else. Since you're in love with her, she sparkles in your eyes. That's why people fall so irrationally in love."
    },
    {
        "anime": "Your lie in April",
        "character": "Kousei Arima",
        "quote": "Isn't it funny how the most unforgettable scenes can be so trivial ?"
    },
    {
        "anime": "Your lie in April",
        "character": "Kousei Arima",
        "quote": "A lump of steel, like a shooting star. Just seeing the same sky as you makes familiar scenery look different. I swing between hope and despair at your slightest gesture, and my heart starts to play a melody. What kind of feeling is this again? What do they call this kind of feeling? I think it's probably... Called Love. I'm sure this is what they call love."
    },
    {
        "anime": "Your lie in April",
        "character": "Hiroko Seto",
        "quote": "We're all connected. Just like the notes are intermittently connected. It's shared by us all. Through music, with the people you know, with the people you don't know, with all the people in this world."
    },
    {
        "anime": "Your lie in April",
        "character": "Kousei Arima",
        "quote": "You know, I discovered something. Everyone has something... Something deep inside their hearts. For some, it might have been enmity. For others, admiration. Wishes, a craving for the spotlight, feelings that one wants to deliver, feelings for one's mother. Everyone was supported by their own feelings. I realize now that, perhaps, no one can stand alone on stage."
    },
    {
        "anime": "Your lie in April",
        "character": "Hiroko Seto",
        "quote": "It's not just allies who support each other. From your enemies, you learn so much and gain so much. Until the day you meet again... Just knowing they exist helps you to withstand the loneliness. Those who compete, even if they're enemies, help each other out."
    },
    {
        "anime": "Your lie in April",
        "character": "Kaori Miyazono",
        "quote": "By exchanging notes, you get to know one another, to understand one another. As if your souls were connected and your hearts were overlapping. It's a conversation through instruments. A miracle that creates harmony. In that moment, music transcends words."
    },
    {
        "anime": "Your lie in April",
        "character": "Kaori Miyazono",
        "quote": "If you can't move with your hands then play with your feet! If you don't have enough fingers, then use your nose as well! Whether you're sad, you're a mess, or you've hit rock bottom, you still have to play! That's how people like us survive."
    },
    {
        "anime": "Your lie in April",
        "character": "Kousei Arima",
        "quote": "The piano is meant to be played like you're embracing it, right?"
    },
    {
        "anime": "Your lie in April",
        "character": "Kaori Miyazono",
        "quote": "You're you. \"To be like you...\" - it's not so ambiguous as that. No matter what you do, no matter how you change, it doesn't mean a thing. you're just you, no matter what."
    },
    {
        "anime": "Your lie in April",
        "character": "Kousei Arima",
        "quote": "You're like a cat. If I get close, you'll ignore me and go far away. If I get hurt, you'll play around to share the pain."
    },
    {
        "anime": "Your lie in April",
        "character": "Kousei Arima",
        "quote": "Sure I'm okay. Because that's how I was built, after all."
    },
    {
        "anime": "Your lie in April",
        "character": "Kousei Arima",
        "quote": "I look like I'm suffering, huh? That's not good... But of course I'd be suffering. I mean, I'm gonna sail in uncharted waters, right? Both, taking on a challenge and creating something. It is painful, but it's fulfilling."
    },
    {
        "anime": "Your lie in April",
        "character": "Hiroko Seto",
        "quote": "Defiance toward parents is an establishment of one's self; it's a sign of independence."
    },
    {
        "anime": "Your lie in April",
        "character": "Kousei Arima",
        "quote": "Music speaks louder than words."
    },
    {
        "anime": "Your lie in April",
        "character": "Hiroko Seto",
        "quote": "When you say you \"can't hear the sound\", doesn't it really mean you \"aren't restrained by the sound\"? Rather than the sound you hear with your ears, an image inside you is boiling up from the depths of yourself and taking over without you even knowing. The sound inside, the landscape in your heart, your wishes, a sound loaded with your thoughts; didn't you feel it, even for a moment? \"Not being able to hear the sound.\" That is a gift."
    },
    {
        "anime": "Your lie in April",
        "character": "Kaori Miyazono",
        "quote": "Maybe there’s only a dark road up ahead. But you still have to believe and keep going. Believe that the stars will light your path, even a little bit."
    },
    {
        "anime": "Your lie in April",
        "character": "Kousei Arima",
        "quote": "Spring will be here soon. Spring, the season I met you, is coming. A Spring without you...is coming."
    },
    {
        "anime": "Your lie in April",
        "character": "Kousei Arima",
        "quote": "Maybe... just maybe, the light can reach even the bottom of a dark ocean."
    },
    {
        "anime": "Your lie in April",
        "character": "Kousei Arima",
        "quote": "But I wasn't slacking at all. I practiced till I passed out. I gave my all. And if I still turned in a sloppy performance after all that, then... That's who I am now. It's the current me, playing with everything I've got."
    },
    {
        "anime": "Your lie in April",
        "character": "Kaori Miyazono",
        "quote": "Was I able to live inside someone’s heart? Was I able to live inside your heart? Do you think you’ll remember me at least a little? You’d better not hit \"\"reset!\"\" Don’t forget me, okay? That’s a promise, okay? I'm glad it’s you, after all. Will I reach you? I hope I can reach you."
    },
    {
        "anime": "Your lie in April",
        "character": "Kaori Miyazono",
        "quote": "You're you. \"\"To be like you...\"\" - it's not so ambiguous as that. No matter what you do, no matter how you change, it doesn't mean a thing. you're just you, no matter what."
    },
    {
        "anime": "Your lie in April",
        "character": "Hiroko Seto",
        "quote": "When you say you \"\"can't hear the sound\"\", doesn't it really mean you \"\"aren't restrained by the sound\"\"? Rather than the sound you hear with your ears, an image inside you is boiling up from the depths of yourself and taking over without you even knowing. The sound inside, the landscape in your heart, your wishes, a sound loaded with your thoughts"
    },
    {
        "anime": "Your lie in April",
        "character": "Hiroko Seto",
        "quote": "Defiance toward parents is an establishment of one's self"
    },
    {
        "anime": "One Piece",
        "character": "Sengoku the Buddha",
        "quote": "Don't try to find a reason for somebody's love!!"
    },
    {
        "anime": "One Piece",
        "character": "One Piece",
        "quote": "We cannot direct the wind, but we can adjust the sails."
    },
    {
        "anime": "One Piece",
        "character": "One Piece",
        "quote": "Inherited will, the swelling of the changing times, and the dreams of people. These are things that cannot be stopped. As long as people seek the answer to freedom, these will never cease to be!"
    },
    {
        "anime": "One Piece",
        "character": "Kizaru",
        "quote": "Without strength, you won't be able to save anyone."
    },
    {
        "anime": "One Piece",
        "character": "Roronoa Zoro",
        "quote": "Either in belief or doubt, if I lean to one of these sides, my reaction time will be dulled if my heart thinks the opposite of what I choose."
    },
    {
        "anime": "One Piece",
        "character": "Smoker",
        "quote": "Don't ever think there's any perfect society made by humans!! If you think that way you'll overlook the enemy!! Don't be fooled by appearances!!"
    },
    {
        "anime": "One Piece",
        "character": "Nico Robin",
        "quote": "They call me the \"demon child\"."
    },
    {
        "anime": "One Piece",
        "character": "Roronoa Zoro",
        "quote": "Only those who have suffered long, can see the light within the shadows"
    },
    {
        "anime": "One Piece",
        "character": "Monkey D. Luffy",
        "quote": "If you hurt somebody... or if somebody hurts you, the same red blood will be shed"
    },
    {
        "anime": "One Piece",
        "character": "Roronoa Zoro",
        "quote": "You sure can talk the talk, but you're not quite ready to walk the walk. Time's up, it's my turn."
    },
    {
        "anime": "One Piece",
        "character": "Monkey D. Luffy",
        "quote": "If I get reincarnated... I wanna become a clam."
    },
    {
        "anime": "One Piece",
        "character": "Dracule Mihawk",
        "quote": "The world has too many heroes. It needs a monster."
    },
    {
        "anime": "One Piece",
        "character": "Gol D. Roger",
        "quote": "The world...what a glorious place! Seek freedom, and it will lie stretched out before your eyes. If the endless dream guides your restless spirit, seize it! Raise your flag, and stand tall!"
    },
    {
        "anime": "One Piece",
        "character": "Eustass Kid",
        "quote": "Compared to the \"righteous\" greed of the rulers, the criminals of the world seem much more honorable. When scum rules the world, only more scum is born."
    },
    {
        "anime": "One Piece",
        "character": "Trafalgar Law",
        "quote": "The weak don't get to decide anything, not even how they die."
    },
    {
        "anime": "One Piece",
        "character": "Brook",
        "quote": "All for one, one for all! There are times when a man has no choice but to act!"
    },
    {
        "anime": "One Piece",
        "character": "Sanji",
        "quote": "Men who can't wipe away the tears from a women's eyes, aren't real men."
    },
    {
        "anime": "One Piece",
        "character": "Enel",
        "quote": "I am lightning. No matter how hard they try, mankind can never overcome lightning. Since ancient times, mankind has labeled the unknowns of nature as God. And anything they could not understand, they feared. Everything which befalls mankind is said to be the work of God. Mankind accepts that it cannot defeat natural disasters. And I am one of them."
    },
    {
        "anime": "One Piece",
        "character": "Monkey D. Luffy",
        "quote": "You came without fear. Don't have any regrets, no matter what happens. This is the duel you wanted."
    },
    {
        "anime": "One Piece",
        "character": "Boa Hancock",
        "quote": "Whether I kick a kitten... Tear off your ears... Even slaughter innocent people... The world will never cease to forgive my actions! Why, you ask? That's right, it is because I am... Beautiful!!!"
    },
    {
        "anime": "One Piece",
        "character": "Tony Tony Chopper",
        "quote": "I want a devil fruit."
    },
    {
        "anime": "One Piece",
        "character": "Monkey D. Luffy",
        "quote": "An island from a dream within a dream? I could never pass up a great adventure like this!"
    },
    {
        "anime": "One Piece",
        "character": "Franky",
        "quote": "I am crazy and stubborn."
    },
    {
        "anime": "One Piece",
        "character": "Sanji",
        "quote": "Black leg!"
    },
    {
        "anime": "One Piece",
        "character": "Crocodile",
        "quote": "Wake up princess, I'm tired of your useless ideals. It's gotten pathetic. What good are your happy ideals if you can't do anything to make them a reality? They're nothing but dreams, and your dreams don't stand a chance."
    },
    {
        "anime": "One Piece",
        "character": "Arlong",
        "quote": "Living is important! It is because one lives, one can enjoy things! Everyone has their own designated place and position in life! This man understands the futility of resisting against that fact! You see, not all living things, are born equal!"
    },
    {
        "anime": "One Piece",
        "character": "Monkey D. Luffy",
        "quote": "Hero? No! We're pirates! I love heroes, but I don't wanna be one! Do you know what heroes are? Say there is a chunk of meat. Pirates will have a banquet and eat it, but heroes will share it with other people. I want all the meat!"
    },
    {
        "anime": "One Piece",
        "character": "Portgas D. Ace",
        "quote": "We have to live a life of no regrets."
    },
    {
        "anime": "One Piece",
        "character": "Whitebeard",
        "quote": "About Whitebeard \"Even in death, his body did not fall. His figure, taking down enemies while losing half of his head, was truly monstrous. The total number of sword wounds he received in this battle was 267. He was shot by 152 bullets. And was hit by 46 cannonballs. And despite all this, his proud back, over the course of his entire life as a pirate, never received a single scar from running away!\""
    },
    {
        "anime": "One Piece",
        "character": "Roronoa Zoro",
        "quote": "You've underestimated me, snow woman. When you thought you couldn't beat me, you should have run. Of course, there are things that I don't wanna cut. But... let me ask you something.\nHave you ever seen a fierce animal you were sure would never bite? Because I haven't."
    },
    {
        "anime": "One Piece",
        "character": "Sanji",
        "quote": "A real man is someone who forgives a woman for her lies!"
    },
    {
        "anime": "One Piece",
        "character": "Sanji",
        "quote": "Don't start a fight that you can't finish."
    },
    {
        "anime": "One Piece",
        "character": "Portgas D. Ace",
        "quote": "Sometimes, the blood rushes to my head and I feel like, if I run, I'll lose something important."
    },
    {
        "anime": "One Piece",
        "character": "Jinbei",
        "quote": "You can't bring back what you've lost, think about what you have now!"
    },
    {
        "anime": "One Piece",
        "character": "Usopp",
        "quote": "I'm the sniper king, sogeking."
    },
    {
        "anime": "One Piece",
        "character": "Dracule Mihawk",
        "quote": "You are defeated yet you will not step back, why not?"
    },
    {
        "anime": "One Piece",
        "character": "Nami",
        "quote": "I'm the smartest member in the Straw Hat group."
    },
    {
        "anime": "One Piece",
        "character": "Fujitora",
        "quote": "If you were to be troubled over something as trivial as losing face, then it's better to not have it at all."
    },
    {
        "anime": "One Piece",
        "character": "Sanji",
        "quote": "Leave this guy's key to me, I'll do what you cant do; you do what I can't do. Think carefully! Read the situation. If you're here, there's got to be a way Robin-chan can be saved! Usopp!"
    },
    {
        "anime": "One Piece",
        "character": "Fujitora",
        "quote": "If you lose credibility by just admitting fault, then you didn't have any in the first place."
    },
    {
        "anime": "One Piece",
        "character": "Trafalgar Law",
        "quote": "You can't see the whole picture until you look at it from the outside."
    },
    {
        "anime": "One Piece",
        "character": "Monkey D. Luffy",
        "quote": "Being alone is more painful than getting hurt."
    },
    {
        "anime": "One Piece",
        "character": "Tony Tony Chopper",
        "quote": "I realized that back then, the reason I wanted to become human, was that I really just wanted to have friends. Now, I just want to be a monster that can help Luffy."
    },
    {
        "anime": "One Piece",
        "character": "One Piece",
        "quote": "Even if armed with hundreds of weapons... there are times when you just can't beat a man with a spear of conviction in his gut."
    },
    {
        "anime": "One Piece",
        "character": "Usopp",
        "quote": "Man or Child, Strong or Weak, None of those matter once you are out at sea!"
    },
    {
        "anime": "One Piece",
        "character": "One Piece",
        "quote": "They are more like “people who don’t follow rules…” There are different kinds of people in different worlds! … Between you two and them, what is the difference? It isn’t unusual… to put it to an extreme… A hero during a war would be just another murderer in peaceful times."
    },
    {
        "anime": "One Piece",
        "character": "Jinbei",
        "quote": "Don't just think about the ones you have lost. You can't get back what you have lost. What is it that you still have ?"
    },
    {
        "anime": "One Piece",
        "character": "Brook",
        "quote": "Neither God nor the Devil can give aid to those without the will to fight…"
    },
    {
        "anime": "One Piece",
        "character": "Brook",
        "quote": "What do you know of death?!! Have you ever died?!! You think death will preserve your cause forever?!! Ridiculous!! Death leaves nothing behind!! Once a person passes on, nothing remains but dead bones!! If there is one thing I can’t stand, it is a person with no respect for life!!"
    },
    {
        "anime": "One Piece",
        "character": "Nami",
        "quote": "Life is like a pencil that will surely run out, but will leave the beautiful writing of life."
    },
    {
        "anime": "One Piece",
        "character": "Dr hiluluk",
        "quote": "When do you think people die? When they are shot through the heart by the bullet of a pistol? No. When they are ravaged by an incurable disease? No. When they drink a soup made from a poisonous mushroom!? No! It’s when... they are forgotten."
    },
    {
        "anime": "One Piece",
        "character": "Whitebeard",
        "quote": "It doesn't matter who your parents were. Everyone is a child of the sea."
    },
    {
        "anime": "One Piece",
        "character": "Portgas D. Ace",
        "quote": "Sometimes the blood rushes to my head and I feel like, if I run I'll lose something important."
    },
    {
        "anime": "One Piece",
        "character": "Silvers Rayleigh",
        "quote": "Maybe nothing in this world happens by accident. As everything happens for a reason, our destiny slowly takes form..."
    },
    {
        "anime": "One Piece",
        "character": "Saul Jaguar D",
        "quote": "There is no such thing as being born into the world to be alone."
    },
    {
        "anime": "One Piece",
        "character": "Roronoa Zoro",
        "quote": "You want to kill me? You couldn't even kill my boredom!"
    },
    {
        "anime": "One Piece",
        "character": "Donquixote Doflamingo",
        "quote": "The weaker person is the more he gets hung up on other people's pain and then he self-destructs"
    },
    {
        "anime": "One Piece",
        "character": "Portgas D. Ace",
        "quote": "Old man, everyone!! And you.. Luffy. Even though I've been good for nothing my whole life, even though I have the blood of a demon within me... You guys still loved me! Thank you so much!!"
    },
    {
        "anime": "One Piece",
        "character": "Brook",
        "quote": "I'm the afro-hair guy."
    },
    {
        "anime": "One Piece",
        "character": "Kuzan",
        "quote": "The thing called \"justice\" changes its shape... Depending on where you stand."
    },
    {
        "anime": "One Piece",
        "character": "Monkey D. Luffy",
        "quote": "Power isn't determined by your size, but the size of your heart and dreams!"
    },
    {
        "anime": "One Piece",
        "character": "Roronoa Zoro",
        "quote": "So, are you stupid enough to fall for such a stupid trap that such stupid people set up?"
    },
    {
        "anime": "One Piece",
        "character": "Monkey D. Luffy",
        "quote": "Forgetting is like a wound. The wound may heal but it has already left a scar."
    },
    {
        "anime": "One Piece",
        "character": "Monkey D. Luffy",
        "quote": "You want to keep everyone from dying? That's naive. It's war. People die."
    },
    {
        "anime": "One Piece",
        "character": "Brook",
        "quote": "It's over when you give up."
    },
    {
        "anime": "One Piece",
        "character": "Dracule Mihawk",
        "quote": "My name is Dracule Mihawk! Find your self, true world, become stronger! No matter how long it may take, I will wait for you in my strongest form! Surpass this sword! Surpass me! Roronoa Zoro!"
    },
    {
        "anime": "One Piece",
        "character": "Monkey D. Luffy",
        "quote": "No matter how hard or impossible it is, never lose sight of your goal."
    },
    {
        "anime": "One Piece",
        "character": "Trafalgar Law",
        "quote": "There are things you can't see unless you change your standing."
    },
    {
        "anime": "One Piece",
        "character": "Dracule Mihawk",
        "quote": "I'm not stupid enough to use a cannon to hunt a rabbit."
    },
    {
        "anime": "One Piece",
        "character": "Mr. 2 Bon Clay",
        "quote": "Even in the depths of Hell... blooms a beautiful flower of friendship... leaving its petals as mementos... bobbing back and forth on the waves... may it one day bloom once more...the Okama Way."
    },
    {
        "anime": "One Piece",
        "character": "Smoker",
        "quote": "Why did he smile? Why? Did he know he would be saved? No. In that instant, he must have understood that his life was going to end. Death. He accepted it. He was fully prepared for it and smiled."
    },
    {
        "anime": "One Piece",
        "character": "Donquixote Doflamingo",
        "quote": "There is a difference in the look of the ordinary vagabond and that of a determined man."
    },
    {
        "anime": "One Piece",
        "character": "Monkey D. Luffy",
        "quote": "If you don't take risks, you can't create a future."
    },
    {
        "anime": "One Piece",
        "character": "Shanks",
        "quote": "By experiencing both, victory and defeat, running away and shedding tears, a man will become a man."
    },
    {
        "anime": "One Piece",
        "character": "Roronoa Zoro",
        "quote": "Being strong isn't just about having power or move, it about one's spirit"
    },
    {
        "anime": "One Piece",
        "character": "Nico Robin",
        "quote": "Before the heart of truth, there is no need for words."
    },
    {
        "anime": "One Piece",
        "character": "Donquixote Doflamingo",
        "quote": "That's ridiculous. People usually have a stereotypical idea, or an assumption like that and that's what creates a blind spot"
    },
    {
        "anime": "One Piece",
        "character": "Donquixote Doflamingo",
        "quote": "Pirates are evil? The Marines are righteous? These terms have always changed throughout the course of history! Kids who have never seen peace and kids who have never seen war have different values! Those who stand at the top determine what's wrong and what's right! This very place is neutral ground! Justice will prevail, you say? But of course it will! Whoever wins this war becomes justice!"
    },
    {
        "anime": "One Piece",
        "character": "Monkey D. Dragon",
        "quote": "Someday, I promise you, they will all watch as I change the world."
    },
    {
        "anime": "One Piece",
        "character": "Monkey D. Luffy",
        "quote": "*To Captain Kuro* So, you don’t like to get hit, huh? Well, you’re about to have a very bad day."
    },
    {
        "anime": "One Piece",
        "character": "Monkey D. Luffy",
        "quote": "There is something mysterious about the life of a pirate."
    },
    {
        "anime": "One Piece",
        "character": "Monkey D. Luffy",
        "quote": "If you don't risk your life, you can't create a future. Right?"
    },
    {
        "anime": "One Piece",
        "character": "Gol D. Roger",
        "quote": "Destiny. Fate. Dreams. These unstoppable ideas are held deep in the heart of man. As long as there people who seek freedom in this life, These things shall not vanish from the Earth."
    },
    {
        "anime": "One Piece",
        "character": "Brook",
        "quote": "What keeps me alive in this world is neither bodily organs, nor muscles - it's my soul!"
    },
    {
        "anime": "One Piece",
        "character": "Crocodile",
        "quote": "\"If I do this, I can stop the rebellion\", \"if I do that, I can stop the rebellion\"... Open your eyes, princess! Your zealous idealism disgusts me! Ideals can only be spoken by those powerful enough to carry them out. And that excludes you!"
    },
    {
        "anime": "One Piece",
        "character": "Monkey D. Luffy",
        "quote": "Are we friends? Or are we foes? That kind of thing you decide for yourselves!"
    },
    {
        "anime": "One Piece",
        "character": "Jinbei",
        "quote": "It may be hard right now... But you must silence those thoughts! Stop counting only those things that you have lost! What is gone, is gone! So ask yourself this: What is there... that still remains to you?!"
    },
    {
        "anime": "One Piece",
        "character": "Brook",
        "quote": "\"Loneliness\" is no longer part of my vocabulary."
    },
    {
        "anime": "One Piece",
        "character": "Sanji",
        "quote": "Don't start a fight if you can't end it."
    },
    {
        "anime": "One Piece",
        "character": "Roronoa Zoro",
        "quote": "If I die here, then I'm a man that could only make it this far."
    },
    {
        "anime": "One Piece",
        "character": "Jimbei",
        "quote": "It is a sad truth that greater the authority a person possesses, the more he tends to fear change."
    },
    {
        "anime": "One Piece",
        "character": "Roronoa Zoro",
        "quote": "You need to accept the fact that you're not the best and have all the will to strive to be better than anyone you face."
    },
    {
        "anime": "One Piece",
        "character": "Crocodile",
        "quote": "\"If I do this, I can stop the rebellion”, “if I do that, I can stop the rebellion”... Open your eyes, princess! Your zealous idealism disgusts me! Ideals can only be spoken by those powerful enough to carry them out. And that excludes you!"
    },
    {
        "anime": "One Piece",
        "character": "Donquixote Rosinante",
        "quote": "I'll die smiling! Because if you ever think of me in the future, I want you to remember me smiling."
    },
    {
        "anime": "One Piece",
        "character": "Monkey D. Luffy",
        "quote": "Then just become stronger. I have my ambition, you have your ambition too. Which means you should just keep walking forward towards that goal."
    },
    {
        "anime": "One Piece",
        "character": "Usopp",
        "quote": "When I left Syrup Village, I left everything behind! Tranquility… Safety… They face hardships every day, and they laugh like they’re really having fun! That’s why I decided to go out to sea! I want to laugh ’til I cry, too! But if I don’t fight with everything I’ve got, there’s no way I deserve to be on the same boat as them! There’s no way I can laugh with them!"
    },
    {
        "anime": "One Piece",
        "character": "Brook",
        "quote": "No matter how deep the night, it always turns to day, eventually."
    },
    {
        "anime": "One Piece",
        "character": "Roronoa Zoro",
        "quote": "Bring on the hardship. It's preferred in a path of carnage."
    },
    {
        "anime": "One Piece",
        "character": "Roronoa Zoro",
        "quote": "When the world shoves you around, you just gotta stand up and shove back. It's not like somebody's gonna save you if you start babbling excuses."
    },
    {
        "anime": "One Piece",
        "character": "Donquixote Doflamingo",
        "quote": "I lost my mother when I was 8...and killed my father when I was 10. Those with the title of \"Executive\" or above...are my \"family\", with whom I've shared my joys and sorrows. They're the only thing I have! I won't forgive anyone that laughs at my family. Understood?"
    },
    {
        "anime": "One Piece",
        "character": "Roronoa Zoro",
        "quote": "I'm a pirate hunter."
    },
    {
        "anime": "One Piece",
        "character": "Roronoa Zoro",
        "quote": "I don't care what the society says. I've regretted doing anything. I will survive and do what I want to."
    },
    {
        "anime": "One Piece",
        "character": "Donquixote Doflamingo",
        "quote": "The time is almost here. Go and lay the groundwork. A world where only true pirates can survive will soon be upon us. Those without power, flee while you can. The tide will bring those of unmatched power and the New Era will begin!"
    },
    {
        "anime": "One Piece",
        "character": "Nico Robin",
        "quote": "Fools who don't respect the past are likely to repeat it."
    },
    {
        "anime": "One Piece",
        "character": "Brook",
        "quote": "Death is never an apology."
    },
    {
        "anime": "One Piece",
        "character": "One Piece",
        "quote": "If you hurt somebody or if someone hurts you, - the same red blood will be shed."
    },
    {
        "anime": "One Piece",
        "character": "Monkey D. Luffy",
        "quote": "So, you don't like to get hit, huh? Well, you're about to have a very bad day."
    },
    {
        "anime": "One Piece",
        "character": "Sanji",
        "quote": "I couldn't confess my feelings for you, so I watched you from afar, being happy with someone else."
    },
    {
        "anime": "One Piece",
        "character": "Monkey D. Luffy",
        "quote": "I'm gonna kick your ***."
    },
    {
        "anime": "One Piece",
        "character": "Donquixote Doflamingo",
        "quote": "That's right! Whatever the tragedy or the blunder is, only the things that actually happened are written in stone!"
    },
    {
        "anime": "One Piece",
        "character": "Portgas D. Ace",
        "quote": "I don't wanna live a thousand years. If I just live through today, that'll be enough."
    },
    {
        "anime": "One Piece",
        "character": "Monkey D. Dragon",
        "quote": "There can be no happiness in a world where the undesirables are thrown away."
    },
    {
        "anime": "One Piece",
        "character": "Monkey D. Luffy",
        "quote": "We are NOT asking him where the treasure is hidden!!! We're not even asking him whether there IS any treasure or not!! I'm not sure, but... ...everybody set out to sea, risking their lives to search for it!!! If you ask this old man anything about it here and now... Then I'll quit being a pirate! I don't want to go on a boring adventure like that!"
    },
    {
        "anime": "One Piece",
        "character": "Smoker",
        "quote": "Don't ever think there's any perfect society made by humans!! If you think that way you'll overlook the enemy!! Don't be fooled by appearances!!\n"
    },
    {
        "anime": "One Piece",
        "character": "Roronoa Zoro",
        "quote": "Bring on the hardship. It's preferred in a path of carnage.\n\n"
    },
    {
        "anime": "One Piece",
        "character": "One Piece",
        "quote": "Even if armed with hundreds of weapons... there are times when you just can't beat a man with a spear of conviction in his gut.\n\n\n\n"
    },
    {
        "anime": "One Piece",
        "character": "Portgas D. Ace",
        "quote": "Thank you... for loving me!"
    },
    {
        "anime": "One Piece",
        "character": "Gecko Moria",
        "quote": "Fine! Go see for yourself, Straw Hat... What a real nightmare is... In the New World!"
    },
    {
        "anime": "One Piece",
        "character": "Usopp",
        "quote": "A dumbass is still a dumbass. *looking at Duval's new face*"
    },
    {
        "anime": "One Piece",
        "character": "Monkey D. Luffy",
        "quote": "A place where you can never ever EVER enter? *Luffy, in Skypea*"
    },
    {
        "anime": "One Piece",
        "character": "Whitebeard",
        "quote": "The name of this era is WHITEBEARD!"
    },
    {
        "anime": "One Piece",
        "character": "Whitebeard",
        "quote": "I am only one man with one heart... Call me a demon, call me a monster... but I can't be the strongest forever!!!"
    },
    {
        "anime": "One Piece",
        "character": "Monkey D. Luffy",
        "quote": "I am going to save you even if it kills me."
    },
    {
        "anime": "One Piece",
        "character": "Brook",
        "quote": "I wonder if it'll be fun to see mermaid-san's panties."
    },
    {
        "anime": "One Piece",
        "character": "Whitebeard",
        "quote": "These fools... thinking that this might truly be enough to take my life... I need no help! I AM WHITEBEARD!!!"
    },
    {
        "anime": "One Piece",
        "character": "Monkey D. Luffy",
        "quote": "*talking to Zoro* The world's greatest swordsman, that's great! And it's fitting since your new boss is going to be King of the Pirates! Anything else would make me look bad!"
    },
    {
        "anime": "One Piece",
        "character": "Monkey D. Luffy",
        "quote": "Just shut up with your god crap, already!!! What kind of GOD... CAN'T SAVE A SINGLE DAMN THING??!!"
    },
    {
        "anime": "One Piece",
        "character": "Roronoa Zoro",
        "quote": "A wound that'd make an ordinary man unconscious... I won't lose to it. A wound that would kill an ordinary person... I won't lose to it! To face one who is extraordinary, Hawk Eyes... I can't allow myself to be ordinary!"
    },
    {
        "anime": "One Piece",
        "character": "Marshall D. Teach",
        "quote": "Let the heavens deal with life and death, even the most fearful lose to that. Let's live for another moment!"
    },
    {
        "anime": "One Piece",
        "character": "Monkey D. Luffy",
        "quote": "It's not like \"thanks\" are something I can eat."
    },
    {
        "anime": "One Piece",
        "character": "Roronoa Zoro",
        "quote": "There should be a limit to how similar a couple looks like."
    },
    {
        "anime": "One Piece",
        "character": "Roronoa Zoro",
        "quote": "When I decided to follow my dream, I had already discarded my life."
    },
    {
        "anime": "One Piece",
        "character": "Roronoa Zoro",
        "quote": "If you kill yourself, I'll kill you."
    },
    {
        "anime": "One Piece",
        "character": "Monkey D. Luffy",
        "quote": "*to Captain Kuro* If you want to compare ambitions, mine is bigger!"
    },
    {
        "anime": "One Piece",
        "character": "Roronoa Zoro",
        "quote": "Well, how about this. My \"luck\" versus this thing's \"curse\". Wanna see what's stronger..? If I lose, then I'm just that much of a man anyways..."
    },
    {
        "anime": "One Piece",
        "character": "Monkey D. Luffy",
        "quote": "If I get reincarnated.... I wanna become a clam."
    },
    {
        "anime": "One Piece",
        "character": "Roronoa Zoro",
        "quote": "There is someone that I must meet again. And until that day...not even Death itself can take my life away!"
    },
    {
        "anime": "One Piece",
        "character": "Crocodile",
        "quote": "Weakness is a sin."
    },
    {
        "anime": "One Piece",
        "character": "Enel",
        "quote": "People don't fear god, fear itslef is god."
    },
    {
        "anime": "One Piece",
        "character": "Sanji",
        "quote": "You selfish people! Can't you see that he's hungry? Why do you hurt him? I think he is sick, so he can't find food by himself. Am I right? Here! Eat this food. *Luffy tries to eat Sanji* Die!!"
    },
    {
        "anime": "One Piece",
        "character": "Sanji",
        "quote": "A cow? A cow can swim? I think it's a hippo!"
    },
    {
        "anime": "One Piece",
        "character": "Monkey D. Luffy",
        "quote": "Let's continue eating."
    },
    {
        "anime": "One Piece",
        "character": "Nojiko",
        "quote": "Since 8 years ago, that girl has never cried again, and she's never asked anyone for help. Because she doesn't want to die like our mother. She was 10 years old, and Nami decided to fight alone in that situation. Have you ever realized how much pain she's been going through?"
    },
    {
        "anime": "One Piece",
        "character": "Sanji",
        "quote": "Any person who hurts Nami-san's feelings! I won't let them live peacefully!"
    },
    {
        "anime": "One Piece",
        "character": "Usopp",
        "quote": "*talking about Nami* Because it was the only way to save the village, she decided to join the people who killed her mother."
    },
    {
        "anime": "One Piece",
        "character": "Nami",
        "quote": "Just one more time and everything will be the same. Everything will come back to me. And I will be free from Arlong. Bellemere-san. Finally, I can laugh with all my heart."
    },
    {
        "anime": "One Piece",
        "character": "Monkey D. Luffy",
        "quote": "Why does that man have a pinwheel on his head?"
    },
    {
        "anime": "One Piece",
        "character": "Nami",
        "quote": "Everyone is expecting help from you, but you come here and don't think about doing anything to help those people?"
    },
    {
        "anime": "One Piece",
        "character": "Nami",
        "quote": "Why? The work that the marines should be doing now...there are many things that you have to take care of. Don't know that Arlong has killed many people and destroyed many villages? Under his control, everyone was treated like a slave! And you didn't do a single thing about that!! And now you just want to find the treasure of one thief? Is this a real government?"
    },
    {
        "anime": "One Piece",
        "character": "Nami",
        "quote": "Don't touch Bellemere-san's orange with your dirty hands! I won't give that money to you. That money is..."
    },
    {
        "anime": "One Piece",
        "character": "Monkey D. Luffy",
        "quote": "Don't you dare make my navigator cry!!"
    },
    {
        "anime": "One Piece",
        "character": "Sanji",
        "quote": "Moron! I'm not worried about you. I meant that you shouldn't take all the credit for yourself."
    },
    {
        "anime": "One Piece",
        "character": "Marshall D. Teach",
        "quote": "There is no such thing as impossible in this world."
    },
    {
        "anime": "One Piece",
        "character": "Roronoa Zoro",
        "quote": "I don't know. I'm not sure why myself. But if I were to take even one step back, I believe that all those important oaths, promises and many other deals 'til now, will all go to waste and I'll never be able to return before you, ever again."
    },
    {
        "anime": "One Piece",
        "character": "Gecko Moria",
        "quote": "A true pirate should fear nothing, not even death!"
    },
    {
        "anime": "One Piece",
        "character": "Nico Robin",
        "quote": "Sometimes the only thing you have to doubt is your own common sense."
    },
    {
        "anime": "One Piece",
        "character": "Monkey D. Luffy",
        "quote": "Being alone hurts worse than pain."
    },
    {
        "anime": "One Piece",
        "character": "Shanks",
        "quote": "Your honor isn't worth your life."
    },
    {
        "anime": "One Piece",
        "character": "Monkey D. Luffy",
        "quote": "If you don't want the negative reputation you shouldn't be a pirate."
    },
    {
        "anime": "One Piece",
        "character": "Kizaru",
        "quote": "Victory or defeat can be determined in a single moments misstep."
    },
    {
        "anime": "One Piece",
        "character": "Coby",
        "quote": "We shouldn't worry about being able to achieve our dreams, as long as we have the desire to do it!"
    },
    {
        "anime": "One Piece",
        "character": "Roronoa Zoro",
        "quote": "So what if you're a girl."
    },
    {
        "anime": "One Piece",
        "character": "Don Krieg",
        "quote": "When a guy gets flustered, because someone calls him weak, it's proof that he recognizes he IS weak. Let the outcome determine the weak and the strong."
    },
    {
        "anime": "One Piece",
        "character": "Roronoa Zoro",
        "quote": "If I can't even protect my captain's dream, then whatever ambition I have is nothing but talk..."
    },
    {
        "anime": "One Piece",
        "character": "Monkey D. Luffy",
        "quote": "Dying is not repaying a debt! That is not what he saved you for! Only weak men would die after someone spared their lives!"
    },
    {
        "anime": "One Piece",
        "character": "Dracule Mihawk",
        "quote": "I don't remember the name of every weakling I crush."
    },
    {
        "anime": "One Piece",
        "character": "Bellemere",
        "quote": "No matter what happens, don't be sorry you were born. Even though nobody praises us, don't forget to smile in any situation. As long as you're alive there will be better things later...and there will be many."
    },
    {
        "anime": "One Piece",
        "character": "Roronoa Zoro",
        "quote": "When you decided to go to the sea, it was your own decision. Whatever happens to you on the sea, it depends on what you've done! Don't blame others!!"
    },
    {
        "anime": "One Piece",
        "character": "Nami",
        "quote": "Hopes for the future..? Yes. However, getting there with you...is not much different than being alone..! What good is the treasure if I'm alone? After sharing so much of our dreams. Instead of sacrificing them and leaving with you I would rather... HAVE NOTHING AT ALL!"
    },
    {
        "anime": "One Piece",
        "character": "Sanji",
        "quote": "I don't care if you're a god. If you lay even one finger on Nami-san, I'll become the Devil of the Blue Sea!"
    },
    {
        "anime": "One Piece",
        "character": "Boa Hancock",
        "quote": "Fufufu.. I think I like you."
    },
    {
        "anime": "One Piece",
        "character": "Marshall D. Teach",
        "quote": "A man's dream never dies!"
    },
    {
        "anime": "One Piece",
        "character": "Monkey D. Luffy",
        "quote": "I don't want to conquer anything. I just think the guy with the most freedom in this whole ocean... is the Pirate King!"
    },
    {
        "anime": "One Piece",
        "character": "Silvers Rayleigh",
        "quote": "*talking to Luffy* Can you really do this..? The Grand Line is just going to keep going on...surpassing your wildest imaginations! And the enemies will be strong. Can you really conquer this ultimate ocean?"
    },
    {
        "anime": "One Piece",
        "character": "Brook",
        "quote": "Yohohohoho!"
    },
    {
        "anime": "One Piece",
        "character": "Kizaru",
        "quote": "Have you ever been kicked at the speed of light?"
    },
    {
        "anime": "One Piece",
        "character": "Roronoa Zoro",
        "quote": "You'll never understand...your swords will never be as heavy as mine!"
    },
    {
        "anime": "One Piece",
        "character": "Shanks",
        "quote": "You can spill drinks on me, even spit on me. I'll just laugh about it. But If you dare to hurt my friends... I WON'T FORGIVE YOU!"
    },
    {
        "anime": "One Piece",
        "character": "Brook",
        "quote": "Would you let me see your panties?"
    },
    {
        "anime": "One Piece",
        "character": "Roronoa Zoro",
        "quote": "If you do anything that would cause me to abandon my ambitions... You will end your own life on my sword!"
    },
    {
        "anime": "One Piece",
        "character": "Gol D. Roger",
        "quote": "Inherited will. Destiny of the age. The dreams of the people. These are things that will not be stopped. As long as people continue to pursue the meaning of freedom. These things will never cease to be."
    },
    {
        "anime": "One Piece",
        "character": "Usopp",
        "quote": "There... Comes a time when a man has to stand and FIGHT!! This is the time when his friends dreams are laughed at. Luffy wont die... I KNOW he'll be the pirate king one day. I WONT LET YOU LAUGH AT THAT!!"
    },
    {
        "anime": "One Piece",
        "character": "Usopp",
        "quote": "Then stand up right away! And don't act like you're about to die! It's not like you! Even if there are billows of smoke, we can still see the sky. We can still see the ocean! It ain't like it's hell here! So don't act like you're about to die!"
    },
    {
        "anime": "One Piece",
        "character": "Sanji",
        "quote": "I'll never kick a woman, even if I die!"
    },
    {
        "anime": "One Piece",
        "character": "Sanji",
        "quote": "A man forgives a woman's lies."
    },
    {
        "anime": "One Piece",
        "character": "Monkey D. Luffy",
        "quote": "I have Nakama who're not strong... But I still want them to be with me..!!So I have to be stronger than anybody else... Or I'll lose them all!!!"
    },
    {
        "anime": "One Piece",
        "character": "Franky",
        "quote": "Existing Isn't A Crime!"
    },
    {
        "anime": "One Piece",
        "character": "Nami",
        "quote": "*talking about Usopp and Luffy* It's never ending with those idiots. HEY! Lay off the sob stories! You know how dangerous this island is! Let's not give it any help in killing us!"
    },
    {
        "anime": "One Piece",
        "character": "Sanji",
        "quote": "That's no way to treat a lady!"
    },
    {
        "anime": "One Piece",
        "character": "Nami",
        "quote": "I'll have mapped out the entire world!"
    },
    {
        "anime": "One Piece",
        "character": "Usopp",
        "quote": "I'll be brave!"
    },
    {
        "anime": "One Piece",
        "character": "Sanji",
        "quote": "I'll find the All Blue!"
    },
    {
        "anime": "One Piece",
        "character": "Monkey D. Luffy",
        "quote": "Soon I'll be King of the Pirates!"
    },
    {
        "anime": "One Piece",
        "character": "Usopp",
        "quote": "*after his \"5 ton's hammer\" breaks* Of course it was fake! I can't lift five tons! I quit after five pounds!"
    },
    {
        "anime": "One Piece",
        "character": "Tony Tony Chopper",
        "quote": "*after seeing Ussopp's 5 ton hammer break* You mean it was a fake?!"
    },
    {
        "anime": "One Piece",
        "character": "Monkey D. Luffy",
        "quote": "*after seeing a skinny woman claiming to be Alvita* Don't you mean you're like half of her?"
    },
    {
        "anime": "One Piece",
        "character": "Sanji",
        "quote": "It's time to get a girl."
    },
    {
        "anime": "One Piece",
        "character": "Gol D. Roger",
        "quote": "Bear conviction under your flag!"
    },
    {
        "anime": "One Piece",
        "character": "Usopp",
        "quote": "Protecting what we cherish most as men is the reason why we formed this pirate crew!"
    },
    {
        "anime": "One Piece",
        "character": "Shanks",
        "quote": "*after saving Luffy and losing one arm* It isn't worth much. It's just one arm. I'm glad you're safe."
    },
    {
        "anime": "One Piece",
        "character": "Roronoa Zoro",
        "quote": "Fine! I'd rather be a pirate than die here!"
    },
    {
        "anime": "One Piece",
        "character": "Roronoa Zoro",
        "quote": "I am always serious."
    },
    {
        "anime": "One Piece",
        "character": "Monkey D. Luffy",
        "quote": "I want to eat meat!"
    },
    {
        "anime": "One Piece",
        "character": "Roronoa Zoro",
        "quote": "I do things my own way! So don't give me any lip about it!"
    },
    {
        "anime": "One Piece",
        "character": "Shanks",
        "quote": "*to Luffy* Keep this hat safe for me?"
    },
    {
        "anime": "One Piece",
        "character": "Gol D. Roger",
        "quote": "My wealth and treasures? If you want it, I'll let you have it. Look for it, I left all of it at that place!"
    },
    {
        "anime": "One Piece",
        "character": "Monkey D. Luffy",
        "quote": "*talking to Shanks* One day, I'll have a ship and a crew better than yours!! And we'll have the biggest hoard of treasure in the world!!"
    },
    {
        "anime": "One Piece",
        "character": "Shanks",
        "quote": "I'm saying it's not safe to point guns."
    },
    {
        "anime": "One Piece",
        "character": "Roronoa Zoro",
        "quote": "I'm going to be the world's greatest swordsman! All I have left is my destiny! My name may be infamous...but it's gonna shake the world!!!"
    },
    {
        "anime": "One Piece",
        "character": "Monkey D. Luffy",
        "quote": "I've set myself to become the King of Pirates... and if I die trying... then at least I tried!"
    },
    {
        "anime": "One Piece",
        "character": "Monkey D. Luffy",
        "quote": "Well, ya see... I'm gonna be the unbeatable pirate!!!"
    },
    {
        "anime": "One Piece",
        "character": "Monkey D. Luffy",
        "quote": "Being killed by marines, or coming with me. Which one do you pick?"
    },
    {
        "anime": "One Piece",
        "character": "Sanji",
        "quote": "Cooking is a gift from the gods. Spices are a gift from the devil. Looks like it was a little too spicy for you."
    },
    {
        "anime": "One Piece",
        "character": "Smoker",
        "quote": "With my own hands, JUSTICE will be served."
    },
    {
        "anime": "One Piece",
        "character": "Roronoa Zoro",
        "quote": "If you die, I'll kill you!"
    },
    {
        "anime": "One Piece",
        "character": "Sanji",
        "quote": "Leave this guy's key to me, I'll do what you cant do; you do what I can't do. Think carefully! Read the situation. If you're here, there's got to be a way Robin-chan can be saved! Usopp! "
    },
    {
        "anime": "One Piece",
        "character": "Crocodile",
        "quote": "\"If I do this, I can stop the rebellion”, “if I do that, I can stop the rebellion”... Open your eyes, princess! Your zealous idealism disgusts me! Ideals can only be spoken by those powerful enough to carry them out. And that excludes you!\n"
    },
    {
        "anime": "One Piece",
        "character": "Brook",
        "quote": "Loneliness\"\" is no longer part of my vocabulary."
    },
    {
        "anime": "One Piece",
        "character": "Donquixote Doflamingo",
        "quote": "I lost my mother when I was 8...and killed my father when I was 10. Those with the title of \"\"Executive\"\" or above...are my \"\"family\"\", with whom I've shared my joys and sorrows. They're the only thing I have! I won't forgive anyone that laughs at my family. Understood?"
    },
    {
        "anime": "One Piece",
        "character": "Kuzan",
        "quote": "The thing called \"\"justice\"\" changes its shape... Depending on where you stand."
    },
    {
        "anime": "One Piece",
        "character": "Whitebeard",
        "quote": "About Whitebeard \"\"Even in death, his body did not fall. His figure, taking down enemies while losing half of his head, was truly monstrous. The total number of sword wounds he received in this battle was 267. He was shot by 152 bullets. And was hit by 46 cannonballs. And despite all this, his proud back, over the course of his entire life as a pirate, never received a single scar from running away!"
    },
    {
        "anime": "One Piece",
        "character": "Eustass Kid",
        "quote": "Compared to the \"\"righteous\"\" greed of the rulers, the criminals of the world seem much more honorable. When scum rules the world, only more scum is born."
    },
    {
        "anime": "One Piece",
        "character": "Crocodile",
        "quote": "If I do this, I can stop the rebellion\"\", \"\"if I do that, I can stop the rebellion\"\"... Open your eyes, princess! Your zealous idealism disgusts me! Ideals can only be spoken by those powerful enough to carry them out. And that excludes you!"
    },
    {
        "anime": "One Piece",
        "character": "Crocodile",
        "quote": "If I do this, I can stop the rebellion”, “if I do that, I can stop the rebellion”... Open your eyes, princess! Your zealous idealism disgusts me! Ideals can only be spoken by those powerful enough to carry them out. And that excludes you!"
    },
    {
        "anime": "One Piece",
        "character": "Sanji",
        "quote": "Leave this guy's key to me, I'll do what you cant do"
    },
    {
        "anime": "One Piece",
        "character": "Nico Robin",
        "quote": "They call me the \"\"demon child\"\"."
    },
    {
        "anime": "One Piece",
        "character": "Monkey D. Luffy",
        "quote": "It's not like \"\"thanks\"\" are something I can eat."
    },
    {
        "anime": "One Piece",
        "character": "Roronoa Zoro",
        "quote": "Well, how about this. My \"\"luck\"\" versus this thing's \"\"curse\"\". Wanna see what's stronger..? If I lose, then I'm just that much of a man anyways..."
    },
    {
        "anime": "One Piece",
        "character": "Usopp",
        "quote": "*after his \"\"5 ton's hammer\"\" breaks* Of course it was fake! I can't lift five tons! I quit after five pounds!"
    },
    {
        "anime": "One Punch Man",
        "character": "Saitama",
        "quote": "You may be able to get stronger with simply the right attitude. In other words, train your spirit before worrying about strength through power and technology."
    },
    {
        "anime": "One Punch Man",
        "character": "Garou",
        "quote": "If you weren't here, I would have become the world's absolute evil. Unbiased terror scattered throughout the world that can establish real peace. Don't think that all children are waiting for heroes. There are even kids around the world waiting for a great monster to take the stage. Can you save them? Can you follow the ugly kid being picked on in the park? I can. I can save the whole world with terror! While humanity is fearing Garou the Monster, everyone's hearts will unite to survive. Is there any peace other than this? Can you create peace? Can you, unbiased, save the world with that flimsy cape? Do you have the means to stop the unseen tragedies? You're strong... but so what? You may defeat me, but can you handle it? The responsibility. Well? If you're going to defeat me then answer the question! What will you accomplish? Why will you kill me now? Do you have a sense of duty like mine? Why are YOU a hero!?"
    },
    {
        "anime": "One Punch Man",
        "character": "Sweet Mask",
        "quote": "A hero must be tough, strong and beautiful... As well as able to promptly and splendidly eradicate evil."
    },
    {
        "anime": "One Punch Man",
        "character": "Dr. Kuseno",
        "quote": "You are calm and intelligent, but youth can invite disaster. Do not fight alone."
    },
    {
        "anime": "One Punch Man",
        "character": "Saitama",
        "quote": "Human beings are strong because we have the ability to change ourselves."
    },
    {
        "anime": "One Punch Man",
        "character": "Saitama",
        "quote": "I'm just a guy who's a hero for fun."
    },
    {
        "anime": "One Punch Man",
        "character": "Mumen Rider",
        "quote": "I know no one expects much from me! And I know better than anyone how useless a C Class hero is! I know I'm too weak even for B Class! I know more than anyone else that I'll never beat you! But I must fight you anyway! I'm the only one left! It's not about winning or losing! I just have to stand here and face you!"
    },
    {
        "anime": "One Punch Man",
        "character": "Saitama",
        "quote": "I'll leave tomorrow's problems to tomorrow's me."
    },
    {
        "anime": "One Punch Man",
        "character": "Garou",
        "quote": "The phony peace that heroes create will dye people with evil. That's why I'm doing this. I will be the Count Devil that plunges humanity into terror! In a world with no room for survival, evil will disappear. And so will bullying, and discrimination, even war! What this world needs is not biased Justice but unbiased, absolute Evil! I'm fighting for world peace. No justice will be able to overthrow me. I will be stronger than anyone! I will be an absolute MONSTER!"
    },
    {
        "anime": "One Punch Man",
        "character": "Saitama",
        "quote": "Is that really... the limit to your power? Do you honestly think that you won't get any stronger for the rest of your life? Instead of sitting around frustrated, it's better to keep on moving forward."
    },
    {
        "anime": "One Punch Man",
        "character": "Saitama",
        "quote": "If you really want to be strong... Stop caring about what your surrounding thinks of you!"
    },
    {
        "anime": "One Punch Man",
        "character": "Saitama",
        "quote": "In exchange for gaining strength, have I lost something more important as a human being? Emotions used to swirl within me when I fought. Fear, impatience, anger... But now... Day after day, after one punch I go home unharmed and wash my gloves."
    },
    {
        "anime": "One Punch Man",
        "character": "Saitama",
        "quote": "Prophecies don't ever come true."
    },
    {
        "anime": "One Punch Man",
        "character": "Saitama",
        "quote": "Heroes and the police don't do their jobs because someone says \"please\". Right?"
    },
    {
        "anime": "One Punch Man",
        "character": "Garou",
        "quote": "The popular will win, the hated will lose, it's such a tragedy. Then I won't lose to anyone. I will become the strongest monster ever and change this scenario."
    },
    {
        "anime": "One Punch Man",
        "character": "Garou",
        "quote": "This strength doesn't make any sense. It's not fair. It's like he's made up of the world's unfairness. As if he is the personification of justice... of course. Didn't I already know? This world is unfair. Justice and evil are decided by others. That's how the world is. To oppose the unfair power known as justice, I have to obtain the unfair power known as evil. To defeat the unfair beings known as heroes I have to become an unfair being myself!"
    },
    {
        "anime": "One Punch Man",
        "character": "Hammerhead",
        "quote": "Why do you have to pay money to eat?! Can't we all just share?! Where is freedom in the world?! All are slaves to labor!! The rich grow fat... While the poor die!!"
    },
    {
        "anime": "One Punch Man",
        "character": "Saitama",
        "quote": "I'm not a hero because I want your approval. I do it because I want to!"
    },
    {
        "anime": "One Punch Man",
        "character": "Bang",
        "quote": "You are too young to worry about failure. In a pinch, just muddle through. The outcome won't change, so that's best."
    },
    {
        "anime": "One Punch Man",
        "character": "Saitama",
        "quote": "Who decides limits? And based on what? You said you worked hard? Well, maybe you need to work a little harder. Is that really the limit of your strength? Could the you of tomorrow beat you today? Instead of giving in, move forward."
    },
    {
        "anime": "One Punch Man",
        "character": "Genos",
        "quote": "If this is the path you choose to walk... I will not interfere. But if you turn the people against you... Will you be able to function as a hero? This worries me. But if you ever get in a tight spot... I will be there."
    },
    {
        "anime": "One Punch Man",
        "character": "Saitama",
        "quote": "The true power of us human beings is that we can change ourselves on our own."
    },
    {
        "anime": "One Punch Man",
        "character": "Saitama",
        "quote": "Heroes and the police don't do their jobs because someone says \"\"please\"\". Right?"
    },
    {
        "anime": "Your Name",
        "character": "Taki Tachibana",
        "quote": "Once in a while when I wake up, I find myself crying. The dream I must’ve had, I can never seem to recall...But the sensation that I’ve lost something lingers for a long time after I wake up."
    },
    {
        "anime": "Your Name",
        "character": "Mitsuha Miyamizu",
        "quote": "If I suddenly showed up, would I bother him? Surprise him? There’s no way we could meet. But what if we did? What should I do? Would I annoy him? Would it be awkward? Or maybe… He’d be a bit glad to see me?"
    },
    {
        "anime": "Your Name",
        "character": "Taki Tachibana",
        "quote": "I wanted to tell you that… Wherever you may end up in this world, I will be searching for you."
    },
    {
        "anime": "Your Name",
        "character": "Hitoha Miyamizu",
        "quote": "Treasure the experience. Dreams fade away after you wake up."
    },
    {
        "anime": "Your Name",
        "character": "Taki Tachibana",
        "quote": "Why does the scenery of a town that no longer exists wring my heart so?"
    },
    {
        "anime": "Bleach",
        "character": "Ayasegawa Yumichika",
        "quote": "Discouraging, isn't it? It's always easier to tear down than to build... And much more difficult to tie than to untie."
    },
    {
        "anime": "Bleach",
        "character": "Kurosaki Ichigo",
        "quote": "I am literally hemorrhaging generosity."
    },
    {
        "anime": "Bleach",
        "character": "Shunsui Kyōraku",
        "quote": "[To Starrk, about Lilynette] That child with you... Can you send her somewhere else? I can't really go all out with her there."
    },
    {
        "anime": "Bleach",
        "character": "Grimmjow Jeagerjaques",
        "quote": "[to Ichigo] Don't forget my name, Soul Reaper, and you better pray that you never hear it again! Grimmjow Jaegerjaquez...because the next time you hear my name, you'll be a dead man...I promise."
    },
    {
        "anime": "Bleach",
        "character": "Shihouin Yoruichi",
        "quote": "It's been a while... Byakuya-bo."
    },
    {
        "anime": "Bleach",
        "character": "Ukitake Jyuushirou",
        "quote": "The Commander-General's rather violent today, wouldn't you say?"
    },
    {
        "anime": "Bleach",
        "character": "Kurosaki Ichigo",
        "quote": "I see. So basically, you're a shinigami? And you came all the way from some place called Soul Society to vanquish evil spirits? Which means that monster earlier was one of those evil spirits? And it attacked that little girl? Okay, I belie- NO WAY I'LL BELIEVE THAT, DUMBASS!"
    },
    {
        "anime": "Bleach",
        "character": "Zangetsu",
        "quote": "Just how many times must I strain my voice before it will reach you? And yet, nowhere in this world can there be anyone who knows me better than you."
    },
    {
        "anime": "Bleach",
        "character": "Aizen Sousuke",
        "quote": "Any betrayal you can see is trivial,  what is truly frightening and much more lethal, is the betrayal you cannot see."
    },
    {
        "anime": "Bleach",
        "character": "Abarai Renji",
        "quote": "*to Ichigo* So you're the human who got his powers from Rukia?"
    },
    {
        "anime": "Bleach",
        "character": "Abarai Renji",
        "quote": "Have you been out on the window ledge all this time, in plain sight? What if the neighbors report a silver haired elementary student burglar?"
    },
    {
        "anime": "Bleach",
        "character": "Tousen Kaname",
        "quote": "[to Hisagi] Open my eyes? You? Open my eyes? You never change."
    },
    {
        "anime": "Bleach",
        "character": "Toushirou Hitsugaya",
        "quote": "[to Luppi] Hyourinmaru is the strongest of all ice-type Zanpakutoes. Your weapon may have eight arms, but mine is all the water in the atmosphere! Sennen Hyourou!! [causes several pillars of ice to form, before using them to crush Luppi] Sorry. Eight wasn't enough."
    },
    {
        "anime": "Bleach",
        "character": "Tousen Kaname",
        "quote": "I do not hate you. However, to protect our peaceful existence, there is no other way!"
    },
    {
        "anime": "Bleach",
        "character": "Urahara Kisuke",
        "quote": "[Urahara writes Ichigo a message in blood] Please meet at Urahara shop immediately. [After Ichigo freaked out] P.S: If you look at this message and think that it is the message of a person before his death... then you have no sense of humor."
    },
    {
        "anime": "Bleach",
        "character": "Tousen Kaname",
        "quote": "Justice is not something that you can express in words."
    },
    {
        "anime": "Bleach",
        "character": "Matsumoto Rangiku",
        "quote": "I'll tattle-tale to Yachiru if you keep that up, Ikkaku!"
    },
    {
        "anime": "Bleach",
        "character": "Kusajishi Yachiru",
        "quote": "[thinking to self about her past, and when she first met Kenpachi] I had no name. I had no parents. I was from District 79, \"Kusajishi\", of the North Alley of Rukongai. I had never seen anything in colors other than the bloody red... Everyone was more beast than human. It wouldn't have been strange to have a baby get stepped on and die. But then you appeared. From District 80, \"Zaraki\", of the North Alley of Rukongai. You appeared to me from even deeper in the darkness. You demolished the chaotic world that was dyed in blood... And then, you gave me a name. If it wasn't for you...I wouldn't be alive today. Yes...Since that day...You've been everything to me in this world."
    },
    {
        "anime": "Bleach",
        "character": "Kariya Jin",
        "quote": "I am sane. It's this world that's crazy."
    },
    {
        "anime": "Bleach",
        "character": "Kurosaki Ichigo",
        "quote": "It's meaningless to just live, and it's meaningless to just fight. I want to win."
    },
    {
        "anime": "Bleach",
        "character": "Ayasegawa Yumichika",
        "quote": "It's always a lot more easier to let something fall apart than it is to try to hold it together."
    },
    {
        "anime": "Bleach",
        "character": "Yasutora Sado",
        "quote": "I will defeat him. It may cost my life to do it. However, if I survive, I'll make a promise. The same promise as that time, on the same thing as that time."
    },
    {
        "anime": "Bleach",
        "character": "Aizen Sousuke",
        "quote": "[After Gin offers to kill some Arrancars] No thanks, for that would be boring."
    },
    {
        "anime": "Bleach",
        "character": "Kurosaki Isshin",
        "quote": "When you're in high school you should be doing things, about which you could never tell your parents!"
    },
    {
        "anime": "Bleach",
        "character": "Ulquiorra Schiffer",
        "quote": "And it seems you've acquired a new power. However, is that all you are capable of achieving with it? This is the end. You will no longer interfere. The sun has already set in our hands."
    },
    {
        "anime": "Bleach",
        "character": "Toushirou Hitsugaya",
        "quote": "Aizen, I will kill you."
    },
    {
        "anime": "Bleach",
        "character": "Grimmjow Jeagerjaques",
        "quote": "[To Orihime] I've repaid my debt to you. Now, you're gonna accompany me on a little errand."
    },
    {
        "anime": "Bleach",
        "character": "Ichimaru Gin",
        "quote": "If you pull your sword in a place like this, I'll just have to stop you, won't I?"
    },
    {
        "anime": "Bleach",
        "character": "Kuchiki Byakuya",
        "quote": "Sovereignty means absolutely nothing in front of me."
    },
    {
        "anime": "Bleach",
        "character": "Aizen Sousuke",
        "quote": "I guess it's only natural for inferior beings to ride on the coattails of their superior counterparts. If they wish to keep their lives, they have no choice but to obediently comply. It's a never ending chain... as the ones who are burdened with that trust, in order to escape that burden, seek to find someone even greater than themselves. These greater beings then seek others even greater than themselves to shelter them. This is how Gods are born. But make no mistake. They all still abide to me. Because from this point onward, you will witness first hand, the power of the God they foolishly placed their faith in. I will become that God they have no choice but to believe in."
    },
    {
        "anime": "Bleach",
        "character": "Ulquiorra Schiffer",
        "quote": "I was not capable of stopping it even while using both hands. That surprised me a little. Was that your full power? Well, it seems to be... disappointing."
    },
    {
        "anime": "Bleach",
        "character": "Abarai Renji",
        "quote": "Ichigo...I know this is shameful, but I'm begging you -- Rukia...Please save Rukia!!"
    },
    {
        "anime": "Bleach",
        "character": "Abarai Renji",
        "quote": "I knew it. You can't even ask your own zanpakutō its name."
    },
    {
        "anime": "Bleach",
        "character": "Kuchiki Byakuya",
        "quote": "It is a thousand years too early... for you to become worthy enough to die by my Bankai."
    },
    {
        "anime": "Bleach",
        "character": "Inoue Orihime",
        "quote": "It's impossible to feel exactly the same as someone else... but when you both care for each other, your hearts are able to draw a little closer together. I think that's what it means to make your hearts as one."
    },
    {
        "anime": "Bleach",
        "character": "Ichimaru Gin",
        "quote": "[as a child, to Rangiku Matsumoto] I've decided. I'm going to become a Shinigami. Become a Shinigami and change things. So that they'll end...without Rangiku having to cry."
    },
    {
        "anime": "Bleach",
        "character": "Uryuu Ishida",
        "quote": "I hate Shinigami."
    },
    {
        "anime": "Bleach",
        "character": "Arisawa Tatsuki",
        "quote": "What a punchline, no... that was just a punch."
    },
    {
        "anime": "Bleach",
        "character": "Aizen Sousuke",
        "quote": "Seek not beauty in battle. Seek not beauty in death. Consider not your own life. If you wish to protect that which must be protected, then strike while your opponent's back is turned."
    },
    {
        "anime": "Bleach",
        "character": "Rukia Kuchiki",
        "quote": "We are taught never to shed tears. For to shed tears means that the body has been defeated by emotion. And to us, this simple act of crying proves, without question, that the existence of emotion is nothing but a burden."
    },
    {
        "anime": "Bleach",
        "character": "Ulquiorra Schiffer",
        "quote": "(To Ichigo Kurosaki) You are a fool, Ichigo Kurosaki. You willingly seek to challenge an opponent so much more powerful than you that it strikes a primal fear into your being. Incomprehensible. If this is the work of the 'heart' that you people speak of, then it is because you possess this 'heart' that you humans bring hurt upon yourself, because you possess this 'heart' that you lose your lives"
    },
    {
        "anime": "Bleach",
        "character": "Kurosaki Isshin",
        "quote": "[to Karin] Do as your heart desires! Jump into your father's bosom!"
    },
    {
        "anime": "Bleach",
        "character": "Soi Fon",
        "quote": "The one hundred years we were apart were meant to bring me power and make you weak! Yoruichi!"
    },
    {
        "anime": "Bleach",
        "character": "Shunsui Kyōraku",
        "quote": "Only underlings get caught up in the matter of style and lose the battle. A captain can't afford such indulgences. Don't try to be a good kid. Whether you own somebody or they own you. The moment you start a fight, you are wrong in either way."
    },
    {
        "anime": "Bleach",
        "character": "Uryuu Ishida",
        "quote": "[to Mayuri Kurotsuchi] It's a good thing Orihime isn't here. I wouldn't want her to see what I'm about to do to you."
    },
    {
        "anime": "Bleach",
        "character": "Kuchiki Byakuya",
        "quote": "The fact that you consider yourself as an equal to me, is being arrogant in itself."
    },
    {
        "anime": "Bleach",
        "character": "Kurotsuchi Mayuri",
        "quote": "I hate perfection. To be perfect is to be unable to improve any further."
    },
    {
        "anime": "Bleach",
        "character": "Aizen Sousuke",
        "quote": "Good evening, Espada. There has been an enemy attack. But first...Let us brew some tea."
    },
    {
        "anime": "Bleach",
        "character": "Kira Izuru",
        "quote": "It increases the weight of whatever it hits, until my opponent can no longer bear the weight and falls to the ground. And then they bow their head as if in apology. That's why it's called \"Wabisuke\"."
    },
    {
        "anime": "Bleach",
        "character": "Grimmjow Jeagerjaques",
        "quote": "[to Ichigo] I don't care if you're a human, a Soul Reaper or even a Hollow! I'll crush anybody who looks down on me! And you, Kurosaki, will be the first to go!"
    },
    {
        "anime": "Bleach",
        "character": "Tousen Kaname",
        "quote": "Those who do not fear the sword they wield, have no right to wield a sword at all."
    },
    {
        "anime": "Bleach",
        "character": "Kusajishi Yachiru",
        "quote": "Ken-Chan!"
    },
    {
        "anime": "Bleach",
        "character": "Shiba Kaien",
        "quote": "[dying] Kuchiki, I dragged you into this...I'm sorry. You must've been scared. Thanks, Kuchiki. Thanks to you...I can leave my heart here."
    },
    {
        "anime": "Bleach",
        "character": "Aizen Sousuke",
        "quote": "We're all the same. No one really remembers the day he was born. We all have to trust another's word on the matter. It doesn't matter if it's true or not. Just having a birthday makes one happy I think."
    },
    {
        "anime": "Bleach",
        "character": "Urahara Kisuke",
        "quote": "There's a lot of products that you can buy with money...but my love is the only limited product that only you can have."
    },
    {
        "anime": "Bleach",
        "character": "Aizen Sousuke",
        "quote": "All of the Arrancar follow me... because they see me as fearless and the only individual who can actually bring forth the new world... the new future where you can belong. Without me, that dream can't be fulfilled and without me the gotei 13 will destroy you all...  Do you see it now from my point of view?"
    },
    {
        "anime": "Bleach",
        "character": "Kuchiki Byakuya",
        "quote": "The Kuchiki clan is one of the four noble houses. We must set the standard for all shinigami. If we do not abide by the code...then who will uphold it?"
    },
    {
        "anime": "Bleach",
        "character": "Riruka Dokugamine",
        "quote": "If you ask anyone to name a universal rule that governs animals and humans alike, I bet you most people would answer \"survival of the fittest\". There are strong people and there are weak people. At a glance, it looks like the difference is pretty clear-cut. But the truth is, there's a lot more to it than just a simple battle of \"strong\" against \"weak\", of kill or be killed. You must understand what I'm talking about too, right? The true meaning of \"survival of the fittest\" isn't as simple as all that."
    },
    {
        "anime": "Bleach",
        "character": "Haschwalth Jugram",
        "quote": "Even if doesn't alter or change the end result in the slightest, making decisions based on convictions that you believe in and walking your own path has its own merit and worth. There's something to be said for not having... even one regret."
    },
    {
        "anime": "Bleach",
        "character": "Shihouin Yoruichi",
        "quote": "Are you sure you don't want to see this smooth skin of a young woman? This will be the last time..."
    },
    {
        "anime": "Bleach",
        "character": "Matsumoto Rangiku",
        "quote": "[Rangiku steps out of the bath naked to comfort a crying Orihime] There, there! Cry, cry, you poor thing. Drown all of your sorrows in my chest!"
    },
    {
        "anime": "Bleach",
        "character": "Ichimaru Gin",
        "quote": "If you were to turn into a snake tomorrow and began devouring humans, and from the same mouth you devoured humans, you cried out to me, \"I Love You!\" Would I still be able to say \"I Love You,\" the same way I do today?"
    },
    {
        "anime": "Bleach",
        "character": "Kurosaki Ichigo",
        "quote": "If you give me wings, I will soar for you even if this whole land sinks down to the water. If you give me a sword, I will fight for you even if this whole sky shoots through with your light."
    },
    {
        "anime": "Bleach",
        "character": "Aizen Sousuke",
        "quote": "No matter what may happen... As long as you walk by my side... There shall be no enemy that can stand before us."
    },
    {
        "anime": "Bleach",
        "character": "Shigekuni Yamamoto-Genryusai",
        "quote": "Do not live bowing down. You must die standing up."
    },
    {
        "anime": "Bleach",
        "character": "Shihouin Yoruichi",
        "quote": "That's enough, Soifon. You remind me of myself. I even think of you sometimes as my little sister."
    },
    {
        "anime": "Bleach",
        "character": "Ulquiorra Schiffer",
        "quote": "What would you have me say? \"Don't worry, I'm sure he's still alive.\"? Ridiculous. I am not here to comfort you. I don't understand why are you so fixated on life and death? At any rate, your friends will soon be annihilated. So what if that's one step closer? They should have seen this coming from the start. If they couldn't see it coming, the fault lies in their own foolishness. Laughing them off as a group of idiots would be sufficient. Why can't you do that? If it were me, and my friends entered Hueco Mundo without first gauging their strength, I'd be infuriated by their stupidity."
    },
    {
        "anime": "Bleach",
        "character": "Matsumoto Rangiku",
        "quote": "[to Momo on Aizen's final letter] As a vice-captain, I think it's a great honor to be the receiver of her captain's final words. Read it well."
    },
    {
        "anime": "Bleach",
        "character": "Rukia Kuchiki",
        "quote": "If history repeats itself, and moves in a circular path, then believing that whatever force is turning it is perfect, is all we can do as we move ahead. Pushed along by forces beyond our control, waiting, for the blade to be swung."
    },
    {
        "anime": "Bleach",
        "character": "Kira Izuru",
        "quote": "War is not heroic. War is not exhilarating. War is full of despair. It's dark. It's dreadful. It's a thing of sorrow and gloom."
    },
    {
        "anime": "Bleach",
        "character": "Aizen Sousuke",
        "quote": "You are fighting out of obligation, not out of hatred. You will never reach me like that. Battle without hatred is like a bird without wings. You’ll never defeat anyone like that. You powerless friends are just weights that will break your legs."
    },
    {
        "anime": "Bleach",
        "character": "Kuchiki Byakuya",
        "quote": "Something as useless as emotions, I never had them to begin with."
    },
    {
        "anime": "Bleach",
        "character": "Kurosaki Ichigo",
        "quote": "The difference in ability... What about it? Do you think I should give up just because you're stronger than me?"
    },
    {
        "anime": "Bleach",
        "character": "Aizen Sousuke",
        "quote": "\"No longer the Aizen you know,\" hm...? I'm afraid you've been deluded, Abarai-kun...The 'Aizen Sousuke' you knew never existed to begin with."
    },
    {
        "anime": "Bleach",
        "character": "Tousen Kaname",
        "quote": "[about his deceased friend] I never overcame my shyness and told her that I actually liked clouds."
    },
    {
        "anime": "Bleach",
        "character": "Inoue Orihime",
        "quote": "[thinking as Nel tells her to cheer for Ichigo] That's right. To begin with, I came here just thinking I wanted to protect everyone. But when I heard they had come to save me, I couldn't help but feel a little glad, just a bit in my heart. When I look at Kurosaki-kun in that mask, I think that he might not have come here to save me at all. Even though it's wrong, they shouldn't be going that far for me."
    },
    {
        "anime": "Bleach",
        "character": "Kurotsuchi Mayuri",
        "quote": "Oh, you know what I'm talking about. That stupid line that all you Quincies keep saying up until the moment you die. By the honor of the Quincy I cannot do this, by the honor of the Quincy I won't allow that. Quincy this, Quincy that! Every last one of you! It's so annoying!"
    },
    {
        "anime": "Bleach",
        "character": "Kyouraku Shunsui",
        "quote": "That’s just the way it is. Change is inevitable. Instead of resisting it, you’re better served simple going with the flow."
    },
    {
        "anime": "Bleach",
        "character": "Tousen Kaname",
        "quote": "[to Hisagi after stabbing him] I am afraid. Then and now, my fear has always been that I would die a shinigami like you."
    },
    {
        "anime": "Bleach",
        "character": "Kojima Mizuiro",
        "quote": "My smile is nothing more than a pose, I can give it to anyone, anytime, anywhere..."
    },
    {
        "anime": "Bleach",
        "character": "Shihouin Yoruichi",
        "quote": "[When she hops into the bath with Ichigo, but in cat form] What? Are you a little disappointed? Come on, be honest. You are, aren't you? You little pervert!"
    },
    {
        "anime": "Bleach",
        "character": "Soi Fon",
        "quote": "Of my five older siblings, two died on the first mission, then two more on the second. Then on the sixth mission, the last one... Died as well. I felt sad, somewhat, but more than that, I felt ashamed of their incompetence."
    },
    {
        "anime": "Bleach",
        "character": "Kurosaki Ichigo",
        "quote": "Dammit, is that how you greet your son who went out of his way to help a ghost on the way home?!"
    },
    {
        "anime": "Bleach",
        "character": "Shunsui Kyōraku",
        "quote": "Why so cold, Nanao-chan?"
    },
    {
        "anime": "Bleach",
        "character": "Muguruma Kensei",
        "quote": "Courage is being scared to death, but doing it anyways."
    },
    {
        "anime": "Bleach",
        "character": "Shunsui Kyōraku",
        "quote": "I placed this blade of grass in my mouth thinking I'd look cool. But it must be poison 'cause ith makinth ma mouth numb."
    },
    {
        "anime": "Bleach",
        "character": "Shiba Kaien",
        "quote": "The fight to protect life and the fight to protect honor——that's Captain Ukitake's policy. But you know, Kuchiki...I think that in the end, those both end up being the same thing. ...Heart."
    },
    {
        "anime": "Bleach",
        "character": "Kuchiki Byakuya",
        "quote": "Scatter, Senbonzakura."
    },
    {
        "anime": "Bleach",
        "character": "Kuchiki Byakuya",
        "quote": "Are you telling me to exploit an opening for the likes of you? Do not speak out of your league, boy."
    },
    {
        "anime": "Bleach",
        "character": "Urahara Kisuke",
        "quote": "[Singing to Yammy] Aizen-sama will get maaaad at youuuu!"
    },
    {
        "anime": "Bleach",
        "character": "Kurosaki Ichigo",
        "quote": "We can't waste time worrying about the what-if's. Rukia's execution date has been changed to noon tomorrow. So what? If the deadline has been changed to tomorrow... I'll just have to finish today!"
    },
    {
        "anime": "Bleach",
        "character": "Rukia Kuchiki",
        "quote": "I know the loneliness of being a prisoner. I know the joy you feel when your friends come to rescue you and the fear of them being injured and defeated."
    },
    {
        "anime": "Bleach",
        "character": "Kurosaki Isshin",
        "quote": "It's not anyone's fault that Masaki died. It's just that... the woman I fell in love with... was a woman who could die protecting her son. And don't forget. You are the guy... the woman I loved gave her life to protect."
    },
    {
        "anime": "Bleach",
        "character": "Abarai Renji",
        "quote": "The stray dog in me is dyed into my bones... All I do is howl at the moon, but I don't have the guts to bite..."
    },
    {
        "anime": "Bleach",
        "character": "Dordonii Alessandro Del Socacchio",
        "quote": "Don’t hesitate to cut the enemy. Don’t falter to finish them off. Much less heal their wounds. That’s unspeakable, nino. Leave the chocolate here. Become a demon, nino. As strong as a demon. As wicked as a demon. You have to learn that the only way to stand up against ruthlessness, is to become ruthless yourself."
    },
    {
        "anime": "Bleach",
        "character": "Kisuke Urahara",
        "quote": "Yes, we have no destiny. Only those swallowed up by ignorance and fear who take false steps, shall plunge us into the waters called “destiny”."
    },
    {
        "anime": "Bleach",
        "character": "Ulquiorra Schiffer",
        "quote": "[To Orihime] Am I frightening... woman?"
    },
    {
        "anime": "Bleach",
        "character": "Rukia Kuchiki",
        "quote": "I see. I feel a strong pulse."
    },
    {
        "anime": "Bleach",
        "character": "Ulquiorra Schiffer",
        "quote": "[To Orihime] You're just in time. Watch closely. This is the moment that the man you've put your hope in will lose his life."
    },
    {
        "anime": "Bleach",
        "character": "Kira Izuru",
        "quote": "You may be able to save us. If you stay and protect us. But what's good is that everyone else dies! Please go!! Captain Komamura!!!"
    },
    {
        "anime": "Bleach",
        "character": "Starrk",
        "quote": "How I envy the feeble and frail... If I were inept, I could simply blend in, not stand out, and get lost in the crowd. I yearned to be just another sheep... And if that was asking too much I'd settle for... walking among the lions."
    },
    {
        "anime": "Bleach",
        "character": "Aizen Sousuke",
        "quote": "Laws exist only for those who cannot live without clinging to them."
    },
    {
        "anime": "Bleach",
        "character": "Kurosaki Isshin",
        "quote": "I didn't hate it as much as I said. That hollow, that is. If there's anything that I've truly hated for 20 years without thinking twice... it'd have to be the fact that I failed to save Masaki on that night."
    },
    {
        "anime": "Bleach",
        "character": "Shiba Kaien",
        "quote": "Uncoil the seas and heavens, Nejibana!"
    },
    {
        "anime": "Bleach",
        "character": "Abarai Renji",
        "quote": "If you wanna talk to me, do it while I cut you to pieces. But, I'm not gonna hold back one bit! Bankai!"
    },
    {
        "anime": "Bleach",
        "character": "Tousen Kaname",
        "quote": "Justice without a great cause begets nothing more than slaughter. That same slaughter in a great cause...Is Justice."
    },
    {
        "anime": "Bleach",
        "character": "Komamura Sajin",
        "quote": "Back then. I felt a kernel of untruth in your words. You talked about \"The world she loves\" many times. But made not a single mention of \"The world I love\"."
    },
    {
        "anime": "Bleach",
        "character": "Ulquiorra Schiffer",
        "quote": "(To Ichigo Kurosaki) Do not allow yourself to be shaken. Do not weaken your stance. Open your senses. And do not let your guard down for an instant."
    },
    {
        "anime": "Bleach",
        "character": "Kurosaki Karin",
        "quote": "Regardless if you see them or not, if you don't believe, then it's like they never existed."
    },
    {
        "anime": "Bleach",
        "character": "Komamura Sajin",
        "quote": "I was glad you did not pretend to be a saint and claim to love the world despite everything. That is why I decided that I would be your true friend. I would accept your sorrow. And I would share my joy. If you strayed I would reprimand you. If you made mistakes, I would forgive you. And when you found yourself in trouble, I would be there for you. So that you who learn to hate the world, would come to love it once more."
    },
    {
        "anime": "Bleach",
        "character": "Kusajishi Yachiru",
        "quote": "[to Ichigo] Try to stay alive, okay? That way, you and Kenny can play again some day!"
    },
    {
        "anime": "Bleach",
        "character": "Tousen Kaname",
        "quote": "I told you before, Komamura. The only paths that I see with these eyes are the ones not dyed with blood. Those paths are the paths to justice. So whichever path I choose...Is justice."
    },
    {
        "anime": "Bleach",
        "character": "Aizen Sousuke",
        "quote": "Oh? I thought I severed your body from the waist-down, but...It seems the cut was too shallow."
    },
    {
        "anime": "Bleach",
        "character": "Kurosaki Ichigo",
        "quote": "If I'm protecting someone, I won't let her die, and if I'm attacking, I'll cut you."
    },
    {
        "anime": "Bleach",
        "character": "Shiba Kaien",
        "quote": "[possessed by a Hollow] Why do you keep calling my name so? Are you that worried about me? Are you that much in love with me, little girl? If you love me so much...I'll eat you first!"
    },
    {
        "anime": "Bleach",
        "character": "Kurosaki Ichigo",
        "quote": "The moment I came out of that hole was the moment your luck ran out!"
    },
    {
        "anime": "Bleach",
        "character": "Kuchiki Byakuya",
        "quote": "The arrogant one is you, Espada. But rest at ease. The reason for your loss is not due to that arrogance. It is simply due to a difference in power."
    },
    {
        "anime": "Bleach",
        "character": "Kuchiki Byakuya",
        "quote": "I don't remember saying that I would kill you because I'm a Soul Reaper. The reason I am killing you is simple. It's because you aimed your blade at my only pride."
    },
    {
        "anime": "Bleach",
        "character": "Zaraki Kenpachi",
        "quote": "Playing is more important. You can work any time."
    },
    {
        "anime": "Bleach",
        "character": "Uryuu Ishida",
        "quote": "Seele Schneider isn't a sword. [strings the weapon on his bow] A Quincy's only weapons...Are bows and arrows. [fires the Seele Schneider]"
    },
    {
        "anime": "Bleach",
        "character": "Kuchiki Byakuya",
        "quote": "The curtain that falls down at the end, shall be pulled down by the blade of my sword."
    },
    {
        "anime": "Bleach",
        "character": "Komamura Sajin",
        "quote": "You destroyed those Menos Grandes. That's enough for me! I have decided to fight by your side! I won't accept no as an answer, masked ones!"
    },
    {
        "anime": "Bleach",
        "character": "Ulquiorra Schiffer",
        "quote": "(To Ichigo Kurosaki before getting shot point-blank by his Cero) I see. So you show no mercy. Just like a true Hollow. I care not. Defeated by you as I stand, my existence holds no further meaning. Do it."
    },
    {
        "anime": "Bleach",
        "character": "Ulquiorra Schiffer",
        "quote": "If it is because of what you call a heart, then it is the heart that causes you humans pain. It is because of your heart that you will die."
    },
    {
        "anime": "Bleach",
        "character": "Tousen Kaname",
        "quote": "[to Komamura] Don't make me laugh. Aizen-sama has given me something far more powerful than a bankai."
    },
    {
        "anime": "Bleach",
        "character": "Urahara Kisuke",
        "quote": "[to Chad and Orihime] Your transformation is not a disease. You were just given the key to the door in front of you. There's no need to know the cause. No need for sorrow or sadness. What comes next is up to you. You can use your keys to open the door...or lock it tight. And if you do choose to open it... You can still decide not to pass through."
    },
    {
        "anime": "Bleach",
        "character": "Kurotsuchi Mayuri",
        "quote": "[upon arriving at Szayel Aporro Grantz's location] Arrancar, Arrancar, Arrancar... Espada! Hueco Mundo is quite the treasure trove."
    },
    {
        "anime": "Bleach",
        "character": "Ulquiorra Schiffer",
        "quote": "[To Orihime] Your heart? You humans say that word so lightly. As if it were something one can hold in the palm of one's hand. But my eye sees everything -- Nothing can escape it. What it doesn't see doesn't exist. That's how I've always fought. That's how I've always lived."
    },
    {
        "anime": "Bleach",
        "character": "Ulquiorra Schiffer",
        "quote": "Kurosaki Ichigo, you have no chance of defeating me. Even if you somehow manage to defeat me, there will be three more powerful than myself for you to fight. It doesn't matter if you stand up again a thousand times. The road to victory does not exist."
    },
    {
        "anime": "Bleach",
        "character": "Toushirou Hitsugaya",
        "quote": "Dummy. I'm not gonna dwell on what happened forever. All that junk... it's the furthest thing on my mind. You should especially quit worrying about it and get some more sleep. Hurry up and get rid of your Panda eyes, got it?"
    },
    {
        "anime": "Bleach",
        "character": "Kuchiki Byakuya",
        "quote": "Disappear. My sword does not exist to crush insects like you."
    },
    {
        "anime": "Bleach",
        "character": "Soi Fon",
        "quote": "I thought I told you. If you see your allies losing, that's your chance. Don't step between them. Take the enemy down from behind. And if the enemy's so strong, you can't even do that, then just watch your allies get killed. That's what it means to be Special Forces."
    },
    {
        "anime": "Bleach",
        "character": "Zangetsu",
        "quote": "Abandon your fear. Look forward. Move forward and never stop. You'll age if you pull back. You'll die if you hesitate."
    },
    {
        "anime": "Bleach",
        "character": "Matsumoto Rangiku",
        "quote": "Growl, Haineko!"
    },
    {
        "anime": "Bleach",
        "character": "Aizen Sousuke",
        "quote": "Admiration is the furthest thing from understanding."
    },
    {
        "anime": "Bleach",
        "character": "Yasutora Sado",
        "quote": "[in reply to Shunsui Kyōraku] It's true, I know nothing about her (Rukia). It might not be quite enough for me to risk my own life over. But...Ichigo wants to save her. That reason is enough for me."
    },
    {
        "anime": "Bleach",
        "character": "Shihouin Yoruichi",
        "quote": "No matter how many times I do this, it results in a wonderful reaction from you, Ichigo!"
    },
    {
        "anime": "Bleach",
        "character": "Ichimaru Gin",
        "quote": "It's easier to crush a dream than realize one. Forming a bond is infinitely more difficult than breaking one."
    },
    {
        "anime": "Bleach",
        "character": "Ichimaru Gin",
        "quote": "Oops. They found us."
    },
    {
        "anime": "Bleach",
        "character": "Kurosaki Ichigo",
        "quote": "How did I pass? She beat me like I owed her money."
    },
    {
        "anime": "Bleach",
        "character": "Hollow Ichigo",
        "quote": "You can't spell \"slaughter\" without \"laughter.\""
    },
    {
        "anime": "Bleach",
        "character": "Zangetsu",
        "quote": "Though you fight a fierce battle on the outside, your inner world trembles not the slightest."
    },
    {
        "anime": "Bleach",
        "character": "Uryuu Ishida",
        "quote": "The right to choose life or death lies with the victor. And the victor of this battle is me."
    },
    {
        "anime": "Bleach",
        "character": "Madarame Ikkaku",
        "quote": "Awww maaan, and I really didn't feel like using it this early either. Better watch closely, and make sure you don't tell a soul! Bankai!!"
    },
    {
        "anime": "Bleach",
        "character": "Ulquiorra Schiffer",
        "quote": "If there is such a thing like happiness in this world, it should resemble the endless nothingness. Nihility is having nothing and having nothing to lose. If that isn't happiness... then what is?"
    },
    {
        "anime": "Bleach",
        "character": "Shunsui Kyōraku",
        "quote": "Do we really have to fight, Yama-jii?"
    },
    {
        "anime": "Bleach",
        "character": "Ukitake Jyuushirou",
        "quote": "Friends are a good thing, even if they tread a different path."
    },
    {
        "anime": "Bleach",
        "character": "Shunsui Kyōraku",
        "quote": "Nanao-chan is last place!"
    },
    {
        "anime": "Bleach",
        "character": "Kariya Jin",
        "quote": "Let me tell you the truth. The truth behind fighting. Fighting continues forever. After you've defeated one person, someone stronger appears. If you manage to defeat him, then an even stronger person comes along. If you don't have the resolve to endure that eternal struggle, then eventually your confidence will erode. But it doesn't end there! The battle will continue elsewhere, fought by others. It's an endless cycle! And it doesn't end with a person's death. The cycle will continue! As long as people and their souls exist, there will be disputes and those disputes will lead to fights. And those fights will continue without limit, for all eternity."
    },
    {
        "anime": "Bleach",
        "character": "Kuchiki Byakuya",
        "quote": "Put away your sword and you shall live...unless you're still dreaming about defeating me. Did you forget, or did it just never occur to you...that I have Bankai as well?"
    },
    {
        "anime": "Bleach",
        "character": "Matsumoto Rangiku",
        "quote": "I don't know if you noticed, but you just called him \"Captain.\""
    },
    {
        "anime": "Bleach",
        "character": "Tousen Kaname",
        "quote": "[to Kenpachi Zaraki, after Tosen's senses-robbing Bankai still does not discourage the Eleventh Division Captain from fighting] I see. It's understandable. You are a demon. You belong in the darkness. So of course you do not fear it."
    },
    {
        "anime": "Bleach",
        "character": "Inoue Orihime",
        "quote": "Kurosaki-kun... I'm weak, so it's always like I turn back to look to you for help. But now I won't turn back and I'll go forward. The next time we meet I won't look to you for help, Kurosaki-kun, I'll be able to fight on my own."
    },
    {
        "anime": "Bleach",
        "character": "Rukia Kuchiki",
        "quote": "They say the tongue is the root of all misfortune."
    },
    {
        "anime": "Bleach",
        "character": "Shunsui Kyōraku",
        "quote": "Cute, cute Nanao-chaaaan. Lovely, lovely Nanao -- AHHHHHHH!!!!"
    },
    {
        "anime": "Bleach",
        "character": "Aizen Sousuke",
        "quote": "I never ask them to trust me at all. I told them to come with me but I never told them to trust me. And I always tell them not to trust anyone, including myself. But sadly, there are not many strong enough to do that."
    },
    {
        "anime": "Bleach",
        "character": "Urahara Kisuke",
        "quote": "[Sees Yoruichi in cat form] Yes! It's Yoruichi! You've come back! Ha ha ha!! [Picks her up] Come here you little devil, let me take a look at you! You're my fuzzy little troublemaker, yes you are! Now who's your daddy? Hmm?"
    },
    {
        "anime": "Bleach",
        "character": "Abarai Renji",
        "quote": "Don't just blame yourself. You're not tough enough to withstand everything. Split the load, to my shoulders, and to Ichigo's. Just stack it little by little. That's why we've become stronger. Believe in him, Rukia."
    },
    {
        "anime": "Bleach",
        "character": "Madarame Ikkaku",
        "quote": "No man's life is worth more than another! If you're gonna put your life on the line, you do it as equals! I don't care if you're brothers, or master and apprentice, or whatever! You should only die for a guy who'd die for you! There's nothing honorable about throwing your life away as though it's nothing! That's just showing off like a kid."
    },
    {
        "anime": "Bleach",
        "character": "Soi Fon",
        "quote": "You know the power of my zanpakuto, Suzumebachi. If someone gets hit twice in the same spot... They die!"
    },
    {
        "anime": "Bleach",
        "character": "Zangetsu",
        "quote": "To fight...Or to live...Choose."
    },
    {
        "anime": "Bleach",
        "character": "Zangetsu",
        "quote": "*referring to Ichigo* I see. So I still haven't reached you..."
    },
    {
        "anime": "Bleach",
        "character": "Soi Fon",
        "quote": "Showing your back in a battle? You've become a fool Yoruichi!"
    },
    {
        "anime": "Bleach",
        "character": "Kuchiki Byakuya",
        "quote": "You and I...our levels are as distant as the earth from the heavens. ...Must I spell it out for you? I have discarded my left arm, discarded my left leg, and yet even then I have not nearly lowered myself to your level."
    },
    {
        "anime": "Bleach",
        "character": "Aizen Sousuke",
        "quote": "A victor must speak not of the current state of the world, but of how it should rightfully be."
    },
    {
        "anime": "Bleach",
        "character": "Ulquiorra Schiffer",
        "quote": "It seems I have overestimated you quite a bit. Your evolution did not even satisfy my expectations. This is the end."
    },
    {
        "anime": "Bleach",
        "character": "Shiba Kaien",
        "quote": "Every time you and I interact...a bit of \"heart\" is born between us. Heart isn't something inside you. But whenever you think, whenever you remember someone, that's when heart is born. I mean, if you were the only one alive in the whole world, heart wouldn't exist, now would it?"
    },
    {
        "anime": "Bleach",
        "character": "Uryuu Ishida",
        "quote": "I am calm. That's why I can fight you!"
    },
    {
        "anime": "Bleach",
        "character": "Aizen Sousuke",
        "quote": "[To Orihime, after she had being taken from Ichigo once again] A girl like you should smile more often. Overcast skies blot out the sun, and that always brings people's spirits down. So why not let the sun shine...For just a while longer?"
    },
    {
        "anime": "Bleach",
        "character": "Shiba Kaien",
        "quote": "Whenever you fight from this point on, there is one thing you must never do. Which is...to die alone."
    },
    {
        "anime": "Bleach",
        "character": "Aizen Sousuke",
        "quote": "Ichigo Kurosaki, all of the battles you've fought, were all part of my plan."
    },
    {
        "anime": "Bleach",
        "character": "Ulquiorra Schiffer",
        "quote": "[To Orihime, when she refuses to eat] Shall I force it down your throat? Or would you rather be strapped down and given IV's?"
    },
    {
        "anime": "Bleach",
        "character": "Zaraki Kenpachi",
        "quote": "It's been so long that I forgot the pain of not having a name. Everyone had a name that friends use to call them, but I didn't. That pain."
    },
    {
        "anime": "Bleach",
        "character": "Toushirou Hitsugaya",
        "quote": "Don't come back... \"Bed-wetter\" Momo."
    },
    {
        "anime": "Bleach",
        "character": "Tousen Kaname",
        "quote": "[after Hisagi thanks him] Aren't you clever? Is that supposed to be sarcastic?"
    },
    {
        "anime": "Bleach",
        "character": "Tousen Kaname",
        "quote": "If it's not enough to believe in justice, then I will become justice. I will seek out all evil in this world and wipe them out like the clouds in the sky. I swear I will...For justice."
    },
    {
        "anime": "Bleach",
        "character": "Madarame Ikkaku",
        "quote": "You can't carry me AND dodge at the same time, Tetsuzaemon!"
    },
    {
        "anime": "Bleach",
        "character": "Kurotsuchi Mayuri",
        "quote": "Killing you now will be as easy as strangling a baby."
    },
    {
        "anime": "Bleach",
        "character": "Abarai Renji",
        "quote": "I already told you...you can't kill me with that sword anymore!"
    },
    {
        "anime": "Bleach",
        "character": "Kurotsuchi Mayuri",
        "quote": "A grenade that's thrown should not come back."
    },
    {
        "anime": "Bleach",
        "character": "Shihouin Yoruichi",
        "quote": "[thinking after Soifon asks why she didn't take her with her] You've gotten stronger since the last time we were together, Soifon."
    },
    {
        "anime": "Bleach",
        "character": "Kuchiki Byakuya",
        "quote": "Let me tell you about the difference between you and me. It's like the story of the monkey trying to capture the moon. However close he thinks he is to the moon, it's still just the reflection of the moon in the middle of the lake. No matter how he struggles to capture that \"moon\", he inevitably sinks to the bottom of that lake to no avail. You will never reach me."
    },
    {
        "anime": "Bleach",
        "character": "Inoue Orihime",
        "quote": "We don't look any different from those shinigami. We just dress diferently."
    },
    {
        "anime": "Bleach",
        "character": "Ulquiorra Schiffer",
        "quote": "We are nothingness. Our head is a void. And without anything around us, we are nothing. We become what we perceive."
    },
    {
        "anime": "Bleach",
        "character": "Kuchiki Byakuya",
        "quote": "No choice, then. Before you become intoxicated by your own power, I shall show you a decisive power gap that you could not overcome in a millennium of struggle."
    },
    {
        "anime": "Bleach",
        "character": "Ulquiorra Schiffer",
        "quote": "Those who know despair, once knew hope. Those who know loss, once knew love."
    },
    {
        "anime": "Bleach",
        "character": "Toushirou Hitsugaya",
        "quote": "I didn't come here to fight! I came here to hack at you violently!"
    },
    {
        "anime": "Bleach",
        "character": "Aizen Sousuke",
        "quote": "Yhwach. You desired a world... Where fear would no longer be a burden. But... In a world without fear of death... People will never attain the hope that is to be found from casting their fears aside and preserving through them. While it is true that people can continue to press forward through the simple act of living... That is no way comparable to marching forward in the face of death, while doing their damndest to keep it at bay. That is why... That is why people have given that very march a unique and special name. \"COURAGE.\""
    },
    {
        "anime": "Bleach",
        "character": "Soi Fon",
        "quote": "I'm inadequate in everything."
    },
    {
        "anime": "Bleach",
        "character": "Shihouin Yoruichi",
        "quote": "Kisuke and I used to play here when we were kids. We modeled the one under his shop after this one. It was our own secret playground."
    },
    {
        "anime": "Bleach",
        "character": "Shihouin Yoruichi",
        "quote": "You shy, little boy."
    },
    {
        "anime": "Bleach",
        "character": "Kurosaki Isshin",
        "quote": "[to Yuzu] Ah! It's okay, Yuzu, don't cry! Daddy will show you something really hilarious!"
    },
    {
        "anime": "Bleach",
        "character": "Zangetsu",
        "quote": "Ichigo... I hate the rain. Rain falls in this world, too. When your heart is in chaos, this sky becomes clouded. When you are sad, rain falls so terribly easy. Can you understand...the horrible feeling of being pelted by rain when you're all alone in this solitary world? If only to stop that rain, I shall lend you any strength. If you trust in me, I won't let a single drop of rain fall from that sky. Ichigo, trust me...you are not fighting alone."
    },
    {
        "anime": "Bleach",
        "character": "Yasutora Sado",
        "quote": "I don't believe that an absolute power really exists in any world. Power is unstable. It changes constantly. Small differences will always appear, as one has between you and I. So the one who widens that gap will be the winner!"
    },
    {
        "anime": "Bleach",
        "character": "Urahara Kisuke",
        "quote": "Noooo, there's no way I, a mere handsome and sexy shopkeeper, could possibly have bankai!"
    },
    {
        "anime": "Bleach",
        "character": "Ichimaru Gin",
        "quote": "*to Ichigo* I thought you were interesting before, but now you're just a creepy kid."
    },
    {
        "anime": "Bleach",
        "character": "Riruka Dokugamine",
        "quote": "Survival of the fittest' is just a pretty lie that they tell you. A lie to make weak people believe that if they try their best, they can come out on top. Truth is, it isn't the weak that get eaten. It's not about strength, it's about numbers. The ones who stand at the top of the food chain are the brainless dolts. The loudmouths. Because there are so, so many of them. You know it's true. Everybody does. You all just turn a blind eye and pretend not to notice."
    },
    {
        "anime": "Bleach",
        "character": "Kurosaki Ichigo",
        "quote": "*To Kuchiki Rukia* Are you any different!? You sacrificed yourself to save me that time!! At that time were you thinking about complicated stuff like \"this is my Shinigami duty\"!? That's not what sacrificing yourself is! At the very least... I'm different! I haven't accepted any commitment. If things get bad I might run away... since I'm not a good enough person to be able to sacrifice my life for total strangers. But unfortunately I'm also not trash that can live happily without paying back his debts!"
    },
    {
        "anime": "Bleach",
        "character": "Kurosaki Ichigo",
        "quote": "If fate is a millstone, then we are the grist. There is nothing we can do. So I wish for strength. If I cannot protect them from the wheel, then give me a strong blade, and enough strength... to shatter fate."
    },
    {
        "anime": "Bleach",
        "character": "Ulquiorra Schiffer",
        "quote": "Therefore let me inform you...All of your dreams are to be thrown away."
    },
    {
        "anime": "Bleach",
        "character": "Ichimaru Gin",
        "quote": "[Referring to Tosen] He's such a boy scout, wouldn't you agree?"
    },
    {
        "anime": "Bleach",
        "character": "Madarame Ikkaku",
        "quote": "I got no intentions of becoming a captain. Becoming a captain would mean that I can't fight under Captain Zaraki. If your wish is to surpass Kuchiki Byakuya... then I just have one wish: to fight and die under that man's command. That's all."
    },
    {
        "anime": "Bleach",
        "character": "Toushirou Hitsugaya",
        "quote": "We are all like fireworks. We climb, shine, and always go our separate ways and become further apart. But even if that time comes, let's not disappear like a firework. Let's continue to shine... Forever."
    },
    {
        "anime": "Bleach",
        "character": "Aizen Sousuke",
        "quote": "[To Barragan, before he was recruited by Aizen] Isn't it ironic, king of Hueco Mundo? Dressed in black and poised to attack, you look just like a shinigami."
    },
    {
        "anime": "Bleach",
        "character": "Zaraki Kenpachi",
        "quote": "Don't just accept loss or defeat! Accept it after you're dead. If you lose without dying... it means that luck is on your side. If that happens - focus on surviving! Survive and Kill the one who couldn't kill YOU!"
    },
    {
        "anime": "Bleach",
        "character": "Kuchiki Byakuya",
        "quote": "*to Ichigo, after he released his bankai for the first time* What is that? Are you saying that this small thing is a bankai? Isn't it just the sealed form of your zanpakutō? I see. First the execution, and now Bankai. I can see that you enjoy treading on our pride. Very well, then. I will carve into your body...The punishment for injuring our pride!"
    },
    {
        "anime": "Bleach",
        "character": "Shihouin Yoruichi",
        "quote": "Can't you tell, Aizen? You no longer have a place to run away to."
    },
    {
        "anime": "Bleach",
        "character": "Grimmjow Jeagerjaques",
        "quote": "[about Ulquiorra Cifer, after he takes out Ichigo] I'll teach him what happens when you steal someone else's prey."
    },
    {
        "anime": "Bleach",
        "character": "Zaraki Kenpachi",
        "quote": "It isn't even interesting fighting against someone who doesn't have their own goals."
    },
    {
        "anime": "Bleach",
        "character": "Yasutora Sado",
        "quote": "The thing that we call power is dynamic, it keeps on changing."
    },
    {
        "anime": "Bleach",
        "character": "Kurosaki Isshin",
        "quote": "GOOD MOOOORNING ICHIGOOOOOO!!!!"
    },
    {
        "anime": "Bleach",
        "character": "Toushirou Hitsugaya",
        "quote": "Stand back? [To Kira after Gin asked him to stand back] No, Kira...Run. Run until you're out of my sight, and keep running. Otherwise...I can't guarantee you won't get dragged into this and be killed."
    },
    {
        "anime": "Bleach",
        "character": "Kuchiki Byakuya",
        "quote": "Well done. That time, your fang definitely touched me."
    },
    {
        "anime": "Bleach",
        "character": "Soi Fon",
        "quote": "Things like protecting the world are no more than moral reasons that sound good."
    },
    {
        "anime": "Bleach",
        "character": "Inoue Orihime",
        "quote": "It's just that... It's just that not being able to fight with everyone makes me feel lonely...!! But what would make me feel worse than being lonely is getting in everyone's way... that would make me feel worse!! If it means getting in the way of Kurosaki-kun and everyone... then I would rather be lonely, very lonely."
    },
    {
        "anime": "Bleach",
        "character": "Inoue Orihime",
        "quote": "Sadistic? I don't mind you calling me that. If you don't want to get hurt, don't attack me when I say not to."
    },
    {
        "anime": "Bleach",
        "character": "Kuchiki Byakuya",
        "quote": "Exactly when did I say that I do this because I am a shinigami? My killing you is no other reason than the fact that you... Pointed your blade [view shifts to Rukia] at my pride."
    },
    {
        "anime": "Bleach",
        "character": "Yasutora Sado",
        "quote": "Abuelo... That means grandpa."
    },
    {
        "anime": "Bleach",
        "character": "Ulquiorra Schiffer",
        "quote": "Kurosaki Ichigo, those are the words of someone who does not know true despair. So I will show you. This is what true despair looks like."
    },
    {
        "anime": "Bleach",
        "character": "Inoue Orihime",
        "quote": "I'm a terrible person, aren't I? \"If only Kurosaki-kun would cheer up, I'd be happy.\" At least, I thought that was how I felt. Then Kuchiki-san came back and cheered Kurosaki-kun up. I should have been really happy, but... but... [starts to cry] but instead I'm jealous of Kuchiki-san!"
    },
    {
        "anime": "Bleach",
        "character": "Don Kanonji",
        "quote": "Run? Is that how you speak to a hero? How little you understand. Allow me to educate you. If a hero were to run from battle... the children could no longer call him a hero."
    },
    {
        "anime": "Bleach",
        "character": "Matsumoto Rangiku",
        "quote": "I hate talkative guys... They gross me out."
    },
    {
        "anime": "Bleach",
        "character": "Ayasegawa Yumichika",
        "quote": "Who are you again? Sorry, I have a bad memory for ugly faces."
    },
    {
        "anime": "Bleach",
        "character": "Komamura Sajin",
        "quote": "[thinking at the grave of Tosen's friend] O' anonymous friend of Tousen... If you had been there...What would you have said to stop him?"
    },
    {
        "anime": "Bleach",
        "character": "Ukitake Jyuushirou",
        "quote": "If you save Kaien, then what becomes of his pride? If you go to his aid now, his life will be saved. But... at the same time, it would end up killing his pride for all eternity."
    },
    {
        "anime": "Bleach",
        "character": "Kurosaki Isshin",
        "quote": "It's one of the basics... So I will teach you. A shinigami at the rank of Captain can control the size of his zanpakuto got it? Otherwise everyone'd carry around ginormous swords... just like you. Remember this well. You can't fathom the power of your rival simply from the size of his zanpakuto. You shouldn't give lectures about Shinigami until you understand that."
    },
    {
        "anime": "Bleach",
        "character": "Kurotsuchi Mayuri",
        "quote": "Do you know what a scientist fears most in this world above all else? It's oblivion, my friend. A scientist measures our lives in the ways we develop and expand our knowledge through myriad variations. Nothing can take its place. It's our very soul. I have done the worst thing one scientist can do to another: I have altered your thought process. When my drug takes effect, you will find your mind has lost the ability to think."
    },
    {
        "anime": "Bleach",
        "character": "Kurosaki Isshin",
        "quote": "Live well, Ichigo. Live well, age well, go bald well, and die after me. And... if you can, die smiling."
    },
    {
        "anime": "Bleach",
        "character": "Urahara Kisuke",
        "quote": "Awaken, Benihime."
    },
    {
        "anime": "Bleach",
        "character": "Kusajishi Yachiru",
        "quote": "Someone get this creature off meeeeeee!"
    },
    {
        "anime": "Bleach",
        "character": "Tousen Kaname",
        "quote": "I knew it would. Someday we would cross swords and one of us will die."
    },
    {
        "anime": "Bleach",
        "character": "Kuchiki Byakuya",
        "quote": "The curtain that falls at the end...shall be pulled down by the blade of my sword."
    },
    {
        "anime": "Bleach",
        "character": "Komamura Sajin",
        "quote": "[to Choe Neng Poww, as the giant Arrancar charges a Cero after making a comment on Komamura's strength] I see...Then I shall stop that yawn in its tracks. Bankai."
    },
    {
        "anime": "Bleach",
        "character": "Pesche Guatiche",
        "quote": "You're proud of your white clothes?.. It sounds like a laundry detergent commercial."
    },
    {
        "anime": "Bleach",
        "character": "Urahara Kisuke",
        "quote": "Lately, I've been looking at these two guys only. As expected, I see flowers when there are women in the workplace... the atmosphere!"
    },
    {
        "anime": "Bleach",
        "character": "Ulquiorra Schiffer",
        "quote": "Kill me. Make it quick. I no longer have the strength left in me to even walk. If you do not cut me down now, then this will go unsettled for eternity."
    },
    {
        "anime": "Bleach",
        "character": "Rukia Kuchiki",
        "quote": "Even if no one in the world believes you, stick out your chest and scream in defiance."
    },
    {
        "anime": "Bleach",
        "character": "Kuchiki Byakuya",
        "quote": "\"Control\"... you say? When you stand before me... that word holds no meaning. Bankai. Senbonzakura Kageyoshi."
    },
    {
        "anime": "Bleach",
        "character": "Grimmjow Jeagerjaques",
        "quote": "[to Ichigo] You're a Soul Reaper and I'm a Hollow. Whichever side loses will be massacred! It's been that way for over a thousand years! Who needs any more reason than that?! Now bring it! The last man standing gets to go home alive! That's all there is to it!"
    },
    {
        "anime": "Bleach",
        "character": "Toushirou Hitsugaya",
        "quote": "No, not yet, now that you've made me this serious. Regret as much as you damn well want!!"
    },
    {
        "anime": "Bleach",
        "character": "Ichimaru Gin",
        "quote": "Are you afraid? You don’t want to die, do you? Not just Abarai, if anyone… acts upon the thought of not wanting you to die, you will suddenly begin to fear your impending death, right?"
    },
    {
        "anime": "Bleach",
        "character": "Tousen Kaname",
        "quote": "[to Kenpachi Zaraki] I did not say that I hate you. What I mean to say is that you are unforgivable!!"
    },
    {
        "anime": "Bleach",
        "character": "Toushirou Hitsugaya",
        "quote": "I will protect Hinamori."
    },
    {
        "anime": "Bleach",
        "character": "Urahara Kisuke",
        "quote": "A warrior who has lost his ability to fight is only going to be in the way."
    },
    {
        "anime": "Bleach",
        "character": "Shiba Kaien",
        "quote": "[when Rukia asks why she is in the Gotei 13] What the hell?! That's so obvious! To \"fight\" and to \"protect\"!"
    },
    {
        "anime": "Bleach",
        "character": "Soi Fon",
        "quote": "I'll show you a real assassination. No... Maybe you won't even be able to see it."
    },
    {
        "anime": "Bleach",
        "character": "Aizen Sousuke",
        "quote": "Fear is necessary for evolution. The fear that could be destroyed at any moment."
    },
    {
        "anime": "Bleach",
        "character": "Zaraki Kenpachi",
        "quote": "Loyalty to someone is different from depending on them."
    },
    {
        "anime": "Bleach",
        "character": "Kuchiki Byakuya",
        "quote": "I... Despise the way you fight. Without ever lifting your own hand... To steal bonds of camraderie and torture opponents is the height of cowardice. It is a lack of shame deserving of death. I am here. Strike me down. I shall kill you and cast you aside... Before you finish swinging your blade."
    },
    {
        "anime": "Bleach",
        "character": "Kira Izuru",
        "quote": "A true warrior would never beg someone for his life."
    },
    {
        "anime": "Bleach",
        "character": "Ukitake Jyuushirou",
        "quote": "If you were in this situation, what would you have done? You would run after Byakuya...And then kick him in the butt, right? No matter how one captain complains, the Central Government won't change their decision for one person. But if it was you, you would still run around appealing to save Kuchiki...No. You would probably do something completely different. You always chose the path that lead to the most danger. Am I right...Kaien?"
    },
    {
        "anime": "Bleach",
        "character": "Shunsui Kyōraku",
        "quote": "Flowers are disturbed, god of flowers weeps, winds of Heaven are disturbed, demon of Heaven laughs. Katen Kyōkotsu!"
    },
    {
        "anime": "Bleach",
        "character": "Aizen Sousuke",
        "quote": "We think the flower on the precipice is beautiful, because our fear makes our feet stop at its edge, instead of stepping forward into the sky, like that flower."
    },
    {
        "anime": "Bleach",
        "character": "Toushirou Hitsugaya",
        "quote": "[to Gin Ichimaru] If you make Hinamori shed even one drop of blood, I'll kill you."
    },
    {
        "anime": "Bleach",
        "character": "Rukia Kuchiki",
        "quote": "[holds up juice box] How do you drink from this?"
    },
    {
        "anime": "Bleach",
        "character": "Shihouin Yoruichi",
        "quote": "In three days, I will make this boy stronger than you."
    },
    {
        "anime": "Bleach",
        "character": "Toushirou Hitsugaya",
        "quote": "Sit upon the frozen heavens! Hyōrinmaru!!"
    },
    {
        "anime": "Bleach",
        "character": "Ganju Shiba",
        "quote": "There ain't a single coward who'd turn tail and run from just that! Not among the men of the Shiba clan!"
    },
    {
        "anime": "Bleach",
        "character": "Abarai Renji",
        "quote": "A man who raises his hands on a woman is trash. If I have to become trash in order to survive... It'll be just like dying."
    },
    {
        "anime": "Bleach",
        "character": "Kajoumaru Hidetomo",
        "quote": "If one side was just, it would be called a defense or a suppression. But this is war. And wars happen because both sides are just."
    },
    {
        "anime": "Bleach",
        "character": "Ukitake Jyuushirou",
        "quote": "There are two kinds of fights. As long as we place ourselves in battle, we must always know the difference, a fight to defend life or a fight to defend pride."
    },
    {
        "anime": "Bleach",
        "character": "Kurosaki Ichigo",
        "quote": "She beat me like I owed her money."
    },
    {
        "anime": "Bleach",
        "character": "Zaraki Kenpachi",
        "quote": "Don’t be so stuck-up. Just enjoy this! Killing and being killed. They are just a way to pass time."
    },
    {
        "anime": "Bleach",
        "character": "Kurosaki Ichigo",
        "quote": "In my mind this jacked-up sideways ridiculousness is the normal state?"
    },
    {
        "anime": "Bleach",
        "character": "Soi Fon",
        "quote": "Why didn't you take me with you!? Yoruichi?"
    },
    {
        "anime": "Bleach",
        "character": "Urahara Kisuke",
        "quote": "[To Yoruichi] It's alright! Kurosaki-san's potential is greater than mine!"
    },
    {
        "anime": "Bleach",
        "character": "Kurotsuchi Mayuri",
        "quote": "[to Szayel Aporro Grantz] Immaculate being... Was it? In this secular existence, perfection is an illusion, regardless of those who utter the contrary. This is the reality. Common man seeks it out, they strive to achieve it, as if it were some tangible thing... But... The fact of the matter is, perfection is a hollow shell. It is devoid of any substance. I spit on perfection. Perfection, after all, implies you've reached the summit. No trial and error, no ability to conceptualize. An omniscient being would have no need for such superfluous things... Am I making myself clear? For people who dabble in the sciences, such as ourselves, perfection would make us obsolete. Many magnificent things have been, and will continue to come into existence... And yet every last one of them will fall short of perfection's finish. Our function as men of science relies on their many shortcomings. Then, and only then, can we apply the fruits of our labor. To put it simply... As soon as you began spouting that nonsense about being an immaculate being... your fate was sealed. How dare you call yourself a man of science?"
    },
    {
        "anime": "Bleach",
        "character": "Kuchiki Byakuya",
        "quote": "No matter how strong a defense, a stronger offense will always shatter it."
    },
    {
        "anime": "Bleach",
        "character": "Inoue Orihime",
        "quote": "If I were the rain, that binds together the heavens and the earth, whom in all eternity will never mingle, would I be able to bind two hearts together?"
    },
    {
        "anime": "Bleach",
        "character": "Kurotsuchi Mayuri",
        "quote": "There is no such thing as perfect in this world. That may sound cliche, but it’s the truth. The average person admires perfection and seeks to obtain it. But what’s the point of achieving perfection? There is none. Nothing. Not a single thing. I spit on perfection! If something is perfect, then there is nothing left. There is no room for imagination. No place left for that person to gain additional knowledge or abilities. Do you know what that means? For scientists such as us, perfection only brings despair. It is our job to create things more wonderful than anything before them, but never to obtain perfection. A scientist must be a person who finds ecstasy while suffering from that antinomy."
    },
    {
        "anime": "Bleach",
        "character": "Kuchiki Byakuya",
        "quote": "Your blade will never be able to touch me. Ever."
    },
    {
        "anime": "Bleach",
        "character": "Kurosaki Ichigo",
        "quote": "[After getting hit by Yammy Llargo's Bala] You mean do I have a defence? Truth is, I’ve never really had any plans against any attacks. I just knew I had to win so I did. That’s my plan. I don’t care if you’re higher ranked than the other Espadas' were, to me it’s all the same. I’ve gotta defeat you so I’ll find a way to do it. Simple."
    },
    {
        "anime": "Bleach",
        "character": "Uryuu Ishida",
        "quote": "[to an arrogant projectile-specialist Shinigami] Apparently, on this side, \"ultimate master\" means a windbag with diarrhea of the mouth."
    },
    {
        "anime": "Bleach",
        "character": "Komamura Sajin",
        "quote": "Don't retreat, Tetsuzaemon. No matter what. You stand firm right behind me!"
    },
    {
        "anime": "Bleach",
        "character": "Ulquiorra Schiffer",
        "quote": "[To Yammy] They're all trash...kill them all."
    },
    {
        "anime": "Bleach",
        "character": "Komamura Sajin",
        "quote": "You are right. I have not yet introduced myself. I am Captain of the Seventh Division Komamura Sajin. And though it shames me, I am just as you say -- A meager worm of a man."
    },
    {
        "anime": "Bleach",
        "character": "Abarai Renji",
        "quote": "Howl, Zabimaru."
    },
    {
        "anime": "Bleach",
        "character": "Kurotsuchi Mayuri",
        "quote": "[to Nemu about Uryuu. Nemu is currently attempting to restrain Uryuu so Mayruri can heal him, but she is unknowingly smothering him with her breasts] Yes, Nemu. Just smother him with those things. Worst case, he dies happy."
    },
    {
        "anime": "Bleach",
        "character": "Ichimaru Gin",
        "quote": "[Talking about Hueco Mundo] There isn't even water! Huh? Then how'd we have tea earlier?"
    },
    {
        "anime": "Bleach",
        "character": "Uryuu Ishida",
        "quote": "[lying about coming to save Rukia] Just passing by. No big deal.... Well, if you must know, I felt a sudden urge to go to Sunflower Seams, that 24-hour dressmaking shop. There's a branch near here. That's where I was headed at this late hour. I certainly didn't bring this bag with me just so I would have an excuse for suddenly leaving the house because I sensed the spirit energy of a shinigami, all right?"
    },
    {
        "anime": "Bleach",
        "character": "Abarai Renji",
        "quote": "I shall light a fire upon the fang that falls short, so that I needn't see that star...So that it shall not tear this throat of mine."
    },
    {
        "anime": "Bleach",
        "character": "Ginjo Kugo",
        "quote": "Time will try to constantly try to catch up with you. And with a roar, it will overcome you. Do not look ahead. Hope only lies within the unforeseeable current that will close in from behind."
    },
    {
        "anime": "Bleach",
        "character": "Kurosaki Ichigo",
        "quote": "I'm not fighting because I want to win. I'm fighting because I have to win."
    },
    {
        "anime": "Bleach",
        "character": "Kurosaki Ichigo",
        "quote": "Dammit, I'll show you who's more skilled with his language skills!"
    },
    {
        "anime": "Bleach",
        "character": "Yasutora Sado",
        "quote": "I can't deny, I don't know very much about Rukia. That's not the point, I might not risk my life for her, but Ichigo wants to save her life and that's all I need to know. What may seem like an unworthy cause to you is more than enough reason for me."
    },
    {
        "anime": "Bleach",
        "character": "Aizen Sousuke",
        "quote": "I had no intention of deceiving anyone. It's just that none of you could understand...My true self."
    },
    {
        "anime": "Bleach",
        "character": "Aizen Sousuke",
        "quote": "[To Hitsugaya, after stabbing Hinamori] Aww...You found her. Sorry, I didn't want you to find out this way...No. I should have chopped her into little pieces and hidden them away where you would never find them."
    },
    {
        "anime": "Bleach",
        "character": "Aizen Sousuke",
        "quote": "All creatures want to believe in something bigger than themselves. They cannot live without blind obedience. And to escape the pressure of that trust, those in whom faith is placed in turn look for someone higher than themselves. And then those people in turn look for someone even stronger. That is how all Kings are born. That is how all Gods are born."
    },
    {
        "anime": "Bleach",
        "character": "Urahara Kisuke",
        "quote": "Oh, it IS a chore. Risking your life and keeping busy are all the same!"
    },
    {
        "anime": "Bleach",
        "character": "Don Kanonji",
        "quote": "Every week, when it is time, they stick to the TV. They watch my actions in the comfort of their families after dinner. Children watch my actions and their hearts leap. They see me stand up to evil spirits and... they know what courage is! Do you understand, boy? With them watching, I can't run away from the enemy"
    },
    {
        "anime": "Bleach",
        "character": "Abarai Renji",
        "quote": "I've always been afraid...Always been pretending to follow you closely, always pretending to sharpen my fangs, when the truth is...I'm scared to death just treading on your shadow."
    },
    {
        "anime": "Bleach",
        "character": "Hollow Ichigo",
        "quote": "I'm going to keep getting closer and closer to you. And not just day after day, oh no. It's going to happen much faster than that! See I'm already closer to you than I was a moment ago. And I'll keep getting closer and closer to you, until I swallow you up and then, you'll disappear. Things are not turning out well for you at all, are they? (laughs) See you around."
    },
    {
        "anime": "Bleach",
        "character": "Ulquiorra Schiffer",
        "quote": "[To Ichigo] So you can withstand my Cero even without your mask... You've gotten stronger. Is it because you defeated Grimmjow? Or...Is it because of her? [Motions to Inoue] Or maybe because of your friends, still fighting down below. That girl is already one of us. Even if you manage to rescue her, that won't change. Rescuing her...Is meaningless."
    },
    {
        "anime": "Bleach",
        "character": "Shihouin Yoruichi",
        "quote": "Do you remember the first time you walked? No. So you weren't conscious of it. Then why did you walk? Everyone was born knowing how to walk. It's called instinct. That's what this boy reminds me of. He knows he can achieve bankai, so he continues."
    },
    {
        "anime": "Bleach",
        "character": "Kira Izuru",
        "quote": "Raise your head, Wabisuke."
    },
    {
        "anime": "Bleach",
        "character": "Uryuu Ishida",
        "quote": "[to Yammy Rialgo, as the Espada grips the edge of a hole in the floor] Mala Suerte. I pity you. [shoots the floor just before Yammy's hand, causing him to fall] Oh, and I broke the pillars on every floor on the way up. So, you'll probably fall all the way to the bottom."
    },
    {
        "anime": "Bleach",
        "character": "Urahara Kisuke",
        "quote": "I'll drive you into a corner and make you remember that attack."
    },
    {
        "anime": "Bleach",
        "character": "Ichimaru Gin",
        "quote": "A gatekeeper ain't supposed to open gates."
    },
    {
        "anime": "Bleach",
        "character": "Kira Izuru",
        "quote": "Farewell, warrior of the sky. I pray... you don't forgive me."
    },
    {
        "anime": "Bleach",
        "character": "Uryuu Ishida",
        "quote": "[to Renji] I assure you, my gratitude is sincere."
    },
    {
        "anime": "Bleach",
        "character": "Yasutora Sado",
        "quote": "Ichigo...We can't...Watch any longer...Eachother's backs...I just can't...I just can't help you out anymore."
    },
    {
        "anime": "Bleach",
        "character": "Kurosaki Ichigo",
        "quote": "Unless I grip the sword, I cannot protect you. While gripping the sword, I cannot embrace you."
    },
    {
        "anime": "Bleach",
        "character": "Madarame Ikkaku",
        "quote": "[in reference to Mizuho Asano, Keigo's sister] I owe this crazy woman."
    },
    {
        "anime": "Bleach",
        "character": "Abarai Renji",
        "quote": "You're just an overnight shinigami. You couldn't put one scratch on us real ones."
    },
    {
        "anime": "Bleach",
        "character": "Komamura Sajin",
        "quote": "[during Tosen, Gin Ichimaru and Sosuke Aizen's escape from Soul Society] Get down here, Tosen! Why did you become a Shingami? Was it not for your deceased friend? Was it not to carry out justice!? Where is your justice now!?"
    },
    {
        "anime": "Bleach",
        "character": "Ayasegawa Yumichika",
        "quote": "It's always a lot easier to let something fall apart, than it is to try to hold it together."
    },
    {
        "anime": "Bleach",
        "character": "Kurosaki Ichigo",
        "quote": "Don't break anyone's heart, they only have one. Break their bones, they have 206."
    },
    {
        "anime": "Bleach",
        "character": "Kurosaki Ichigo",
        "quote": "You wanted revenge? You're just making other people as miserable as you. Revenge is just the path you took to escape your suffering."
    },
    {
        "anime": "Bleach",
        "character": "Shihouin Yoruichi",
        "quote": "It looks to me like you've completely lost your touch."
    },
    {
        "anime": "Bleach",
        "character": "Tousen Kaname",
        "quote": "It must make you sick to know an underling like me is going to kill you."
    },
    {
        "anime": "Bleach",
        "character": "Uryuu Ishida",
        "quote": "That's right...If I'm the first one here, I can save Kuchiki-san. Kurosaki must've wanted to rescue her himself...If I did it, he'd get really pissed...Heheheh..."
    },
    {
        "anime": "Bleach",
        "character": "Kurosaki Ichigo",
        "quote": "If miracles only happen once, what are they called the second time?"
    },
    {
        "anime": "Bleach",
        "character": "Madarame Ikkaku",
        "quote": "Well, you sure have weird ways of doing things. The one who taught me how to give your name out to he whom you are about to kill also said... that it was always the last lesson he taught his students. That way, if you do end a person's life... at the very least, they will know the name of the one who slashed their mortal coil. I'm of the 11th Division, 3rd seat, Madarame Ikkaku! You're right, there's no reason for me to hear your name, because the most important thing is that you know mine. After all, it is the name of the man... who will send you to your death!"
    },
    {
        "anime": "Bleach",
        "character": "Kurosaki Ichigo",
        "quote": "That's right. It's not like I ever felt superior to anyone else because I could see ghosts. And I never planned to take it up as a profession. Hell, I never even felt the need to use my ability to help others. All I ever wanted was the normal life I couldn't have. I've finally achieved what I always wanted."
    },
    {
        "anime": "Bleach",
        "character": "Kuchiki Byakuya",
        "quote": "Be proud as someone who, after being struck by this power, is still able to retain the shape of a body."
    },
    {
        "anime": "Bleach",
        "character": "Yasutora Sado",
        "quote": "[to Arrancar Gantenbainne Mosqueda] It seems that my power is more akin to yours than that of a Shinigami or a Quincy."
    },
    {
        "anime": "Bleach",
        "character": "Ukitake Jyuushirou",
        "quote": "All waves, rise now and become my shield, lightning, strike now and become my blade! Sōgyo no Kotowari!"
    },
    {
        "anime": "Bleach",
        "character": "Kira Izuru",
        "quote": "Battles aren't supposed to be heroic affairs. They are not supposed to be fun or exciting, to us every battle is filled with despair, they are dark, horrifying, grizzly. We should fear warfare, avoid it always and whenever possible choose the path of peace."
    },
    {
        "anime": "Bleach",
        "character": "Kurosaki Ichigo",
        "quote": "Become strong not just for your own sake, but for your friends."
    },
    {
        "anime": "Bleach",
        "character": "Ulquiorra Schiffer",
        "quote": "Even saying they were just a bunch of fools would suffice. So why can't you? Were it me... I would be angry at the ignorance of those who would enter Hueco Mundo... without even testing their own power."
    },
    {
        "anime": "Bleach",
        "character": "Kuchiki Byakuya",
        "quote": "Remember that a sword held by someone who is about to die… will never be able to protect anything."
    },
    {
        "anime": "Bleach",
        "character": "Shiba Kaien",
        "quote": "But don't forget... as long as you're in my division, I'm on your side until death and beyond."
    },
    {
        "anime": "Bleach",
        "character": "Kuchiki Byakuya",
        "quote": "You and I, our levels are as distant as the earth from the heavens. Must I spell it out for you? I have discarded my left arm, discarded my left leg, and yet even then I have not nearly lowered myself to your level."
    },
    {
        "anime": "Bleach",
        "character": "Toushirou Hitsugaya",
        "quote": "I'M﻿ NOT AN ELEMENTARY STUDENT!!!"
    },
    {
        "anime": "Bleach",
        "character": "Aizen Sousuke",
        "quote": "It's very difficult for me to step on an ant without crushing it."
    },
    {
        "anime": "Bleach",
        "character": "Uryuu Ishida",
        "quote": "Ah, Kurosaki. I'm glad to see you've finally realized the importance of a cape."
    },
    {
        "anime": "Bleach",
        "character": "Ukitake Jyuushirou",
        "quote": "My, my. So dangerous."
    },
    {
        "anime": "Bleach",
        "character": "Shiba Kaien",
        "quote": "When we die, our bodies disintegrate and become part of the reishi that make up Soul Society. And when that time comes...where does your heart go? It gets passed on to your nakama (comrades). If you pass it on to them, then your heart will always live on within them. Kuchiki, that's why...you must never, ever, ever die alone. Got it, Kuchiki?"
    },
    {
        "anime": "Bleach",
        "character": "Kuchiki Byakuya",
        "quote": "That's not possible. With your ability, you couldn't even make one of my knees touch the ground."
    },
    {
        "anime": "Bleach",
        "character": "Zaraki Kenpachi",
        "quote": "Death and pain are just a small price to pay for the enjoyment of battle!"
    },
    {
        "anime": "Bleach",
        "character": "Ganju Shiba",
        "quote": "I think you and I have different concepts of beauty. I was taught that it's beautiful to survive, unsightly or not."
    },
    {
        "anime": "Bleach",
        "character": "Ichimaru Gin",
        "quote": "Emotions? Nope, I've got nothin' like that. I told you when we first met, didn't I? I'm a snake. With cold skin, no emotions, that slithers around searching for prey with its tongue, swallowing down whatever looks tasty."
    },
    {
        "anime": "Bleach",
        "character": "Soi Fon",
        "quote": "Such words are wasted on someone like me."
    },
    {
        "anime": "Bleach",
        "character": "Aizen Sousuke",
        "quote": "Trusting someone...means relying on them and only the weak do that."
    },
    {
        "anime": "Bleach",
        "character": "Tousen Kaname",
        "quote": "[In his Resurrección form] I can see! I can see! I can see!!! So this is the sky!! So this is blood!! So this is the world!! ...So this is what you look like. Komamura. You are uglier... than I thought."
    },
    {
        "anime": "Bleach",
        "character": "Coyote Starrk",
        "quote": "I want to become weak and if that's not possible, then I at least want to make friends that are as strong as me."
    },
    {
        "anime": "Bleach",
        "character": "Ichimaru Gin",
        "quote": "Sorry, Aizen-sama. I got caught."
    },
    {
        "anime": "Bleach",
        "character": "Aizen Sousuke",
        "quote": "Don’t use such strong words. It'll only make you look weak."
    },
    {
        "anime": "Bleach",
        "character": "Rukia Kuchiki",
        "quote": "You can see me? Rather, you kicked me..."
    },
    {
        "anime": "Bleach",
        "character": "Aizen Sousuke",
        "quote": "Don't use such strong words -- It makes your weakness all the more apparent."
    },
    {
        "anime": "Bleach",
        "character": "Grimmjow Jeagerjaques",
        "quote": "[about his Hollow group prior to them becoming Arancar as he eats pieces of them] You sicken me. You're all just a bunch of bloody cowards. Alright, I'll eat all of you. You'll see how it feels on the next level, as a part of my own flesh. I am... I am the king!"
    },
    {
        "anime": "Bleach",
        "character": "Aizen Sousuke",
        "quote": "There is no such thing as \"truth\" or \"lies\" in this world; there never has been. There are only plain, hard facts. And yet, all beings who exist in this world acknowledge only those \"facts\" that are convenient to them, and take them to be the \"truth\". They do so because they know no other way of living. However, for those powerless beings who comprise the majority of this world's population, inconvenient facts that affirm their very existence, are their only truth."
    },
    {
        "anime": "Bleach",
        "character": "Kuchiki Byakuya",
        "quote": "You're slow, even when you're falling."
    },
    {
        "anime": "Bleach",
        "character": "Ichimaru Gin",
        "quote": "[To Rukia as she is taken to Sokyoku Hill] Bye Bye, Rukia chan! See 'ya at the execution grounds."
    },
    {
        "anime": "Bleach",
        "character": "Tousen Kaname",
        "quote": "I was trying to chop off your head from the eye up. A little scratch counts as a miss."
    },
    {
        "anime": "Bleach",
        "character": "Ichimaru Gin",
        "quote": "Bye-Bye now."
    },
    {
        "anime": "Bleach",
        "character": "Komamura Sajin",
        "quote": "Let us commence, Zaraki! Your favorite game of carnage!!"
    },
    {
        "anime": "Bleach",
        "character": "Uryuu Ishida",
        "quote": "Calling me a coward, eh? At least say it so I can hear it..."
    },
    {
        "anime": "Bleach",
        "character": "Aizen Sousuke",
        "quote": "In my eyes, there is no difference between wiping away one speck of dust or two."
    },
    {
        "anime": "Bleach",
        "character": "Zaraki Kenpachi",
        "quote": "*to Yammy after recieving his punch*  I barely feel a thing. Now I'm sure you think I'm a big fly or something. But if you are going to punch, you better put in some effort you great big worm."
    },
    {
        "anime": "Bleach",
        "character": "Zaraki Kenpachi",
        "quote": "Never admit defeat and ask for a quick death! Die first, then admit defeat! If you are defeated but didn't die, it just means you were lucky! At those times, think only about survival! Survive and think only about killing the one who failed to kill you!"
    },
    {
        "anime": "Bleach",
        "character": "Zaraki Kenpachi",
        "quote": "You idiot! There's always shadows wherever there's light!"
    },
    {
        "anime": "Bleach",
        "character": "Zaraki Kenpachi",
        "quote": "Oh, shut up. I was just thinkin'. With four arms, you're just gonna keep on blockin' my blade. That's no fun at all. So, while I was layin' on the ground, I was thinkin' about how to stop you blockin' all my attacks. But, you know...I couldn't think up a single good idea lying down there. So I figure...I'll just have to take out those arms, one by one."
    },
    {
        "anime": "Bleach",
        "character": "Zaraki Kenpachi",
        "quote": "Finished? It'll never be finished. A battle isn't like some stupid argument. As long as someone's still breathing, the fight isn't over."
    },
    {
        "anime": "Bleach",
        "character": "Zaraki Kenpachi",
        "quote": "Playing comes first, you can work later!"
    },
    {
        "anime": "Bleach",
        "character": "Rukia Kuchiki",
        "quote": "People are able to hold onto hope, since death is that which cannot be seen."
    },
    {
        "anime": "Bleach",
        "character": "Uryuu Ishida",
        "quote": "I swear by the pride of the Quincy...I will KILL you!"
    },
    {
        "anime": "Bleach",
        "character": "Ayasegawa Yumichika",
        "quote": "If it was me, I would probably give up in a beautiful way..."
    },
    {
        "anime": "Bleach",
        "character": "Kuchiki Byakuya",
        "quote": "Kurosaki Ichigo, my sword has been broken by your freedom of spirit."
    },
    {
        "anime": "Bleach",
        "character": "Aizen Sousuke",
        "quote": "I'm going to have to ask you to stop now, Abarai-kun. I can only step on an ant so hard without crushing it."
    },
    {
        "anime": "Bleach",
        "character": "Zangetsu",
        "quote": " What are you doing? Why do you run Ichigo? You still have not called me. Face forward, Ichigo. You should be able to hear it now. That which blocks your ears is worthless fear. The enemy is one, you are one. What is there to fear? Cast off your fear. Look forward! Go forward! Never stand still. Retreat and you will age. Hesitate and you will die. Shout... my name is... ZANGETSU!"
    },
    {
        "anime": "Bleach",
        "character": "Uryuu Ishida",
        "quote": "Your brain must have been constructed wrong."
    },
    {
        "anime": "Bleach",
        "character": "Aizen Sousuke",
        "quote": "Admiration is a feeling furthest away from understanding."
    },
    {
        "anime": "Bleach",
        "character": "Zaraki Kenpachi",
        "quote": "How about I give you an advantage. Cut me anywhere you want."
    },
    {
        "anime": "Bleach",
        "character": "Kurosaki Ichigo",
        "quote": "Dude, that name is so lame."
    },
    {
        "anime": "Bleach",
        "character": "Rukia Kuchiki",
        "quote": "*Rukia talking to Renji* Hit a nerve, did I? Well, don't worry Mr. Officer. Now you have the rank, and the pompous attitude, and weird eyebrows to go with it!"
    },
    {
        "anime": "Bleach",
        "character": "Kuchiki Byakuya",
        "quote": "This twisted spritual pressure... that white mask... Are you a Hollow?"
    },
    {
        "anime": "Bleach",
        "character": "Ayasegawa Yumichika",
        "quote": "*Ganju offers Yumichika to kiss his ass* An ugly thought... That's truly ugly."
    },
    {
        "anime": "Bleach",
        "character": "Ganju Shiba",
        "quote": "You can kiss my ass!"
    },
    {
        "anime": "Bleach",
        "character": "Kurosaki Ichigo",
        "quote": "Z-A-N-G-E-T-S-U!!"
    },
    {
        "anime": "Bleach",
        "character": "Ganju Shiba",
        "quote": "Why, you...! You punched my ruggedly handsome face! Not once, but twice!"
    },
    {
        "anime": "Bleach",
        "character": "Ganju Shiba",
        "quote": "Are you kidding me? You really don't know who I am?"
    },
    {
        "anime": "Bleach",
        "character": "Ayasegawa Yumichika",
        "quote": "And you better get this street clean enough to eat off of, or I'll kill you both."
    },
    {
        "anime": "Bleach",
        "character": "Kira Izuru",
        "quote": "Warriors aren't supposed to beg for their lives."
    },
    {
        "anime": "Bleach",
        "character": "Kira Izuru",
        "quote": "A grounded bird is nothing more than dinner."
    },
    {
        "anime": "Bleach",
        "character": "Kariya Jin",
        "quote": "A battle without risk is simply a child's quarrel."
    },
    {
        "anime": "Bleach",
        "character": "Kuchiki Kouga",
        "quote": "It seems that I was born under a star that forces me to watch young people, with futures ahead of them, die."
    },
    {
        "anime": "Bleach",
        "character": "Kuchiki Kouga",
        "quote": "Desiring power is dangerous."
    },
    {
        "anime": "Bleach",
        "character": "Madarame Ikkaku",
        "quote": "If you two are gonna goof off, try not to be so obvious about it."
    },
    {
        "anime": "Bleach",
        "character": "Ganju Shiba",
        "quote": "I've breathed enough sewer air to gag a hippo!"
    },
    {
        "anime": "Bleach",
        "character": "Uryuu Ishida",
        "quote": "Did I just get nick-named Pencil?"
    },
    {
        "anime": "Bleach",
        "character": "Shihouin Yoruichi",
        "quote": "Think about it this way: a person picks up a sword when he's trying to protect something. Perhaps it's your life or your social status, maybe a reputation, a loved one, or personal beliefs. The motives may be completely different, but in the end, it's the same desire to protect something."
    },
    {
        "anime": "Bleach",
        "character": "Shihouin Yoruichi",
        "quote": "Quit it. Stop whining. Unless you're able to activate your powers at will, you will die, like a dog, in the Soul Society."
    },
    {
        "anime": "Bleach",
        "character": "Rukia Kuchiki",
        "quote": "We are taught never to shed tears. For to shed tears means that the body has been defeated by emotion. And, to us, that simple act of crying proves, without question, that the existence of emotion is nothing but a burden."
    },
    {
        "anime": "Bleach",
        "character": "Ganju Shiba",
        "quote": "Ya gotta wonder about someone who'd be dumb enough to follow a person as crazy as he is. Wait, I think I just insulted myself."
    },
    {
        "anime": "Bleach",
        "character": "Kurosaki Ichigo",
        "quote": "If you want revenge, do it on your own! Don't draw innocent people into it!"
    },
    {
        "anime": "Bleach",
        "character": "Inoue Orihime",
        "quote": "When people constantly show their affection for you, you start taking it for granted. If you don't realize how much they care for you until they're gone, you'll only be left with regret and remorse."
    },
    {
        "anime": "Bleach",
        "character": "Inoue Orihime",
        "quote": "There were a lot of things I wanted to do. I wanted to become a teacher, and an astronaut, and a baker... I wanted to go to a bunch of different donut shops and ask for one of everything! And I wanted to tell the ice-cream man to give me one of everything, too! I wish I could have five different lives! Then I could have been born in five different towns, and eaten five lifetime's worth of food, and had five different careers, and... fallen in love with the same person, five times."
    },
    {
        "anime": "Bleach",
        "character": "Rukia Kuchiki",
        "quote": "Those who are left behind in a fight or are in the way aren't the ones who lack power. They're the ones who lack resolve."
    },
    {
        "anime": "Bleach",
        "character": "Urahara Kisuke",
        "quote": "Training hard, risking your life... what's the difference?"
    },
    {
        "anime": "Bleach",
        "character": "Rukia Kuchiki",
        "quote": "It's been a while! Or something like that..."
    },
    {
        "anime": "Bleach",
        "character": "Rukia Kuchiki",
        "quote": "Shut up. Don't talk and keep running!"
    },
    {
        "anime": "Bleach",
        "character": "Madarame Ikkaku",
        "quote": "Hey... whoever just called me bald, get over here!"
    },
    {
        "anime": "Bleach",
        "character": "Rukia Kuchiki",
        "quote": "Revolving... If fate is a wheel, we are the cogs that drive it. We have no choice but to believe that this wheel is flawless and forge on ahead. The power of the individual cogs and their destinations... And the blade that is brought down upon them."
    },
    {
        "anime": "Bleach",
        "character": "Kurosaki Ichigo",
        "quote": "Revolving. And each time it's touched by the light of the sun and moon... The world is always changing into something new."
    },
    {
        "anime": "Bleach",
        "character": "Kurosaki Ichigo",
        "quote": "Kariya sought the power to change his fate. What I sought was... a turn of fate."
    },
    {
        "anime": "Bleach",
        "character": "Kurosaki Ichigo",
        "quote": "Because he attained so much power, he could only be controlled by it. And in the end, maybe his only option was to destroy himself."
    },
    {
        "anime": "Bleach",
        "character": "Toushirou Hitsugaya",
        "quote": "Authority never goes anywhere without a fanfare."
    },
    {
        "anime": "Bleach",
        "character": "Kurosaki Ichigo",
        "quote": "Whatever she is, it doesn't change the fact that she's here now. She still experiences anger, happiness and pain."
    },
    {
        "anime": "Bleach",
        "character": "Senna",
        "quote": "When you're up high, all the stuff that looks confusing and messed up...suddenly becomes crystal clear."
    },
    {
        "anime": "Bleach",
        "character": "Kuchiki Byakuya",
        "quote": "Arrogance destroys the footholds of victory."
    },
    {
        "anime": "Bleach",
        "character": "Urahara Kisuke",
        "quote": "That wasn't very nice. I do believe you've killed my hat."
    },
    {
        "anime": "Bleach",
        "character": "Zangetsu",
        "quote": "Abandon your fear. Turn and face him. Don't back an inch. Now, Ichigo, advance! Never stop! If you retreat, you will age. Be afraid, and you'll die."
    },
    {
        "anime": "Bleach",
        "character": "Arisawa Tatsuki",
        "quote": "You'll find that Ichigo has an uncanny knack for forgeting people's faces, and the names to go with them."
    },
    {
        "anime": "Bleach",
        "character": "Rukia Kuchiki",
        "quote": "*yelling at her pager, which is laying on the ground* Urahara! Why don't you ever pick up when I call you in emergencies like this? You call yourself a business man! Then why do you show up when you're not wanted, and then when I really need you, you won't answer?!"
    },
    {
        "anime": "Bleach",
        "character": "Kurosaki Karin",
        "quote": "Isn't she awfully happy...for someone visiting a grave?"
    },
    {
        "anime": "Bleach",
        "character": "Kurosaki Ichigo",
        "quote": "You nuts?! What kind of sick twisted freak attacks his own son while he's laying in bed, sleeping?!"
    },
    {
        "anime": "Bleach",
        "character": "Rukia Kuchiki",
        "quote": "We stand in awe before that which can not be seen... And we respect, with every fiber, that which can not be explained."
    },
    {
        "anime": "Bleach",
        "character": "Ulquiorra Schiffer",
        "quote": "What is a heart? If I rip open your chest, will I find it there? If I crack open your skull, will I find it there?"
    },
    {
        "anime": "Bleach",
        "character": "Urahara Kisuke",
        "quote": "I'm sure it's just some pretty girl talking about me somewhere."
    },
    {
        "anime": "Bleach",
        "character": "Urahara Kisuke",
        "quote": "I'm so disappointed, Ichigo, so very disappointed. Sadly, your sword exhibits only fear. When you counter, it's because you fear being killed. When you attack, you fear killing. And when you protect someone, you fear you could let them die. At this point, the only thing your sword speaks is senseless fright, and that's not good. What you don't need in battle is fear. Nothing will come of it. When you counter, you don't let them cut you. When you protect someone, you don't let them die. And when you attack, you kill."
    },
    {
        "anime": "Bleach",
        "character": "Zaraki Kenpachi",
        "quote": "Everyone who searches for power, without exception, searches for battle. Do you fight in order to become more powerful? Or do you want more power so you can fight?"
    },
    {
        "anime": "Bleach",
        "character": "Kurosaki Ichigo",
        "quote": "You know why big brothers are born first? To protect the little ones that come after them."
    },
    {
        "anime": "Bleach",
        "character": "Zaraki Kenpachi",
        "quote": "Sanity... what would I do with a useless thing like that?"
    },
    {
        "anime": "Bleach",
        "character": "Aizen Sousuke",
        "quote": "Since the beginning, no one has ever stood in the heavens. Neither you, nor me, not even God himself. But that unbearable vacancy in the throne of Heaven shall be filled. From this day forth, I will stand in heaven."
    },
    {
        "anime": "Bleach",
        "character": "Aizen Sousuke",
        "quote": "Why are you putting so much distance between us? If you want to make sure it hits me, then you should get close and fire. Or is it that you're afraid of letting even a part of me out of your field of vision by getting close? If that's the case, then it's a foolish thought. Distance only has meaning in a fight between equals. With you and I, distance holds no meaning at all. Watch... If I do this, my hand is almost instantly at your heart."
    },
    {
        "anime": "Bleach",
        "character": "Aizen Sousuke",
        "quote": "The betrayal you can see is trivial. What is truly frightening and much more lethal, is the betrayal that you don't see."
    },
    {
        "anime": "Bleach",
        "character": "Aizen Sousuke",
        "quote": "Reason exists for those who cannot go on living without clinging to it. Now let's go... to the edge of reason."
    },
    {
        "anime": "Bleach",
        "character": "Kuchiki Byakuya",
        "quote": "As you pass into the next life feel honored that you have perished by my bankai."
    },
    {
        "anime": "Bleach",
        "character": "Kurosaki Ichigo",
        "quote": "From this point on, all your opinions are rejected!"
    },
    {
        "anime": "Bleach",
        "character": "Abarai Renji",
        "quote": "We - the warriors, go now to the field of battle! Believe that our blades will not shatter!\nBelieve that our spirits will not break! Even if we walk separate paths, our iron resolve shall remain united! Swear! That even if the ground beneath us crumbles...we shall return here, alive, again..!"
    },
    {
        "anime": "Bleach",
        "character": "Abarai Renji",
        "quote": "Worrying about a warrior's life on the battlefield is only an insult."
    },
    {
        "anime": "Bleach",
        "character": "Kurosaki Ichigo",
        "quote": "I'm not Superman, so I can't say anything big like \"I'll protect everyone on Earth!\". I'm not a modest guy who will say \"It's enough if I can protect as many people as my two hands can handle.\" either. I want to protect...a mountain-load of people."
    },
    {
        "anime": "Bleach",
        "character": "Abarai Renji",
        "quote": "We - the warriors, go now to the field of battle! Believe that our blades will not shatter!\r\nBelieve that our spirits will not break! Even if we walk separate paths, our iron resolve shall remain united! Swear! That even if the ground beneath us crumbles...we shall return here, alive, again..!"
    },
    {
        "anime": "Bleach",
        "character": "Kuchiki Byakuya",
        "quote": "Something as useless as emotions, I never had them to begin with. "
    },
    {
        "anime": "Bleach",
        "character": "Kuchiki Byakuya",
        "quote": "You and I, our levels are as distant as the earth from the heavens. Must I spell it out for you? I have discarded my left arm, discarded my left leg, and yet even then I have not nearly lowered myself to your level.\r\n"
    },
    {
        "anime": "Bleach",
        "character": "Aizen Sousuke",
        "quote": "Yhwach. You desired a world... Where fear would no longer be a burden. But... In a world without fear of death... People will never attain the hope that is to be found from casting their fears aside and preserving through them. While it is true that people can continue to press forward through the simple act of living... That is no way comparable to marching forward in the face of death, while doing their damndest to keep it at bay. That is why... That is why people have given that very march a unique and special name. \"\"COURAGE."
    },
    {
        "anime": "Bleach",
        "character": "Riruka Dokugamine",
        "quote": "If you ask anyone to name a universal rule that governs animals and humans alike, I bet you most people would answer \"\"survival of the fittest\"\". There are strong people and there are weak people. At a glance, it looks like the difference is pretty clear-cut. But the truth is, there's a lot more to it than just a simple battle of \"\"strong\"\" against \"\"weak\"\", of kill or be killed. You must understand what I'm talking about too, right? The true meaning of \"\"survival of the fittest\"\" isn't as simple as all that."
    },
    {
        "anime": "Bleach",
        "character": "Hollow Ichigo",
        "quote": "You can't spell \"\"slaughter\"\" without \"\"laughter."
    },
    {
        "anime": "Bleach",
        "character": "Aizen Sousuke",
        "quote": "There is no such thing as \"\"truth\"\" or \"\"lies\"\" in this world"
    },
    {
        "anime": "Bleach",
        "character": "Ulquiorra Schiffer",
        "quote": "What would you have me say? \"\"Don't worry, I'm sure he's still alive.\"\"? Ridiculous. I am not here to comfort you. I don't understand why are you so fixated on life and death? At any rate, your friends will soon be annihilated. So what if that's one step closer? They should have seen this coming from the start. If they couldn't see it coming, the fault lies in their own foolishness. Laughing them off as a group of idiots would be sufficient. Why can't you do that? If it were me, and my friends entered Hueco Mundo without first gauging their strength, I'd be infuriated by their stupidity."
    },
    {
        "anime": "Bleach",
        "character": "Kurosaki Ichigo",
        "quote": "*To Kuchiki Rukia* Are you any different!? You sacrificed yourself to save me that time!! At that time were you thinking about complicated stuff like \"\"this is my Shinigami duty\"\"!? That's not what sacrificing yourself is! At the very least... I'm different! I haven't accepted any commitment. If things get bad I might run away... since I'm not a good enough person to be able to sacrifice my life for total strangers. But unfortunately I'm also not trash that can live happily without paying back his debts!"
    },
    {
        "anime": "Bleach",
        "character": "Ichimaru Gin",
        "quote": "If you were to turn into a snake tomorrow and began devouring humans, and from the same mouth you devoured humans, you cried out to me, \"\"I Love You!\"\" Would I still be able to say \"\"I Love You,\"\" the same way I do today?"
    },
    {
        "anime": "Bleach",
        "character": "Kuchiki Byakuya",
        "quote": "Let me tell you about the difference between you and me. It's like the story of the monkey trying to capture the moon. However close he thinks he is to the moon, it's still just the reflection of the moon in the middle of the lake. No matter how he struggles to capture that \"\"moon\"\", he inevitably sinks to the bottom of that lake to no avail. You will never reach me."
    },
    {
        "anime": "Bleach",
        "character": "Kusajishi Yachiru",
        "quote": "[thinking to self about her past, and when she first met Kenpachi] I had no name. I had no parents. I was from District 79, \"\"Kusajishi\"\", of the North Alley of Rukongai. I had never seen anything in colors other than the bloody red... Everyone was more beast than human. It wouldn't have been strange to have a baby get stepped on and die. But then you appeared. From District 80, \"\"Zaraki\"\", of the North Alley of Rukongai. You appeared to me from even deeper in the darkness. You demolished the chaotic world that was dyed in blood... And then, you gave me a name. If it wasn't for you...I wouldn't be alive today. Yes...Since that day...You've been everything to me in this world."
    },
    {
        "anime": "Bleach",
        "character": "Uryuu Ishida",
        "quote": "[to an arrogant projectile-specialist Shinigami] Apparently, on this side, \"\"ultimate master\"\" means a windbag with diarrhea of the mouth."
    },
    {
        "anime": "Bleach",
        "character": "Toushirou Hitsugaya",
        "quote": "Don't come back... \"\"Bed-wetter\"\" Momo."
    },
    {
        "anime": "Bleach",
        "character": "Aizen Sousuke",
        "quote": "No longer the Aizen you know,\"\" hm...? I'm afraid you've been deluded, Abarai-kun...The 'Aizen Sousuke' you knew never existed to begin with."
    },
    {
        "anime": "Bleach",
        "character": "Komamura Sajin",
        "quote": "Back then. I felt a kernel of untruth in your words. You talked about \"\"The world she loves\"\" many times. But made not a single mention of \"\"The world I love\"\"."
    },
    {
        "anime": "Bleach",
        "character": "Matsumoto Rangiku",
        "quote": "I don't know if you noticed, but you just called him \"\"Captain."
    },
    {
        "anime": "Bleach",
        "character": "Inoue Orihime",
        "quote": "I'm a terrible person, aren't I? \"\"If only Kurosaki-kun would cheer up, I'd be happy.\"\" At least, I thought that was how I felt. Then Kuchiki-san came back and cheered Kurosaki-kun up. I should have been really happy, but... but... [starts to cry] but instead I'm jealous of Kuchiki-san!"
    },
    {
        "anime": "Bleach",
        "character": "Shiba Kaien",
        "quote": "Every time you and I interact...a bit of \"\"heart\"\" is born between us. Heart isn't something inside you. But whenever you think, whenever you remember someone, that's when heart is born. I mean, if you were the only one alive in the whole world, heart wouldn't exist, now would it?"
    },
    {
        "anime": "Bleach",
        "character": "Shiba Kaien",
        "quote": "[when Rukia asks why she is in the Gotei 13] What the hell?! That's so obvious! To \"\"fight\"\" and to \"\"protect\"\"!"
    },
    {
        "anime": "Bleach",
        "character": "Kira Izuru",
        "quote": "It increases the weight of whatever it hits, until my opponent can no longer bear the weight and falls to the ground. And then they bow their head as if in apology. That's why it's called \"\"Wabisuke\"\"."
    },
    {
        "anime": "Bleach",
        "character": "Kuchiki Byakuya",
        "quote": "Control\"\"... you say? When you stand before me... that word holds no meaning. Bankai. Senbonzakura Kageyoshi."
    },
    {
        "anime": "Bleach",
        "character": "Abarai Renji",
        "quote": "We - the warriors, go now to the field of battle! Believe that our blades will not shatter!"
    },
    {
        "anime": "Bleach",
        "character": "Kurosaki Ichigo",
        "quote": "I'm not Superman, so I can't say anything big like \"\"I'll protect everyone on Earth!\"\". I'm not a modest guy who will say \"\"It's enough if I can protect as many people as my two hands can handle.\"\" either. I want to protect...a mountain-load of people."
    },
    {
        "anime": "Naruto",
        "character": "Shinnou",
        "quote": "People are weak. They have no fangs or claws. All they can do is cry. And yet, how was it that this world came into the possession of humans? That's because...  among all living things... they are... the cruelest!"
    },
    {
        "anime": "Bleach",
        "character": "Inoue Orihime",
        "quote": "People are all evil. In order to falsely believe yourself to be just, you must inevitably falsely believe that someone else is more evil than you."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "It's often said, \"People who are similar can be called friends\", right? You haven't been making a good life for yourself, have you? Well, I guess I'm no better.. People don't try to make a life that they can't be proud of... They have the intention of staying on the straight path, but out of blue, they're in the dirt. But, even so, with heart and soul you try to brake through. There will be a day, that even dirt will dry and fall off.\n\n(Gintoki to Catherine\n\"Gintama chapter 24, page 19\")"
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "Life is basically like a soap bubble. It rides on the wind, flying here and there... and before you realize it - pop! It's gone. When it's about to disappear, you think that you could've flown a little higher. But by the time, it's already too late."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "But men are always boys at heart until the die."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "Goodbyes are only one side of the coin. You can't say goodbye until you've said hello."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "Even if you can't move anymore, or your back gets bent out of shape, it doesn't matter! What matters is what's inside! Not what someone looks like, dammit!"
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "Even if you're a main character, you can still die... I better be careful-ttebayo."
    },
    {
        "anime": "Gintama",
        "character": "Hijikata Toushirou",
        "quote": "There is no need for any proof. There is no need to create any. We just have to live every second to the fullest, and the traces of the path we lived will burn into the ground. That will serve as proof of our existence."
    },
    {
        "anime": "Gintama",
        "character": "Kotarō Katsura",
        "quote": "Change is never easy in this world. I can't even change one friend, let alone a whole country."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "In this country, we don't call someone who can stop a scooter with her bare hands a girl. We call her a mountain gorilla."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "[after the client asks Shinpachi, Kagura and Ayame to get him stronger] Well, whatever. At any rate, raise his hit points another hundred or so."
    },
    {
        "anime": "Gintama",
        "character": "Katsura Kotarou",
        "quote": "If you have faith, your dreams will surely come true."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "The Other Side of the Other Side of the Other Side would be the Other Side."
    },
    {
        "anime": "Gintama",
        "character": "Kagura",
        "quote": "I choose my own battlefields. Not by my blood, but by my heart! I stand on the battlefield to protect what's important to me. And if anyone stands in my way, I don't care if it's one of my kind, my brother or anyone else… I'll crush them all!"
    },
    {
        "anime": "Gintama",
        "character": "Kagura",
        "quote": "*talking about Gintoki* It's the same as always. He doesn't pursue those who leave, and ignores those who come."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "*to Shinpachi* Was your sister raised by gorillas?"
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "Manga endings might always end the same. However, if it comes to life. Neither you or I are mere readers. We are writers. We can change the ending."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "*about Katsura, who apparently got his head hit very hard* Forget his name, this guy's questioning his own existence!"
    },
    {
        "anime": "Gintama",
        "character": "Hijikata Toushirou",
        "quote": "I just...    ...want to make the woman I love happy."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "The night is in its darkest just before dawn. But keep your eyes open. If you avert your eyes from the dark, you'll be blinded by the rays of a new day. So keep your eyes open, no matter how dark the night ahead may be."
    },
    {
        "anime": "Gintama",
        "character": "Tama",
        "quote": "It's true that your luster may not have been as bright as gold. You only shined on occasion. You were always arguing and fighting. You have wavy hair. You were lazy. You were the king of sexual harassment. You never paid the rent. You paid your people late. Still, you were brighter than the fake glint of gold plating. When you were angry, your entire soul was enraged. When you laughed, you laughed with all your heart. Your silver was much more beautiful."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "Do you really intend to lose even more of your friends for something like that? I'll pass on that. As long as I'm alive, I'll live by my own rules. I'll live as I see fit and protect that which I hold dear."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "*talking about a nosebleed* And why would a girl your age pick hard enough to get a nosebleed?!"
    },
    {
        "anime": "Gintama",
        "character": "Okita Sougo",
        "quote": "You mean that we failed again to prevent a bombing? What are you doing, Hijikata-san? You should take this job more seriously."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "The earth's rowdier than a group of five high school guys living under the same roof."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "Ah, I wish I could have a bankai like that."
    },
    {
        "anime": "Gintama",
        "character": "Shimura Shinpachi",
        "quote": "Damn that sister of mine! She's always talking about our father, but what did that baldy ever do for us?! He just played Othello with us from time to time!"
    },
    {
        "anime": "Gintama",
        "character": "Gintama",
        "quote": "When you are down, how do you pick yourself up? People fall into two categories... depending on how they pick themselves up. The first one sees somebody who is worse off and thinks, \"Hey! I am better off than that guy.\" And the second kind of guy sees a challenge and tries to raise himself to it."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "You STILL don't get it? When you tossed all of that away, a few important things were discarded as well. You abandoned your friends? More like you were afraid of BEING abandoned. You fight by yourself? More like you hid yourself in solitude from the beginning. You abandoned yourself? No... You just couldn't bear the pain of having a heavy load place upon you, or being a heavy load, so you ran. Like the coward you are. If you want to live your life abandoning one thing after another, that's your choice. But to try to incite your student to join you because you can't handle being alone, makes you a fool."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "I've told you, this isn't a cigarette. It's a lollipop!"
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "You're absolutely right. I can't do anything alone.  Everyone has their flaws and imperfections, but that's what drives us to work together... To make up for those flaws. Together, we make the perfect main character."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "People need to live their life with a clear conscience. When you want to walk on a straight path, somehow you get yourself stained with mud. However, as long as we never give up, one day the mud on you will dry up and fall off."
    },
    {
        "anime": "Gintama",
        "character": "Isao Kondō",
        "quote": "*to Okita* I don't care about that gap you created on your own. I'll jump across it as many times as it takes, and punch some sense into you."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "Idiots in their idiotic way have their own idiotic worries."
    },
    {
        "anime": "Gintama",
        "character": "Isao Kondō",
        "quote": "If someone went the wrong way, the other two would beat him up until he got back on track. That's how it always been. That's why we'll always stay on the right path!"
    },
    {
        "anime": "Gintama",
        "character": "Umibouzu",
        "quote": "I like fish, biiiig FISH. I also have a crap haircut, kinda like Naruto."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "Leave it at that. Even though she was raised by gorillas, she's still a woman."
    },
    {
        "anime": "Gintama",
        "character": "Gintama",
        "quote": "A prison, you say? You think you'll be free if you go to the world above? A girl like you can never be free no matter where you go. After all, we humans are apes put in a cage called Earth. There is no difference between the world above and the world below. The only difference is which is bigger or smaller. People who pout about how confining the cage is can never be happy. They live their lives only seeing the iron bars. A true lack of freedom is when you cage your soul."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "*after Katsura asks him about what he is doing* Well, I suppose I'm doing something odd, like jogging or taking a walk or something like that."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "There are two things people fear... those are death and embarrassment. Those who try to overcome death are just idiots, but I won't laugh at those who try to overcome their embarrassment. I like those kind of idiots."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "Hey, what's that natto for, anyway? If you intend to seduce me with it, you're way off base, you know."
    },
    {
        "anime": "Gintama",
        "character": "Sarutobi Ayame",
        "quote": "It's as if you are stuck in some predetermined program, following some predetermined script. If you really want to live in reality, then fight against it. Break through destiny with your own hands, and build your own reality!"
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "Ironic, isn't it? How people without truly important things know about them more than those who have them."
    },
    {
        "anime": "Gintama",
        "character": "Kagura",
        "quote": "I'm on TV! I gotta call my folks!"
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "No matter how hard you blow, you can never extinguish our fire. As long as a single flare remains, the others can be relit."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "Stress makes you bald, but it's stressful to avoid stress, so you end up stressed out anyway. In the end, there's nothing you can do."
    },
    {
        "anime": "Gintama",
        "character": "Kagura",
        "quote": "I don't like men with glasses."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "Shut up you! What's with that TV drama attitude?!"
    },
    {
        "anime": "Gintama",
        "character": "Isao Kondō",
        "quote": "Hey, if you take a step over that line, your territorial law won't mean shit!"
    },
    {
        "anime": "Gintama",
        "character": "Kagura",
        "quote": "Whether doing good or evil, I will be the boss."
    },
    {
        "anime": "Gintama",
        "character": "Sarutobi Ayame",
        "quote": "Gin-san, aren't you gonna make fun of me? Are you just gonna ignore me?!"
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "Anime - it's not something that can be thought of in a hall for conferences. It is made out of strange juices current from the brain of animators."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "Listen up, I don't care what you punks do around the universe. But with this, my sword… anywhere it can reach, is part of my country! Asses who blunder in and violate my things… whether it be a Shogun, whether it be space pirates, whether it be a meteorite - I'll destroy them!!"
    },
    {
        "anime": "Gintama",
        "character": "Hijikata Toushirou",
        "quote": "*while eating Super Spicy Senbei* It's spicy... It's spicy. Damn it, why am I... It's so spicy I have tears in my eyes."
    },
    {
        "anime": "Gintama",
        "character": "Sarutobi Ayame",
        "quote": "I watch over Gin-san to protect him. Just like a fairy, like Tinkerbell!"
    },
    {
        "anime": "Gintama",
        "character": "Hijikata Toushirou",
        "quote": "*to Okita, who tells him that he should take his job more seriously* Shall I put you to sleep, ingrate?"
    },
    {
        "anime": "Gintama",
        "character": "Kagura",
        "quote": "I'm not eating early. In my country, we always ate hot dogs during class."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "Honest feelings can sometimes lead to cruel endings."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "Blah, blah, blah, blah… quit your blabbering. Look at this. [holds up an empty glass] Thanks to you assholes, my chocolate parfait [hits one of the amanto with his bokuto] fell to the ground!"
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "A farewell is like the other side of a coin. It will only happen when there is an encounter. Rather than dreading the day we have to part, shouldn't we be happy that we had the chance to meet today instead?"
    },
    {
        "anime": "Gintama",
        "character": "Kotarō Katsura",
        "quote": "We could drive them off the entire earth if we had your strength, Gintoki!"
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "[crashing through the gate on his motor scooter] Thanks for the support! Here come the real heros!"
    },
    {
        "anime": "Gintama",
        "character": "Kagura",
        "quote": "It hasn't withered. I won't let it wither. We might just be little branches, but if the branches break off, the tree really will wither. That's why I won't break off. Even if winter comes and the leaves fall off, even if the wind comes and all the other little branches break off... Even if I am the last branch left, I won't break off. I'm sure we'll be together till the end."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "It might be dog food. Take it."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "Have faith in your inspiration. Feel the imagination!"
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "That's like what an evil organization in some anime would do."
    },
    {
        "anime": "Gintama",
        "character": "Okita Sougo",
        "quote": "Goodbye, vice captain. Why don't you suck on some mayonnaise in the afterlife? [he shoots, blowing up the whole wall]"
    },
    {
        "anime": "Gintama",
        "character": "Shimura Shinpachi",
        "quote": "[Shinpachi is tied up, hanging from a tree, and the rope is held by the client] What kind of training is this? What kind of potential does he have?"
    },
    {
        "anime": "Gintama",
        "character": "Shimura Tae",
        "quote": "*To Shinpachi* When your friend is crying, cry with him. When your friend is worried, you should worry with him. And when your friend has an awkward bowel movement, then you must have an awkward bowel movement too, Shin-chan. If you are a friend, you should be able to share the other's pain, no matter what. And Shin-chan, if your friend goes down the wrong path... Then, you must stop your friend, even if it ruins your friendship. That is true samurai friendship."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "Sake sure is nice. You can forget your troubles if only for a moment. You'll have to remember them tomorrow though, and they'll be even more painful than they were the night before. You can't run away from things like this. Especially from things you really want to forget."
    },
    {
        "anime": "Gintama",
        "character": "Hattori Zenzou",
        "quote": "It's quite easy for humans to become adults, but to always have a child-like heart that makes everything joyful isn't such an easy task."
    },
    {
        "anime": "Gintama",
        "character": "Isao Kondō",
        "quote": "I've told you before, he's not one to trust, Otae-san. No trustworthy man has eyes that look like a dead fish's eyes."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "We're not going to sneak in, we're gonna bust in. To bust in means to go in from the front, guns blazing."
    },
    {
        "anime": "Gintama",
        "character": "Shimura Tae",
        "quote": "No matter how beautiful a person may be, they will still age and ultimately - die. But even so, even if appearances change, don't you believe that we have, in us, things that don't change? Even as our bodies crumble, even as the months and years take their toll... don't you believe that we all have something that time can't spoil? Even if you cover us with wrinkles, we won't lose to you. That's because we know what beauty truly is."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "You yourself have to change first, or nothing will change for you."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "Unfortunately, I don't have a nice eyeball like you, that can see this and that. All I can do to pursue one thing in front of me. So whether it's the abyss of death or an empty void, I won't fight for the manju offered to my grave. I'll fight for tomorrow's breakfast. That's all."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "When boys get to a certain age, family becomes a bother. That's how they become independent."
    },
    {
        "anime": "Gintama",
        "character": "Kotarō Katsura",
        "quote": "But I suppose it’s not so bad that an old friend is the same as ever."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "Katsura, just stop this. No matter how elegant you think dying is, your death won't appease your conscience and won't change anything."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "Nobody can take anybody's place. There isn't a person in this world that could take your place. It doesn't matter if you were based on me or have the same face."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "Shut it! Do you know the pain of having a permanent perm?!"
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "The best way to live a full life is to be a child, no matter your age."
    },
    {
        "anime": "Gintama",
        "character": "Kotarō Katsura",
        "quote": "Gintoki, will you take up your sword once again to cleanse this rotting nation? Lend me the strength of the fearsome white demon once again. [flashback to when they were fighting together] Is this it? Rather than falling into enemy hands, we should kill ourselves and die as warriors."
    },
    {
        "anime": "Gintama",
        "character": "Shimura Tae",
        "quote": "Some lies are necessary for giving children dreams."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "So what if the government collapses or the country is ruined? I'm not civic-minded! All I want to do is stand tall and live on until the day I collapse and die!"
    },
    {
        "anime": "Gintama",
        "character": "Hijikata Toushirou",
        "quote": "Inside your mouth, it's rat-ta-ta-ta-ta-ta-ta, wonderful."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "No matter how colossal a power you obtain, no matter how gigantic an army you bring with you, I ain't scared. While you've abandoned a hundred, I've connected with a thousand. While you've destroyed a thousand, I've been helped by ten thousand. So what's an army of a few thousand? We have protected everything as just three people. We're the Yorozuya."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "If you have time to think of a beautiful end, then live beautifully until the end."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "Don't go thinking you're my rival, you circus freak!"
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "Whether I go or not, I'll die anyway. I have an organ more important than my heart. Although you can't see it, I feel it going through my head down to my feet, and I know it exists within me. It lets me stand on my feet, it lets me walk forward without trembling. If I stop here, I feel like it would break... My soul will break."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "You yourself have to change first, or nothing will change for you!"
    },
    {
        "anime": "Gintama",
        "character": "Okita Sougo",
        "quote": "*talking about Shinsengumi* Every time I'm with all of you, there's always a gap. I'm different from all of you."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "For a pregnant woman to give birth, she's gotta feel the pain of pulling a watermelon out of her nostril. For an Artist to create a masterpiece, he's gotta feel the pain of pulling entire galaxies out  of his ass."
    },
    {
        "anime": "Gintama",
        "character": "Gintama",
        "quote": "Do you have any idea how stupid we are? Don't underestimate us!!!"
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "Yeah, I know. It's not good to be reading Jump at my age."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "Oh crap! Today is Jump release day! I forgot it comes out on Saturday this week! We have to go back!"
    },
    {
        "anime": "Gintama",
        "character": "Shimura Shinpachi",
        "quote": "Who the hell are they? Pedophile yakuza?"
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "Everyone's carrying something that matters. You just don't realize when you're carrying it. It's only after it slips out of your hand that you realize how heavy it was in the first place. So many times I thought that I'd never carry a load like that ever again. And yet, before I realized it, I was carrying it again. I'd feel so much better if I just got rid of it. But I just can't bring myself to do it."
    },
    {
        "anime": "Gintama",
        "character": "Obi Hajime",
        "quote": "Tears are handy for washing away troubling and sad feelings. But when you grow up, you'll learn that there are things so sad, they can never be washed away by tears. That there are painful memories that should never be washed away. So people who are truly strong laugh when they want to cry. They endure all of the pain and sorrow while laughing with everybody else."
    },
    {
        "anime": "Gintama",
        "character": "Okita Sougo",
        "quote": "Hijikata-san. I forgot my flute at the headquarters, so I'm gonna go back and get it real quick."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "Happiness depends on each person. If you think you're happy, then you must be happy."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "That's the kind of people they are. Whether it was me or not doesn't make a difference. A person falling to their doom, and without a second thought they would jump in to save them. It's impossible to just sit and let it happen. Without thinking of the consequences their bodies just move. That's what kind of idiocy is gathered here. That's the Yorozuya. Even if you forget everything else, as long as you remember that much, we're good. As long as you remember that, whomever your leader is, you guys will do fine."
    },
    {
        "anime": "Gintama",
        "character": "Kagura",
        "quote": "Gin-chan told me to pay people back double for revenge!"
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "*after Shinpachi caught up to him, while running from the police* What a nice boy you are. Have you come to return my wooden sword? That's all right. It was just a souvenir I bought on a school trip."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "Shinpachi, just remember this... We aren't friends with justice or even your sister. We're YOUR friends."
    },
    {
        "anime": "Gintama",
        "character": "Kotarō Katsura",
        "quote": "The zipper is a window to society."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "What are you, some tantrum throwing brat who forgot to buy his Jump? Having no money is like having a sinus infection. You just have to ignore it and not pick at it, and it'll go away."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "[after hitting Kagura with his motor scooter, Gintoki looks inside a vending machine slot] D-don't worry. A-all we have to do is find a t-t-time machine."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "What are you talking about? We LET you corner us."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "Life is like a mountain - you can say you've reached the top, but only after climbing back down."
    },
    {
        "anime": "Gintama",
        "character": "Tama",
        "quote": "If I were to survive, but couldn't protect what was important to me, then I might as well be dead."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "A samurai doesn't need a reason to do what's right. If you want to protect her, you must draw your sword."
    },
    {
        "anime": "Gintama",
        "character": "Kotarō Katsura",
        "quote": "Love is based on unpredictable events."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "What is it, you? Bang bang banging on people's heads like that. Are you hoping to become a tambourine player? If you don't like Shin-chan, then how about Sen-chan from secret operation?"
    },
    {
        "anime": "Gintama",
        "character": "Okita Sougo",
        "quote": "In this world, there are things you have to protect even if your hands get stained with blood."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "I'm telling you, it's just that it's soooooo lolilolilolied that it smokes. Come on, girls. One of you loan me your whistle. I'll lolly it up!"
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "What is right? What is wrong? In this mixed up world, deciding what is right and wrong is not easy. You can't just go by somebody else's rules. If you let yourself be controlled like that, you'll just become a puppet that can't make decisions on it's own. You have to live by your rules."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "Oi, oi, why are you letting them chase you, idiot?"
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "The country? the skies? You can have them. I'm busy just protecting what's right in front of me. I don't know what'll happen to me in the future, but if something has fallen at my feet, then the least I can do is pick it up."
    },
    {
        "anime": "Gintama",
        "character": "Kagura",
        "quote": "You don't need a driver's license to hit and run!"
    },
    {
        "anime": "Gintama",
        "character": "Okita Sougo",
        "quote": "Sometimes, it's necessary to look back at the past in order to move on to the future."
    },
    {
        "anime": "Gintama",
        "character": "Kirara",
        "quote": "I think that in the end, I just care a lot about myself. I was the only one that I loved and respected. That's why I was scared to know what the others thought about me. I was afraid to get hurt, so I ran away and locked myself into my shell."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "You can't just run away, especially from the things you want to forget!"
    },
    {
        "anime": "Gintama",
        "character": "Hijikata Toushirou",
        "quote": "If you run into a wall and pretend it doesn't exist, you'll never make progress. The wall will never change, so you're the one who has to change."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "I don't have anything anymore, but if there's something on the floor, I'll pick it up."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "Don't worry. When people break their old selves they embark a journey to find their new selves."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "No matter whether you win or not, there's no meaning to war."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "We've got nothing left at home but salt and sugar."
    },
    {
        "anime": "Gintama",
        "character": "Sakamoto Tatsuma",
        "quote": "Planets are just places for people to stand on. Planets are just rocks. It takes people to make it a world. You can have as many \"Earths\" as you want. I only care about what's inside."
    },
    {
        "anime": "Gintama",
        "character": "Ichi Terakado",
        "quote": "There’s no such thing as parents who don’t think about their children. But there are few children who understand their parents feelings."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "Trying to shoulder the burden all by yourself? Don't be a stranger. Weep and ask for help. Lean on me with your runny nose. Cry when you feel like crying. Laugh when you feel like laughing. When you're tearing up with an ugly face, I'll give you a good cry with an uglier face. When you're laughing so hard your stomach hurts, I'll laugh in a louder voice. That's how it should be. It's far better to get dirty while living true to yourself, than to throw away yourself and die a clean death."
    },
    {
        "anime": "Gintama",
        "character": "Takasugi Shinsuke",
        "quote": "The only people who say that money doesn't matter in this world are the ones with lots of it."
    },
    {
        "anime": "Gintama",
        "character": "Shimura Shinpachi",
        "quote": "[Shinpachi and Kagura are stuck in a trashcan, and have been pushed onto the train tracks. Shinpachi sees a train coming]This timing's just like some manga!"
    },
    {
        "anime": "Gintama",
        "character": "Matsu's Husband",
        "quote": "Matsu, you said that people and fireworks bloom like beautiful flowers for an instant and then fade away. That may be true, but Matsu, even if it's only for a moment, I want you to bloom by my side and when you fade away... do so at my side. In return, I will... make beautiful flowers bloom by your side again and again."
    },
    {
        "anime": "Gintama",
        "character": "Shimura Shinpachi",
        "quote": "There's no short-cut to becoming strong. Even if you try to look strong on the outside, that thin layer will soon fall off."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "If we're unable to climb down the mountain, then we won't know whether there's another mountain to climb up."
    },
    {
        "anime": "Gintama",
        "character": "Gintama",
        "quote": "Do you have any idea how stupid we are? Don't underestimate us!!!\n"
    },
    {
        "anime": "Gintama",
        "character": "Hijikata Toushirou",
        "quote": "THERE'S NOT ENOUGH MAYONNAISE!"
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "They have a one-eye bandaged member, so we'll be better and have a two-eye bandaged member!"
    },
    {
        "anime": "Gintama",
        "character": "Okita Sougo",
        "quote": "End your sentences in \"Woof\" please."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "It may be tough now, but the worst is surely yet to come. Keep that in mind, and you'll be fine."
    },
    {
        "anime": "Gintama",
        "character": "Kagura",
        "quote": "Kids these days just want to stuff their faces and make sweet love. At least that's what Gin-chan says."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "Having no money is like having a sinus infection. You just ignore it and it goes away."
    },
    {
        "anime": "Gintama",
        "character": "Kotarō Katsura",
        "quote": "Eyebrow Zombies... How about we call them Zombrows?"
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "A life without gambling is like sushi without wasabi!"
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "When a woman says something's cute, a man just can't trust it."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "Listen up! Let's say you drink too much strawberry milk, and have to use the bathroom in the middle of the night. But it's cold outside your bed. You don't want to get up, but the urge to urinate is just too strong! You make up your mind to go! You run to the bathroom, stand in front of the toilet, and let loose! You think that all your life has led to this moment! But then you realize! It isn't the bathroom, you're still in bed! That feeling of lukewarm wetness spreads like wildfire! But you don't stop! You can't stop! That's what I'm talking about! THAT'S THE TRUTH OF THE STRAWBERRY MILK! DO YOU GET IT!?"
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "*staring at his hand in the toilet* Do you know why people have two hands? That's because..."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "*Gintoki stopped by a metal detector* Could it be that this can even detect the blade of the soul?"
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "Every since childhood we've dreamed of being pirates. We're looking for the fabled treasure they call \"One Pack\", right Zura? (One Piece parody)"
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "Listen up! What we need is this! Yes, calcium! If we have enough calcium, we can do anything!"
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "That's a good attitude. You should hate me more, curse me more, and detest me! Then you should take the power of that hatred and use it to survive in this rotten world. (parody of Naruto, Itachi)"
    },
    {
        "anime": "Gintama",
        "character": "Kotarō Katsura",
        "quote": "It's not Zura. IT'S KATSURA!"
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "Oi, oi. Why do you have red eyes? Have you been playing Tetris all night?"
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "Man, I wish I had a Bankai or something.."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "If you die, don't come crying to me about it."
    },
    {
        "anime": "Gintama",
        "character": "Kagura",
        "quote": "Whether doing good or evil, I will be the boss. "
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "I don't have anything anymore, but if there's something on the floor, I'll pick it up. "
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "The Other Side of the Other Side of the Other Side would be the Other Side. "
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "It's often said, \"People who are similar can be called friends\", right? You haven't been making a good life for yourself, have you? Well, I guess I'm no better.. People don't try to make a life that they can't be proud of... They have the intention of staying on the straight path, but out of blue, they're in the dirt. But, even so, with heart and soul you try to brake through. There will be a day, that even dirt will dry and fall off.\r\n\r\n(Gintoki to Catherine\r\n\"Gintama chapter 24, page 19\")"
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "I've told you, this isn't a cigarette. It's a lollipop!\r\n  "
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "Listen up, I don't care what you punks do around the universe. But with this, my sword… anywhere it can reach, is part of my country! Asses who blunder in and violate my things… whether it be a Shogun, whether it be space pirates, whether it be a meteorite - I'll destroy them!! \r\n\r\n"
    },
    {
        "anime": "Gintama",
        "character": "Shimura Tae",
        "quote": "*To Shinpachi* When your friend is crying, cry with him. When your friend is worried, you should worry with him. And when your friend has an awkward bowel movement, then you must have an awkward bowel movement too, Shin-chan. If you are a friend, you should be able to share the other's pain, no matter what. And Shin-chan, if your friend goes down the wrong path... Then, you must stop your friend, even if it ruins your friendship. That is true samurai friendship.\r\n"
    },
    {
        "anime": "Gintama",
        "character": "Sakamoto Tatsuma",
        "quote": "Planets are just places for people to stand on. Planets are just rocks. It takes people to make it a world. You can have as many \"\"Earths\"\" as you want. I only care about what's inside."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "It's often said, \"\"People who are similar can be called friends\"\", right? You haven't been making a good life for yourself, have you? Well, I guess I'm no better.. People don't try to make a life that they can't be proud of... They have the intention of staying on the straight path, but out of blue, they're in the dirt. But, even so, with heart and soul you try to brake through. There will be a day, that even dirt will dry and fall off."
    },
    {
        "anime": "Gintama",
        "character": "Okita Sougo",
        "quote": "End your sentences in \"\"Woof\"\" please."
    },
    {
        "anime": "Gintama",
        "character": "Gintoki Sakata",
        "quote": "Every since childhood we've dreamed of being pirates. We're looking for the fabled treasure they call \"\"One Pack\"\", right Zura? (One Piece parody)"
    },
    {
        "anime": "Naruto",
        "character": "Naruto Uzumaki",
        "quote": "The many lives lost during long years of conflict... because of those selfless sacrifices, we are able to bathe in peace and prosperity now. To ingrain this history within the new generation will be a vital cog in helping to maintain the peace."
    },
    {
        "anime": "Attack On Titan",
        "character": "Annie Leonhardt",
        "quote": "Sometimes you have days like this. Days where the most trivial little thing... Ends up getting you wrapped up in some big, annoying trouble."
    },
    {
        "anime": "Attack On Titan",
        "character": "Annie Leonhardt",
        "quote": "All day, I've had to sit in the stench of cigarettes and alcohol. Every single person I met today was drinking and smoking. If they weren't, they were doing drugs. Well, except for Wayne. I've... had enough of it."
    },
    {
        "anime": "Attack On Titan",
        "character": "Carly Stratmann",
        "quote": "They don't know that once you lose something, you can never get it back again."
    },
    {
        "anime": "Attack On Titan",
        "character": "Annie Leonhardt",
        "quote": "What must be done... Must be done. No matter what. Complete your mission. You were born into this world so that you could complete your mission."
    },
    {
        "anime": "Re:Zero",
        "character": "Crusch Karsten",
        "quote": "Stand up! lift your faces! Take up your weapons! Look at that boy. He's so weak and fragile a breath could blow him away and he's unarmed! He is a powerless boy, whose defeat I have seen with my own eyes! He's weaker than anyone else here! Yet he's shouting louder than anyone that we can still do this so how can we sit down, with downcast gaze? If our weakest man has not given up how is kneeling in defeat acceptable for us? Did you come this far to wallow in shame?"
    },
    {
        "anime": "Re:Zero",
        "character": "Subaru Natsuki",
        "quote": "I have no Strength, but I want it all. I have no Knowledge, but all I do is dream. There's nothing I can do, but I struggle in vain"
    },
    {
        "anime": "Re:Zero",
        "character": "Wilhelm van Astrea",
        "quote": "Even if you have regrets, even if you have remorse, you must fight. If you have made the decision for yourself to fight, to struggle, then fight with all you have. Do not give up for one second, one moment, or one instant. Cling greedily to the victory you have within your sight. If you can still stand, if your fingers still move, if all your teeth have not broken, stand and fight. You must fight!"
    },
    {
        "anime": "Re:Zero",
        "character": "Rem (re:zero)",
        "quote": "No matter what painful things happens, even when it looks like you'll lose... when no one else in the world believes in you... when you don't even believe in yourself... I will believe in you!"
    },
    {
        "anime": "Re:Zero",
        "character": "Rem (re:zero)",
        "quote": "Ever since that fiery night, my time has been stopped. But it was you who melted my frozen heart and kindly made my stopped time begin to move forward again."
    },
    {
        "anime": "Re:Zero",
        "character": "Rem (re:zero)",
        "quote": "When you said that you hate yourself, it made me want to tell you all the wonderful things I know about you."
    },
    {
        "anime": "Re:Zero",
        "character": "Subaru Natsuki",
        "quote": "I finally remembered why I'm here to begin with. I'll kill you, you shitbag! I won't let you play your trump card! I'll blow you away and get a happy ending."
    },
    {
        "anime": "Re:Zero",
        "character": "Subaru Natsuki",
        "quote": "All those times I got hurt, all the crying I did, all the pain I felt, all the fighting I did with my life at stake... And my reward was her name and a single smile. Jeez... Talk about unequal compensation."
    },
    {
        "anime": "Re:Zero",
        "character": "Subaru Natsuki",
        "quote": "I guess, as long as I have life, all I can do is fight with all my might."
    },
    {
        "anime": "Re:Zero",
        "character": "Rem (re:zero)",
        "quote": "I love it when you stroke my hair. I feel as if we can understand each other through the contact between your hand and my hair. I love your voice. Just hearing you say one word makes my heart feel warmer. I love your eyes. Normally, they look stern,  but when you're being kind to someone,  I love the way they soften. I love your fingers. For a boy, you have such lovely fingers. But when they clutch me, I know they are the strong, slender fingers of a man. I love the way you walk. When we walk together, I love the way you occasionally turn, to make sure I keep up. I love the way you look when you sleep. You look unguarded, like an infant, and your eyelashes are on the long side. When I touch your cheek, you calm down... And when I playfully touch your lips, you don't even notice... And it makes my heart ache terribly. I love you."
    },
    {
        "anime": "Re:Zero",
        "character": "Subaru Natsuki",
        "quote": "It was rough. It was so painful. I was so scared. I was so sad. It hurt so much, I thought I'd die. I tried so hard... I tired so hard! I was so desperate, so desperate to make everything right! It's the truth. I've honestly never tried so hard at anything in my life! Because I loved this place... Because it was so important to me! I was so desperate to get back. I was scared... I was so scared! I didn't want those eyes looking at me like that again... And I hated myself so much for feeling that way!"
    },
    {
        "anime": "Re:Zero",
        "character": "Subaru Natsuki",
        "quote": "I'm not sure what you're talking about, but to atone for that you got mad and decided to do this alone? Rem... Super slap! For starters, are you dumb? No, you are dumb! Listen, where I'm from there's a saying, \"\"3 heads are better than 1.\"\" Wait, is it 2 heads? Whatever, the point is, 3 heads, thinking together are harder to break than only 1 arrow. It means you should rely on those around you instead of thinking about stuff alone!"
    },
    {
        "anime": "Re:Zero",
        "character": "Subaru Natsuki",
        "quote": "While we talk,  look forward to making up for all the time you've wasted looking back! We can start by talking about tomorrow. You can say anything like, whether you'll make Japanese or Western style breakfast tomorrow, or whether you'll put on your right or left shoe first. It can be something silly like that. No matter how silly it is, you can talk about tomorrow because you have a tomorrow."
    },
    {
        "anime": "Code Geass",
        "character": "Shin Hyuga Shaing",
        "quote": "Belief in others is an illusion concocted by the clever to exploit the stupid."
    },
    {
        "anime": "Code Geass",
        "character": "Lelouch Lamperouge",
        "quote": "The ideal tool for controlling people is fear. And nothing overwhelms people more than an unseen fear."
    },
    {
        "anime": "One Piece",
        "character": "Brook",
        "quote": "What keeps me alive in this world is neither bodily organs nor muscles, it’s my soul."
    },
    {
        "anime": "One Piece",
        "character": "Kyros",
        "quote": "This pain is nothing when compared to the pain I’ve received in the past 12 years."
    },
    {
        "anime": "One Piece",
        "character": "Marshall D. Teach",
        "quote": "Let the heavens deal with life and death, even the most fearful lose to that… let’s live for another moment."
    },
    {
        "anime": "One Piece",
        "character": "Jinbe",
        "quote": "It is a sadtruththat greater the authority a person possesses, the more he tends tofearchange."
    },
    {
        "anime": "One Piece",
        "character": "Roronoa Zoro",
        "quote": "If I lose to someone as pitiful as you, with such a small injury… my fate is already sealed."
    },
    {
        "anime": "One Piece",
        "character": "Roronoa Zoro",
        "quote": "I’m going to be the world’s greatest swordsman! All I have left is my destiny! My name may be infamous…but it’s gonna shake the world!"
    },
    {
        "anime": "One Piece",
        "character": "Eustass Kid",
        "quote": "Compared to the “righteous” greed of the rulers, the criminals of the world seem much more honorable. When scum rules the world, only more scum is born."
    },
    {
        "anime": "One Piece",
        "character": "Roronoa Zoro",
        "quote": "If I die here, then I’m a man that could only make it this far."
    },
    {
        "anime": "Re:Zero",
        "character": "Subaru Natsuki",
        "quote": "I did nothing. I have never done a single thing worth mentioning."
    },
    {
        "anime": "Re:Zero",
        "character": "Subaru Natsuki",
        "quote": "I have no strength, but I want it all. I have no knowledge, but all I do is dream. There's nothing I can do, but I struggle in vain!"
    },
    {
        "anime": "Re:Zero",
        "character": "Subaru Natsuki",
        "quote": "It's amazing that I can live like this and not feel ashamed."
    },
    {
        "anime": "One Piece",
        "character": "Roronoa Zoro",
        "quote": "Only those who have suffered long, can see the light within the shadows."
    },
    {
        "anime": "One Piece",
        "character": "Aokiji",
        "quote": "This thing called Justice…changes its shape depending on where you stand."
    },
    {
        "anime": "One Piece",
        "character": "Monkey D. Garp",
        "quote": "I have no sympathy for criminals but for my family, I do."
    },
    {
        "anime": "One Piece",
        "character": "Dracule Mihawk to Roronoa Zoro",
        "quote": "Find yourself and your true world. Become stronger! No matter how long it takes, I will await you in my strongest form. Surpass this sword! Surpass me!"
    },
    {
        "anime": "Attack On Titan",
        "character": "Armin Arlert",
        "quote": "To surpass monsters, you must be willing to abandon your humanity."
    },
    {
        "anime": "Attack On Titan",
        "character": "Armin Arlert",
        "quote": "We're going to explore the outside world someday, right? Far beyond these walls, there’s flaming water land made of ice, and fields of sand spread wide. It’s the world my parents wanted to go to."
    },
    {
        "anime": "Attack On Titan",
        "character": "Armin Arlert",
        "quote": "Willpower alone isn’t enough in battle."
    },
    {
        "anime": "Attack On Titan",
        "character": "Armin Arlert",
        "quote": "I don’t like the terms good person or bad person because it’s impossible to be entirely good to everyone, or entirely bad to everyone. To some, you are a good person, while to others you are a bad person."
    },
    {
        "anime": "Attack On Titan",
        "character": "Armin Arlert",
        "quote": "People are crazy for believing that these walls will protect us forever. Even though the walls have been intact for the past 100 years, there’s nothing that can guarantee they won’t be broken down today."
    },
    {
        "anime": "Attack On Titan",
        "character": "Armin Arlert",
        "quote": "I think there are times people have to die… even if I don’t like it."
    },
    {
        "anime": "Re:Zero",
        "character": "Roswaal L. Mathers",
        "quote": "When those on top move, the people move. When the people move, things move."
    },
    {
        "anime": "One Piece",
        "character": "Roronoa Zoro",
        "quote": "Well, how about this. My “luck” versus this thing’s “curse”… wanna see what’s stronger…? If I lose, then I’m just that much of a man anyways…"
    },
    {
        "anime": "One Piece",
        "character": "Jinbe",
        "quote": "You can’t bring back what you’ve lost, think about what you have now!"
    }
]

export default thoughts;