// ==================== CARD DATA ====================
const CARDS = [
    {
        name: "Jesus Christ",
        title: "Son of God · The Messiah",
        category: "Divine",
        rarity: "Legendary",
        symbol: "✝",
        image: "images/jesus.jpg",
        gradient: "linear-gradient(135deg, #1a0a00 0%, #3d1500 20%, #6b2000 40%, #8b3000 60%, #ffd700 85%, #fff4b0 100%)",
        stats: { faith: 10, courage: 10, wisdom: 10, miracles: 10 },
        ability: { name: "Salvation", desc: "Conquers death and redeems all of humanity through divine love" },
        verse: "\"For God so loved the world that He gave His only begotten Son, that whoever believes in Him should not perish but have everlasting life.\"",
        reference: "John 3:16"
    },
    {
        name: "Virgin Mary",
        title: "Theotokos · Mother of God",
        category: "Theotokos",
        rarity: "Legendary",
        symbol: "☆",
        image: "images/mary.jpg",
        gradient: "linear-gradient(135deg, #0a0a2e 0%, #1a1a4e 30%, #1e3a6e 50%, #2a4a8e 70%, #ffd700 95%)",
        stats: { faith: 10, courage: 10, wisdom: 10, miracles: 10 },
        ability: { name: "Intercession", desc: "Protects and prays for all the faithful with a mother's unending love" },
        verse: "\"Hail, full of grace, the Lord is with you; blessed are you among women!\"",
        reference: "Luke 1:28"
    },
    {
        name: "Moses",
        title: "Deliverer of Israel",
        category: "Prophet",
        rarity: "Legendary",
        symbol: "⛰",
        image: "images/moses.jpg",
        gradient: "linear-gradient(135deg, #0a1628 0%, #0d2847 25%, #1a4a70 50%, #c8a050 75%, #ffd700 100%)",
        stats: { faith: 10, courage: 10, wisdom: 10, miracles: 10 },
        ability: { name: "Red Sea", desc: "Parts any obstacle — no barrier can stand against God's appointed deliverer" },
        verse: "\"And Moses stretched out his hand over the sea; and the Lord caused the sea to go back.\"",
        reference: "Exodus 14:21"
    },
    {
        name: "Abraham",
        title: "Father of Nations",
        category: "Patriarch",
        rarity: "Legendary",
        symbol: "★",
        image: "images/abraham.jpg",
        gradient: "linear-gradient(135deg, #0a0a1e 0%, #1a1035 30%, #2a1a50 50%, #daa520 80%, #ffd700 100%)",
        stats: { faith: 10, courage: 8, wisdom: 9, miracles: 7 },
        ability: { name: "Covenant", desc: "Establishes an eternal covenant — blessings multiply through every generation" },
        verse: "\"And he believed in the Lord, and He accounted it to him for righteousness.\"",
        reference: "Genesis 15:6"
    },
    {
        name: "King David",
        title: "Man After God's Heart",
        category: "King",
        rarity: "Legendary",
        symbol: "♔",
        image: "images/david.jpg",
        gradient: "linear-gradient(135deg, #1a0a2e 0%, #2d1050 25%, #4a1a7a 50%, #8b6914 75%, #ffd700 100%)",
        stats: { faith: 9, courage: 10, wisdom: 8, miracles: 7 },
        ability: { name: "Giant Slayer", desc: "Defeats enemies of any size — faith overcomes the mightiest foe" },
        verse: "\"The Lord does not save with sword and spear; for the battle is the Lord's.\"",
        reference: "1 Samuel 17:47"
    },
    {
        name: "Elijah",
        title: "Prophet of Fire",
        category: "Prophet",
        rarity: "Legendary",
        symbol: "🔥",
        image: "images/elijah.jpg",
        gradient: "linear-gradient(135deg, #1a0500 0%, #3d0a00 25%, #7a2000 45%, #d4600a 65%, #ff8c00 80%, #ffd700 100%)",
        stats: { faith: 10, courage: 9, wisdom: 8, miracles: 10 },
        ability: { name: "Fire from Heaven", desc: "Calls down holy fire — God answers with undeniable power from above" },
        verse: "\"Then the fire of the Lord fell and consumed the burnt sacrifice.\"",
        reference: "1 Kings 18:38"
    },
    {
        name: "Saint Paul",
        title: "Apostle to the Gentiles",
        category: "Apostle",
        rarity: "Legendary",
        symbol: "⚔",
        image: "images/paul.jpg",
        gradient: "linear-gradient(135deg, #0a0a1a 0%, #1a1030 25%, #2a1a50 40%, #5a2a80 60%, #daa520 85%, #ffd700 100%)",
        stats: { faith: 10, courage: 10, wisdom: 10, miracles: 8 },
        ability: { name: "Conversion", desc: "Transforms hearts from darkness to light through the power of the Gospel" },
        verse: "\"I can do all things through Christ who strengthens me.\"",
        reference: "Philippians 4:13"
    },
    {
        name: "Noah",
        title: "Builder of the Ark",
        category: "Patriarch",
        rarity: "Epic",
        symbol: "🕊",
        image: "images/noah.jpg",
        gradient: "linear-gradient(135deg, #0a1a2e 0%, #0d2a4e 30%, #1a4a7a 50%, #3a7ab0 70%, #60a5fa 90%)",
        stats: { faith: 9, courage: 9, wisdom: 8, miracles: 8 },
        ability: { name: "The Ark", desc: "Saves the faithful from destruction — a refuge in the midst of judgment" },
        verse: "\"Thus Noah did; according to all that God commanded him, so he did.\"",
        reference: "Genesis 6:22"
    },
    {
        name: "Daniel",
        title: "Lion's Den Survivor",
        category: "Prophet",
        rarity: "Epic",
        symbol: "🦁",
        image: "images/daniel.jpg",
        gradient: "linear-gradient(135deg, #1a0a1e 0%, #2d1040 25%, #4a1a6a 45%, #7a3aaa 65%, #a855f7 85%)",
        stats: { faith: 10, courage: 10, wisdom: 10, miracles: 9 },
        ability: { name: "Unshakeable Faith", desc: "Immune to all threats — God shuts the mouths of every adversary" },
        verse: "\"My God sent His angel and shut the lions' mouths.\"",
        reference: "Daniel 6:22"
    },
    {
        name: "Solomon",
        title: "The Wisest King",
        category: "King",
        rarity: "Epic",
        symbol: "👁",
        image: "images/solomon.jpg",
        gradient: "linear-gradient(135deg, #0a0a20 0%, #1a1a40 25%, #2a2a60 45%, #5050a0 65%, #8080e0 85%)",
        stats: { faith: 7, courage: 6, wisdom: 10, miracles: 5 },
        ability: { name: "Divine Wisdom", desc: "Reveals hidden knowledge — discerns truth that others cannot see" },
        verse: "\"God gave Solomon wisdom and exceedingly great understanding.\"",
        reference: "1 Kings 4:29"
    },
    {
        name: "Saint Peter",
        title: "The Rock of the Church",
        category: "Apostle",
        rarity: "Epic",
        symbol: "🗝",
        image: "images/peter.jpg",
        gradient: "linear-gradient(135deg, #0a1020 0%, #1a2040 25%, #2a3060 45%, #5060a0 65%, #8898d0 85%)",
        stats: { faith: 9, courage: 8, wisdom: 7, miracles: 9 },
        ability: { name: "Rock Foundation", desc: "Unbreakable foundation — upon this rock the church stands forever" },
        verse: "\"You are Peter, and on this rock I will build My church.\"",
        reference: "Matthew 16:18"
    },
    {
        name: "Joseph",
        title: "Dreamer of Dreams",
        category: "Patriarch",
        rarity: "Epic",
        symbol: "🌾",
        image: "images/joseph.jpg",
        gradient: "linear-gradient(135deg, #1a1a0a 0%, #2a2a10 25%, #4a4a1a 45%, #7a7a30 65%, #a0a050 80%, #c0c060 100%)",
        stats: { faith: 9, courage: 8, wisdom: 10, miracles: 7 },
        ability: { name: "Dream Interpreter", desc: "Foresees the future — God reveals hidden plans through divine visions" },
        verse: "\"You meant evil against me; but God meant it for good.\"",
        reference: "Genesis 50:20"
    },
    {
        name: "Joshua",
        title: "Conqueror of Canaan",
        category: "Leader",
        rarity: "Epic",
        symbol: "⚔",
        image: "images/joshua.jpg",
        gradient: "linear-gradient(135deg, #1a0a0a 0%, #3a1010 25%, #5a2020 45%, #8a4040 65%, #b06060 85%)",
        stats: { faith: 9, courage: 10, wisdom: 8, miracles: 9 },
        ability: { name: "Jericho", desc: "Destroys fortifications — no wall stands when God fights the battle" },
        verse: "\"Be strong and of good courage; do not be afraid, for the Lord your God is with you.\"",
        reference: "Joshua 1:9"
    },
    {
        name: "Saint John",
        title: "The Beloved Disciple",
        category: "Apostle",
        rarity: "Epic",
        symbol: "🦅",
        image: "images/john.jpg",
        gradient: "linear-gradient(135deg, #0a0a1e 0%, #0a1a3e 25%, #1a3a6e 45%, #3a6aae 65%, #5a90e0 85%)",
        stats: { faith: 10, courage: 8, wisdom: 10, miracles: 7 },
        ability: { name: "Revelation", desc: "Reveals divine mysteries — sees beyond the veil into heavenly glory" },
        verse: "\"Now there was leaning on Jesus' bosom one of His disciples, whom Jesus loved.\"",
        reference: "John 13:23"
    },
    {
        name: "Samson",
        title: "Mighty Judge of Israel",
        category: "Judge",
        rarity: "Rare",
        symbol: "💪",
        image: "images/samson.jpg",
        gradient: "linear-gradient(135deg, #1a0a00 0%, #3a1a0a 25%, #5a3010 45%, #8a5020 65%, #b07030 85%)",
        stats: { faith: 7, courage: 10, wisdom: 5, miracles: 8 },
        ability: { name: "Strength of God", desc: "Unleashes supernatural strength — topples the pillars of the enemy" },
        verse: "\"O Lord God, remember me, I pray! Strengthen me, I pray, just this once.\"",
        reference: "Judges 16:28"
    },
    {
        name: "Esther",
        title: "Queen of Courage",
        category: "Heroine",
        rarity: "Rare",
        symbol: "👑",
        image: "images/esther.jpg",
        gradient: "linear-gradient(135deg, #1a0a1a 0%, #3a1030 25%, #5a2050 45%, #8a4080 65%, #b060a0 85%)",
        stats: { faith: 9, courage: 10, wisdom: 8, miracles: 6 },
        ability: { name: "For Such a Time", desc: "Perfect divine timing — raised up for this exact moment in history" },
        verse: "\"Who knows whether you have come to the kingdom for such a time as this?\"",
        reference: "Esther 4:14"
    },
    {
        name: "Isaiah",
        title: "The Messianic Prophet",
        category: "Prophet",
        rarity: "Rare",
        symbol: "📜",
        image: "images/isaiah.jpg",
        gradient: "linear-gradient(135deg, #0a0a1a 0%, #1a1a30 25%, #2a2a50 45%, #4a4a80 65%, #6a6ab0 85%)",
        stats: { faith: 9, courage: 8, wisdom: 10, miracles: 6 },
        ability: { name: "Prophecy", desc: "Foretells the coming of the Messiah — words that echo through eternity" },
        verse: "\"He was wounded for our transgressions, He was bruised for our iniquities.\"",
        reference: "Isaiah 53:5"
    },
    {
        name: "Jonah",
        title: "The Reluctant Prophet",
        category: "Prophet",
        rarity: "Uncommon",
        symbol: "🐋",
        image: "images/jonah.jpg",
        gradient: "linear-gradient(135deg, #0a1a1a 0%, #0a2a2a 25%, #1a4a4a 45%, #2a6a6a 65%, #3a8a8a 85%)",
        stats: { faith: 6, courage: 5, wisdom: 7, miracles: 8 },
        ability: { name: "Second Chance", desc: "Receives a second calling — God's grace pursues the reluctant heart" },
        verse: "\"Salvation is of the Lord.\"",
        reference: "Jonah 2:9"
    },
    // ==================== NEW CHARACTERS ====================
    {
        name: "Saint Mark",
        title: "Founder of the Coptic Church",
        category: "Apostle",
        rarity: "Legendary",
        image: "images/mark.jpg",
        stats: { faith: 10, courage: 10, wisdom: 9, miracles: 8 },
        ability: { name: "Apostolic Foundation", desc: "Established the See of Alexandria — the root of the Coptic Orthodox Church" },
        verse: "\"Go into all the world and preach the gospel to every creature.\"",
        reference: "Mark 16:15"
    },
    {
        name: "Pope Athanasius",
        title: "Defender of the Faith",
        category: "Saint",
        rarity: "Legendary",
        image: "images/athanasius.jpg",
        stats: { faith: 10, courage: 10, wisdom: 10, miracles: 7 },
        ability: { name: "Athanasius Contra Mundum", desc: "Stood alone against the world to defend the divinity of Christ" },
        verse: "\"The Son of God became man so that we might become God.\"",
        reference: "On the Incarnation"
    },
    {
        name: "Saint Anthony",
        title: "Father of Monasticism",
        category: "Saint",
        rarity: "Legendary",
        image: "images/anthony.jpg",
        stats: { faith: 10, courage: 9, wisdom: 10, miracles: 9 },
        ability: { name: "Desert Father", desc: "Conquered every temptation through prayer — the pioneer of monastic life" },
        verse: "\"I saw the snares of the enemy spread out and I said, who can get past them? Then I heard a voice saying, humility.\"",
        reference: "Life of Anthony"
    },
    {
        name: "Saint George",
        title: "The Dragon Slayer",
        category: "Saint",
        rarity: "Legendary",
        image: "images/george.jpg",
        stats: { faith: 10, courage: 10, wisdom: 7, miracles: 9 },
        ability: { name: "Dragon Slayer", desc: "Defeated evil with unwavering faith — a prince among the martyrs" },
        verse: "\"Be strong in the Lord and in the power of His might.\"",
        reference: "Ephesians 6:10"
    },
    {
        name: "Jacob",
        title: "Israel · Father of Twelve Tribes",
        category: "Patriarch",
        rarity: "Epic",
        image: "images/jacob.jpg",
        stats: { faith: 8, courage: 7, wisdom: 8, miracles: 7 },
        ability: { name: "Wrestling with God", desc: "Wrestled the Man and prevailed — transformed from deceiver to Israel" },
        verse: "\"I will not let You go unless You bless me!\"",
        reference: "Genesis 32:26"
    },
    {
        name: "Samuel",
        title: "Prophet & King-Maker",
        category: "Prophet",
        rarity: "Epic",
        image: "images/samuel.jpg",
        stats: { faith: 10, courage: 8, wisdom: 10, miracles: 7 },
        ability: { name: "Anointing", desc: "Heard God's voice as a child — anointed the first kings of Israel" },
        verse: "\"Speak, Lord, for Your servant hears.\"",
        reference: "1 Samuel 3:9"
    },
    {
        name: "Elisha",
        title: "Successor of Elijah",
        category: "Prophet",
        rarity: "Epic",
        image: "images/elisha.jpg",
        stats: { faith: 10, courage: 8, wisdom: 9, miracles: 10 },
        ability: { name: "Double Portion", desc: "Received twice the spirit of Elijah — performed miracles beyond count" },
        verse: "\"Please let a double portion of your spirit be upon me.\"",
        reference: "2 Kings 2:9"
    },
    {
        name: "Mary Magdalene",
        title: "First Witness of the Resurrection",
        category: "Heroine",
        rarity: "Epic",
        image: "images/magdalene.jpg",
        stats: { faith: 10, courage: 9, wisdom: 7, miracles: 8 },
        ability: { name: "First Witness", desc: "First to see the Risen Lord — Apostle to the Apostles" },
        verse: "\"I have seen the Lord.\"",
        reference: "John 20:18"
    },
    {
        name: "Saint Matthew",
        title: "Evangelist & Tax Collector",
        category: "Apostle",
        rarity: "Epic",
        image: "images/matthew.jpg",
        stats: { faith: 9, courage: 7, wisdom: 10, miracles: 6 },
        ability: { name: "Gospel Writer", desc: "Left everything to follow Christ — recorded the words of the Messiah" },
        verse: "\"Follow Me. And he arose and followed Him.\"",
        reference: "Matthew 9:9"
    },
    {
        name: "Saint Stephen",
        title: "First Christian Martyr",
        category: "Martyr",
        rarity: "Epic",
        image: "images/stephen.jpg",
        stats: { faith: 10, courage: 10, wisdom: 8, miracles: 7 },
        ability: { name: "Crown of Martyrdom", desc: "Saw heaven open while being stoned — forgave his killers like Christ" },
        verse: "\"Lord, do not charge them with this sin.\"",
        reference: "Acts 7:60"
    },
    {
        name: "Saint Mina",
        title: "The Wonder Worker",
        category: "Saint",
        rarity: "Epic",
        image: "images/mina.jpg",
        stats: { faith: 10, courage: 10, wisdom: 7, miracles: 10 },
        ability: { name: "Wonder Worker", desc: "Performs countless miracles — the beloved Egyptian saint who answers prayers" },
        verse: "\"Be faithful until death, and I will give you the crown of life.\"",
        reference: "Revelation 2:10"
    },
    {
        name: "Adam",
        title: "First Man · Father of Humanity",
        category: "Patriarch",
        rarity: "Rare",
        image: "images/adam.jpg",
        stats: { faith: 7, courage: 7, wisdom: 6, miracles: 8 },
        ability: { name: "Garden of Eden", desc: "First to walk with God in paradise — the origin of all humanity" },
        verse: "\"So God created man in His own image; in the image of God He created him.\"",
        reference: "Genesis 1:27"
    },
    {
        name: "Sarah",
        title: "Mother of Isaac",
        category: "Matriarch",
        rarity: "Rare",
        image: "images/sarah.jpg",
        stats: { faith: 9, courage: 7, wisdom: 8, miracles: 7 },
        ability: { name: "Promise Fulfilled", desc: "Laughed at God's promise — then held the miracle child in her arms" },
        verse: "\"Is anything too hard for the Lord?\"",
        reference: "Genesis 18:14"
    },
    {
        name: "Ruth",
        title: "The Faithful Moabite",
        category: "Heroine",
        rarity: "Rare",
        image: "images/ruth.jpg",
        stats: { faith: 10, courage: 8, wisdom: 7, miracles: 5 },
        ability: { name: "Loyal Devotion", desc: "Chose God and her mother-in-law over comfort — ancestor of King David" },
        verse: "\"Where you go I will go, and where you stay I will stay. Your people will be my people and your God my God.\"",
        reference: "Ruth 1:16"
    },
    {
        name: "Deborah",
        title: "Judge & Prophetess",
        category: "Judge",
        rarity: "Rare",
        image: "images/deborah.jpg",
        stats: { faith: 9, courage: 10, wisdom: 9, miracles: 6 },
        ability: { name: "Mother of Israel", desc: "Led Israel to victory — judged the nation with wisdom under the palm tree" },
        verse: "\"I, Deborah, arose as a mother in Israel.\"",
        reference: "Judges 5:7"
    },
    {
        name: "Gideon",
        title: "Mighty Warrior of God",
        category: "Judge",
        rarity: "Rare",
        image: "images/gideon.jpg",
        stats: { faith: 8, courage: 9, wisdom: 7, miracles: 8 },
        ability: { name: "300 Warriors", desc: "Defeated a vast army with only 300 men — God fights with the few" },
        verse: "\"The Lord is with you, you mighty man of valor!\"",
        reference: "Judges 6:12"
    },
    {
        name: "Job",
        title: "The Patient Sufferer",
        category: "Patriarch",
        rarity: "Rare",
        image: "images/job.jpg",
        stats: { faith: 10, courage: 8, wisdom: 9, miracles: 5 },
        ability: { name: "Unshakeable Patience", desc: "Lost everything yet never cursed God — his faith was restored double" },
        verse: "\"The Lord gave, and the Lord has taken away; blessed be the name of the Lord.\"",
        reference: "Job 1:21"
    },
    {
        name: "Saint Thomas",
        title: "The Believing Apostle",
        category: "Apostle",
        rarity: "Rare",
        image: "images/thomas.jpg",
        stats: { faith: 8, courage: 8, wisdom: 7, miracles: 7 },
        ability: { name: "My Lord and My God", desc: "Doubt became the greatest confession — brought the Gospel to India" },
        verse: "\"My Lord and my God!\"",
        reference: "John 20:28"
    },
    {
        name: "Saint Andrew",
        title: "The First Called",
        category: "Apostle",
        rarity: "Rare",
        image: "images/andrew.jpg",
        stats: { faith: 9, courage: 9, wisdom: 7, miracles: 7 },
        ability: { name: "First Called", desc: "First disciple to follow Christ — brought his brother Peter to Jesus" },
        verse: "\"We have found the Messiah.\"",
        reference: "John 1:41"
    },
    {
        name: "Nehemiah",
        title: "Rebuilder of the Walls",
        category: "Leader",
        rarity: "Uncommon",
        image: "images/nehemiah.jpg",
        stats: { faith: 9, courage: 8, wisdom: 9, miracles: 5 },
        ability: { name: "Restore & Rebuild", desc: "Rebuilt Jerusalem's walls in 52 days — faith in action against all odds" },
        verse: "\"The God of heaven will give us success. We His servants will arise and build.\"",
        reference: "Nehemiah 2:20"
    },
    // ==================== EXPANSION PACK 2 ====================
    {
        name: "Eve",
        title: "Mother of All Living",
        category: "Matriarch",
        rarity: "Epic",
        image: "images/eve.jpg",
        stats: { faith: 7, courage: 7, wisdom: 6, miracles: 8 },
        ability: { name: "Mother of Life", desc: "First woman created — the beginning of all humanity from God's own design" },
        verse: "\"And Adam called his wife's name Eve, because she was the mother of all living.\"",
        reference: "Genesis 3:20"
    },
    {
        name: "Isaac",
        title: "Child of Promise",
        category: "Patriarch",
        rarity: "Epic",
        image: "images/isaac.jpg",
        stats: { faith: 9, courage: 8, wisdom: 8, miracles: 7 },
        ability: { name: "Promise Fulfilled", desc: "The miraculous child of laughter — God's covenant carried through faith" },
        verse: "\"God will provide for Himself the lamb for a burnt offering, my son.\"",
        reference: "Genesis 22:8"
    },
    {
        name: "Rebekah",
        title: "Bride of Faith",
        category: "Matriarch",
        rarity: "Rare",
        image: "images/rebekah.jpg",
        stats: { faith: 8, courage: 8, wisdom: 8, miracles: 6 },
        ability: { name: "Divine Appointment", desc: "Chosen by God at the well — a bride destined to carry the covenant line" },
        verse: "\"The thing comes from the Lord; we cannot speak to you either bad or good.\"",
        reference: "Genesis 24:50"
    },
    {
        name: "Rachel",
        title: "Beloved of Jacob",
        category: "Matriarch",
        rarity: "Rare",
        image: "images/rachel.jpg",
        stats: { faith: 8, courage: 7, wisdom: 7, miracles: 6 },
        ability: { name: "Enduring Love", desc: "Jacob labored fourteen years for her love — mother of Joseph and Benjamin" },
        verse: "\"So Jacob served seven years for Rachel, and they seemed only a few days to him because of the love he had for her.\"",
        reference: "Genesis 29:20"
    },
    {
        name: "Leah",
        title: "Mother of Six Tribes",
        category: "Matriarch",
        rarity: "Rare",
        image: "images/leah.jpg",
        stats: { faith: 9, courage: 7, wisdom: 7, miracles: 6 },
        ability: { name: "Seen by God", desc: "Though unloved by man, God saw her tears and blessed her abundantly" },
        verse: "\"When the Lord saw that Leah was unloved, He opened her womb.\"",
        reference: "Genesis 29:31"
    },
    {
        name: "Hannah",
        title: "Woman of Prayer",
        category: "Matriarch",
        rarity: "Rare",
        image: "images/hannah.jpg",
        stats: { faith: 10, courage: 8, wisdom: 8, miracles: 7 },
        ability: { name: "Persistent Prayer", desc: "Prayed with such fervor she was mistaken for drunk — God answered her cry" },
        verse: "\"For this child I prayed, and the Lord has granted me my petition.\"",
        reference: "1 Samuel 1:27"
    },
    {
        name: "Miriam",
        title: "Prophetess of Praise",
        category: "Prophet",
        rarity: "Rare",
        image: "images/miriam.jpg",
        stats: { faith: 8, courage: 9, wisdom: 7, miracles: 6 },
        ability: { name: "Song of Victory", desc: "Led Israel in triumphant worship at the Red Sea — the first worship leader" },
        verse: "\"Sing to the Lord, for He has triumphed gloriously!\"",
        reference: "Exodus 15:21"
    },
    {
        name: "Naomi",
        title: "Mother of Faithfulness",
        category: "Matriarch",
        rarity: "Uncommon",
        image: "images/naomi.jpg",
        stats: { faith: 8, courage: 7, wisdom: 9, miracles: 5 },
        ability: { name: "Restoration", desc: "Lost everything in Moab but found God's redemption through Ruth and Boaz" },
        verse: "\"The Lord has brought me home again.\"",
        reference: "Ruth 1:21"
    },
    {
        name: "Jeremiah",
        title: "The Weeping Prophet",
        category: "Prophet",
        rarity: "Epic",
        image: "images/jeremiah.jpg",
        stats: { faith: 10, courage: 10, wisdom: 10, miracles: 6 },
        ability: { name: "Burning Word", desc: "God's word was like fire in his bones — spoke truth even when they refused to listen" },
        verse: "\"Before I formed you in the womb I knew you; before you were born I set you apart.\"",
        reference: "Jeremiah 1:5"
    },
    {
        name: "Ezekiel",
        title: "Prophet of Visions",
        category: "Prophet",
        rarity: "Epic",
        image: "images/ezekiel.jpg",
        stats: { faith: 10, courage: 8, wisdom: 10, miracles: 9 },
        ability: { name: "Valley of Dry Bones", desc: "Prophesied life into death — the dead rose at God's command through his words" },
        verse: "\"I will put My Spirit in you, and you shall live.\"",
        reference: "Ezekiel 37:14"
    },
    {
        name: "Micah",
        title: "Prophet of Justice",
        category: "Prophet",
        rarity: "Rare",
        image: "images/micah.jpg",
        stats: { faith: 9, courage: 9, wisdom: 9, miracles: 5 },
        ability: { name: "Walk Humbly", desc: "Declared what God requires — justice, mercy, and humble walking with the Lord" },
        verse: "\"What does the Lord require of you but to do justly, love mercy, and walk humbly with your God?\"",
        reference: "Micah 6:8"
    },
    {
        name: "Caleb",
        title: "Wholehearted Warrior",
        category: "Leader",
        rarity: "Rare",
        image: "images/caleb.jpg",
        stats: { faith: 10, courage: 10, wisdom: 7, miracles: 6 },
        ability: { name: "Giant Conqueror", desc: "At 85 still strong as ever — drove out the giants and claimed his inheritance" },
        verse: "\"Give me this mountain of which the Lord spoke.\"",
        reference: "Joshua 14:12"
    },
    {
        name: "Rahab",
        title: "The Faithful Convert",
        category: "Heroine",
        rarity: "Rare",
        image: "images/rahab.jpg",
        stats: { faith: 9, courage: 10, wisdom: 7, miracles: 6 },
        ability: { name: "Scarlet Cord", desc: "Hid the spies and was saved by faith — an ancestor in the line of Christ" },
        verse: "\"I know that the Lord has given you the land.\"",
        reference: "Joshua 2:9"
    },
    {
        name: "Boaz",
        title: "The Kinsman Redeemer",
        category: "Leader",
        rarity: "Uncommon",
        image: "images/boaz.jpg",
        stats: { faith: 8, courage: 7, wisdom: 8, miracles: 5 },
        ability: { name: "Kinsman Redeemer", desc: "Redeemed Ruth and Naomi — a picture of Christ's redemptive love for the church" },
        verse: "\"The Lord repay your work, under whose wings you have come for refuge.\"",
        reference: "Ruth 2:12"
    },
    {
        name: "Jephthah",
        title: "Outcast Judge of Israel",
        category: "Judge",
        rarity: "Uncommon",
        image: "images/jephthah.jpg",
        stats: { faith: 8, courage: 10, wisdom: 6, miracles: 7 },
        ability: { name: "Outcast Victor", desc: "Rejected by family, chosen by God — defeated the Ammonites against all odds" },
        verse: "\"If You will indeed deliver the people of Ammon into my hands...\"",
        reference: "Judges 11:30"
    },
    {
        name: "Saint Barnabas",
        title: "Son of Encouragement",
        category: "Apostle",
        rarity: "Rare",
        image: "images/barnabas.jpg",
        stats: { faith: 9, courage: 8, wisdom: 8, miracles: 7 },
        ability: { name: "Encourager", desc: "Sold everything for the church — gave Paul his first chance when no one else would" },
        verse: "\"He was a good man, full of the Holy Spirit and of faith.\"",
        reference: "Acts 11:24"
    },
    {
        name: "Saint Luke",
        title: "Physician & Evangelist",
        category: "Apostle",
        rarity: "Epic",
        image: "images/luke.jpg",
        stats: { faith: 9, courage: 7, wisdom: 10, miracles: 6 },
        ability: { name: "Beloved Physician", desc: "Healed bodies and souls — wrote the most detailed account of Christ's life" },
        verse: "\"It seemed good to me also, having had perfect understanding of all things from the very first, to write to you an orderly account.\"",
        reference: "Luke 1:3"
    },
    {
        name: "Saint Timothy",
        title: "Young Bishop of Ephesus",
        category: "Apostle",
        rarity: "Rare",
        image: "images/timothy.jpg",
        stats: { faith: 9, courage: 7, wisdom: 8, miracles: 6 },
        ability: { name: "Youthful Faith", desc: "Don't let anyone look down on your youth — a young man with an old soul for God" },
        verse: "\"Let no one despise your youth, but be an example to the believers.\"",
        reference: "1 Timothy 4:12"
    },
    {
        name: "Saint Philip",
        title: "Evangelist of the Nations",
        category: "Apostle",
        rarity: "Rare",
        image: "images/philip.jpg",
        stats: { faith: 9, courage: 8, wisdom: 8, miracles: 8 },
        ability: { name: "Road Baptism", desc: "Led the Ethiopian eunuch to Christ on a desert road — the Gospel goes to Africa" },
        verse: "\"Do you understand what you are reading? How can I, unless someone guides me?\"",
        reference: "Acts 8:30-31"
    },
    {
        name: "Lazarus",
        title: "The Risen Friend of Christ",
        category: "Saint",
        rarity: "Epic",
        image: "images/lazarus.jpg",
        stats: { faith: 8, courage: 7, wisdom: 7, miracles: 10 },
        ability: { name: "Risen from Death", desc: "Dead four days yet called back to life — living proof of Christ's power over death" },
        verse: "\"Lazarus, come forth!\"",
        reference: "John 11:43"
    },
    {
        name: "Martha",
        title: "Devoted Servant of Christ",
        category: "Saint",
        rarity: "Rare",
        image: "images/martha.jpg",
        stats: { faith: 9, courage: 7, wisdom: 7, miracles: 5 },
        ability: { name: "Great Confession", desc: "Confessed Christ as Lord even before the resurrection — faith in action and word" },
        verse: "\"Yes, Lord, I believe that You are the Christ, the Son of God.\"",
        reference: "John 11:27"
    },
    {
        name: "Nicodemus",
        title: "Seeker in the Night",
        category: "Leader",
        rarity: "Rare",
        image: "images/nicodemus.jpg",
        stats: { faith: 8, courage: 7, wisdom: 9, miracles: 5 },
        ability: { name: "Born Again", desc: "Came to Jesus in secret and learned the mystery of spiritual rebirth" },
        verse: "\"Unless one is born again, he cannot see the kingdom of God.\"",
        reference: "John 3:3"
    },
    {
        name: "Zacchaeus",
        title: "The Repentant Tax Collector",
        category: "Saint",
        rarity: "Uncommon",
        image: "images/zacchaeus.jpg",
        stats: { faith: 8, courage: 6, wisdom: 7, miracles: 5 },
        ability: { name: "Joyful Repentance", desc: "Climbed a tree to see Jesus — gave half his wealth to the poor in response" },
        verse: "\"Today salvation has come to this house.\"",
        reference: "Luke 19:9"
    },
    {
        name: "Saint Marina",
        title: "Conqueror of Demons",
        category: "Martyr",
        rarity: "Legendary",
        image: "images/marina.jpg",
        stats: { faith: 10, courage: 10, wisdom: 7, miracles: 10 },
        ability: { name: "Dragon Slayer", desc: "Defeated the devil himself in prison — her prayers shattered chains and darkness" },
        verse: "\"Be strong in the Lord and in the power of His might.\"",
        reference: "Ephesians 6:10"
    },
    {
        name: "Saint Demiana",
        title: "Brave Virgin Martyr",
        category: "Martyr",
        rarity: "Epic",
        image: "images/demiana.jpg",
        stats: { faith: 10, courage: 10, wisdom: 8, miracles: 8 },
        ability: { name: "40 Virgins", desc: "Led 40 faithful women to stand firm — chose death over denying Christ" },
        verse: "\"Whoever loses his life for My sake will find it.\"",
        reference: "Matthew 16:25"
    },
    {
        name: "Saint Barbara",
        title: "Patron Saint of Protection",
        category: "Martyr",
        rarity: "Epic",
        image: "images/barbara.jpg",
        stats: { faith: 10, courage: 10, wisdom: 7, miracles: 9 },
        ability: { name: "Trinity Tower", desc: "Cut three windows in her tower for the Trinity — faith that defied her own father" },
        verse: "\"Do not fear those who kill the body but cannot kill the soul.\"",
        reference: "Matthew 10:28"
    },
    {
        name: "Pope Kyrillos VI",
        title: "Man of Prayer & Miracles",
        category: "Saint",
        rarity: "Legendary",
        image: "images/kyrillos.jpg",
        stats: { faith: 10, courage: 9, wisdom: 10, miracles: 10 },
        ability: { name: "Miraculous Prayers", desc: "Prayed and miracles happened — the beloved pope who rebuilt the cathedral of Saint Mark" },
        verse: "\"The effective, fervent prayer of a righteous man avails much.\"",
        reference: "James 5:16"
    },
    {
        name: "Saint Mercurius",
        title: "Abu Seifein · The Two-Sworded",
        category: "Martyr",
        rarity: "Legendary",
        image: "images/mercurius.jpg",
        stats: { faith: 10, courage: 10, wisdom: 7, miracles: 10 },
        ability: { name: "Two Flaming Swords", desc: "Given a divine sword by Archangel Michael — a warrior saint who fights for the faithful" },
        verse: "\"Fight the good fight of faith, lay hold on eternal life.\"",
        reference: "1 Timothy 6:12"
    },
    {
        name: "Saint Moses the Black",
        title: "From Robber to Saint",
        category: "Saint",
        rarity: "Epic",
        image: "images/moses_black.jpg",
        stats: { faith: 10, courage: 9, wisdom: 9, miracles: 8 },
        ability: { name: "Radical Transformation", desc: "From feared robber to beloved desert father — no one is beyond God's redemption" },
        verse: "\"If anyone is in Christ, he is a new creation.\"",
        reference: "2 Corinthians 5:17"
    },
    {
        name: "Archangel Michael",
        title: "Commander of the Heavenly Host",
        category: "Archangel",
        rarity: "Legendary",
        image: "images/michael.jpg",
        stats: { faith: 10, courage: 10, wisdom: 10, miracles: 10 },
        ability: { name: "Heavenly War", desc: "Cast Satan from heaven — the protector who stands guard over God's people" },
        verse: "\"Michael and his angels fought against the dragon.\"",
        reference: "Revelation 12:7"
    },
    {
        name: "Archangel Raphael",
        title: "The Healer of God",
        category: "Archangel",
        rarity: "Legendary",
        image: "images/raphael.jpg",
        stats: { faith: 10, courage: 9, wisdom: 10, miracles: 10 },
        ability: { name: "Divine Healing", desc: "Heals every affliction and guides travelers — God's medicine for body and soul" },
        verse: "\"I am Raphael, one of the seven holy angels who present the prayers of the saints.\"",
        reference: "Tobit 12:15"
    },
    {
        name: "Saint Bishoy",
        title: "Beloved of Christ",
        category: "Saint",
        rarity: "Epic",
        image: "images/bishoy.jpg",
        stats: { faith: 10, courage: 8, wisdom: 9, miracles: 9 },
        ability: { name: "Washing Christ's Feet", desc: "Washed the feet of Christ disguised as a stranger — his body remains incorrupt" },
        verse: "\"Inasmuch as you did it to one of the least of these, you did it to Me.\"",
        reference: "Matthew 25:40"
    },
    {
        name: "Pope Shenouda III",
        title: "Teacher of Generations",
        category: "Saint",
        rarity: "Legendary",
        image: "images/shenouda.jpg",
        stats: { faith: 10, courage: 10, wisdom: 10, miracles: 8 },
        ability: { name: "Shepherd of Millions", desc: "Taught the faith to an entire generation — his words still echo in every Coptic heart" },
        verse: "\"Feed my sheep.\"",
        reference: "John 21:17"
    },
    // ==================== EXPANSION PACK 3 ====================
    {
        name: "Saint John the Baptist",
        title: "Forerunner of the Messiah",
        category: "Prophet",
        rarity: "Legendary",
        image: "images/john_baptist.jpg",
        stats: { faith: 10, courage: 10, wisdom: 9, miracles: 9 },
        ability: { name: "Voice in the Wilderness", desc: "Prepared the way of the Lord — baptized Christ Himself in the Jordan" },
        verse: "\"Behold! The Lamb of God who takes away the sin of the world!\"",
        reference: "John 1:29"
    },
    {
        name: "Archangel Gabriel",
        title: "Messenger of God",
        category: "Archangel",
        rarity: "Legendary",
        image: "images/gabriel.jpg",
        stats: { faith: 10, courage: 10, wisdom: 10, miracles: 10 },
        ability: { name: "Divine Announcement", desc: "Delivered the greatest news in history — announced the birth of the Savior to the Virgin Mary" },
        verse: "\"Do not be afraid, Mary, for you have found favor with God.\"",
        reference: "Luke 1:30"
    },
    {
        name: "Aaron",
        title: "First High Priest of Israel",
        category: "Priest",
        rarity: "Epic",
        image: "images/aaron.jpg",
        stats: { faith: 8, courage: 7, wisdom: 8, miracles: 8 },
        ability: { name: "Budding Staff", desc: "His staff bloomed with almonds overnight — God's chosen priest confirmed by miracle" },
        verse: "\"And the staff of Aaron had sprouted and put forth buds, had produced blossoms and yielded ripe almonds.\"",
        reference: "Numbers 17:8"
    },
    {
        name: "King Hezekiah",
        title: "The Praying King",
        category: "King",
        rarity: "Epic",
        image: "images/hezekiah.jpg",
        stats: { faith: 10, courage: 8, wisdom: 9, miracles: 9 },
        ability: { name: "Prayer Warrior", desc: "Turned his face to the wall and prayed — God added 15 years and destroyed 185,000 enemies" },
        verse: "\"I have heard your prayer, I have seen your tears; surely I will heal you.\"",
        reference: "2 Kings 20:5"
    },
    {
        name: "King Josiah",
        title: "The Child Reformer",
        category: "King",
        rarity: "Epic",
        image: "images/josiah.jpg",
        stats: { faith: 10, courage: 9, wisdom: 8, miracles: 6 },
        ability: { name: "Book of the Law", desc: "Found the lost scriptures and tore his robes — restored the nation to God at age eight" },
        verse: "\"Because your heart was tender, and you humbled yourself before the Lord... I also have heard you.\"",
        reference: "2 Kings 22:19"
    },
    {
        name: "Enoch",
        title: "He Who Walked with God",
        category: "Patriarch",
        rarity: "Epic",
        image: "images/enoch.jpg",
        stats: { faith: 10, courage: 7, wisdom: 9, miracles: 10 },
        ability: { name: "Taken by God", desc: "Walked so closely with God that he never tasted death — translated directly to heaven" },
        verse: "\"Enoch walked with God; and he was not, for God took him.\"",
        reference: "Genesis 5:24"
    },
    {
        name: "Melchizedek",
        title: "Priest-King of Salem",
        category: "Priest",
        rarity: "Legendary",
        image: "images/melchizedek.jpg",
        stats: { faith: 10, courage: 8, wisdom: 10, miracles: 8 },
        ability: { name: "Eternal Priesthood", desc: "Without father, without mother — a priest forever, foreshadowing Christ the eternal High Priest" },
        verse: "\"You are a priest forever according to the order of Melchizedek.\"",
        reference: "Psalm 110:4"
    },
    {
        name: "Hosea",
        title: "Prophet of Unfailing Love",
        category: "Prophet",
        rarity: "Rare",
        image: "images/hosea.jpg",
        stats: { faith: 9, courage: 9, wisdom: 9, miracles: 5 },
        ability: { name: "Relentless Love", desc: "Married an unfaithful wife to show God's relentless love for His unfaithful people" },
        verse: "\"I will heal their backsliding, I will love them freely.\"",
        reference: "Hosea 14:4"
    },
    {
        name: "Amos",
        title: "The Shepherd Prophet",
        category: "Prophet",
        rarity: "Rare",
        image: "images/amos.jpg",
        stats: { faith: 9, courage: 10, wisdom: 8, miracles: 5 },
        ability: { name: "Justice Rolling", desc: "A humble shepherd who thundered against injustice — let justice roll down like waters" },
        verse: "\"But let justice run down like water, and righteousness like a mighty stream.\"",
        reference: "Amos 5:24"
    },
    {
        name: "Habakkuk",
        title: "The Questioning Prophet",
        category: "Prophet",
        rarity: "Uncommon",
        image: "images/habakkuk.jpg",
        stats: { faith: 9, courage: 8, wisdom: 9, miracles: 5 },
        ability: { name: "Watchtower Faith", desc: "Dared to question God and received an answer — the just shall live by faith" },
        verse: "\"The just shall live by his faith.\"",
        reference: "Habakkuk 2:4"
    },
    {
        name: "Zechariah",
        title: "Prophet of the Messiah's Entry",
        category: "Prophet",
        rarity: "Rare",
        image: "images/zechariah.jpg",
        stats: { faith: 9, courage: 7, wisdom: 10, miracles: 7 },
        ability: { name: "Messianic Vision", desc: "Saw the King riding on a donkey — prophesied the triumphal entry centuries before it happened" },
        verse: "\"Rejoice greatly, O daughter of Zion! Your King is coming to you, lowly and riding on a donkey.\"",
        reference: "Zechariah 9:9"
    },
    {
        name: "Malachi",
        title: "The Final Messenger",
        category: "Prophet",
        rarity: "Rare",
        image: "images/malachi.jpg",
        stats: { faith: 9, courage: 8, wisdom: 9, miracles: 5 },
        ability: { name: "Refiner's Fire", desc: "Last voice before 400 years of silence — foretold the messenger who would prepare the way" },
        verse: "\"But who can endure the day of His coming? For He is like a refiner's fire.\"",
        reference: "Malachi 3:2"
    },
    {
        name: "Abigail",
        title: "Woman of Wisdom",
        category: "Heroine",
        rarity: "Rare",
        image: "images/abigail.jpg",
        stats: { faith: 8, courage: 10, wisdom: 10, miracles: 5 },
        ability: { name: "Peacemaker", desc: "Saved her household with wisdom and courage — talked David out of bloodshed with grace" },
        verse: "\"Blessed is your advice and blessed are you, because you have kept me this day from bloodshed.\"",
        reference: "1 Samuel 25:33"
    },
    {
        name: "Jael",
        title: "Warrior of the Tent",
        category: "Heroine",
        rarity: "Rare",
        image: "images/jael.jpg",
        stats: { faith: 8, courage: 10, wisdom: 7, miracles: 6 },
        ability: { name: "Tent Peg Victory", desc: "Defeated the mighty general Sisera with a tent peg — most blessed of women in the camp" },
        verse: "\"Most blessed among women is Jael.\"",
        reference: "Judges 5:24"
    },
    {
        name: "Simeon the Elder",
        title: "He Who Held the Messiah",
        category: "Saint",
        rarity: "Epic",
        image: "images/simeon.jpg",
        stats: { faith: 10, courage: 7, wisdom: 10, miracles: 8 },
        ability: { name: "Nunc Dimittis", desc: "Waited his entire life to hold the infant Christ — then departed in perfect peace" },
        verse: "\"Lord, now You are letting Your servant depart in peace, for my eyes have seen Your salvation.\"",
        reference: "Luke 2:29-30"
    },
    {
        name: "Anna the Prophetess",
        title: "Temple Prayer Warrior",
        category: "Prophet",
        rarity: "Rare",
        image: "images/anna.jpg",
        stats: { faith: 10, courage: 7, wisdom: 9, miracles: 6 },
        ability: { name: "Lifelong Devotion", desc: "Fasted and prayed in the temple for 60 years — recognized the Redeemer at first sight" },
        verse: "\"She gave thanks to the Lord, and spoke of Him to all those who looked for redemption.\"",
        reference: "Luke 2:38"
    },
    {
        name: "The Three Holy Youth",
        title: "Furnace Survivors",
        category: "Saint",
        rarity: "Legendary",
        image: "images/three_youth.jpg",
        stats: { faith: 10, courage: 10, wisdom: 8, miracles: 10 },
        ability: { name: "Fiery Furnace", desc: "Refused to bow to any idol — walked through fire with the Son of God at their side" },
        verse: "\"Our God whom we serve is able to deliver us from the burning fiery furnace.\"",
        reference: "Daniel 3:17"
    },
    {
        name: "Cornelius",
        title: "First Gentile Convert",
        category: "Saint",
        rarity: "Rare",
        image: "images/cornelius.jpg",
        stats: { faith: 9, courage: 8, wisdom: 7, miracles: 7 },
        ability: { name: "Open Door", desc: "A devout centurion whose prayers reached heaven — opened the door of faith to all nations" },
        verse: "\"Your prayers and your alms have come up for a memorial before God.\"",
        reference: "Acts 10:4"
    },
    {
        name: "Lydia",
        title: "First European Convert",
        category: "Saint",
        rarity: "Uncommon",
        image: "images/lydia.jpg",
        stats: { faith: 9, courage: 7, wisdom: 8, miracles: 5 },
        ability: { name: "Open Heart", desc: "The Lord opened her heart to heed Paul's message — first convert in Europe, dealer in purple" },
        verse: "\"The Lord opened her heart to heed the things spoken by Paul.\"",
        reference: "Acts 16:14"
    },
    {
        name: "Priscilla & Aquila",
        title: "Church in Their Home",
        category: "Saint",
        rarity: "Rare",
        image: "images/priscilla.jpg",
        stats: { faith: 9, courage: 9, wisdom: 9, miracles: 5 },
        ability: { name: "House Church", desc: "Risked their own necks for Paul — taught Apollos and hosted the church in their home" },
        verse: "\"Greet Priscilla and Aquila, my fellow workers in Christ Jesus, who risked their own necks for my life.\"",
        reference: "Romans 16:3-4"
    },
    {
        name: "Dorcas",
        title: "Servant of the Poor",
        category: "Saint",
        rarity: "Uncommon",
        image: "images/dorcas.jpg",
        stats: { faith: 9, courage: 6, wisdom: 7, miracles: 8 },
        ability: { name: "Raised to Serve", desc: "So beloved that Peter raised her from the dead — a life of charity that moved heaven" },
        verse: "\"This woman was full of good works and charitable deeds.\"",
        reference: "Acts 9:36"
    },
    {
        name: "Saint James",
        title: "Son of Thunder",
        category: "Apostle",
        rarity: "Epic",
        image: "images/james.jpg",
        stats: { faith: 10, courage: 10, wisdom: 7, miracles: 7 },
        ability: { name: "First Apostolic Martyr", desc: "Brother of John, first apostle to be martyred — drank the cup of Christ without hesitation" },
        verse: "\"He killed James the brother of John with the sword.\"",
        reference: "Acts 12:2"
    },
    {
        name: "Saint Simon the Zealot",
        title: "The Fervent Apostle",
        category: "Apostle",
        rarity: "Rare",
        image: "images/simon.jpg",
        stats: { faith: 9, courage: 10, wisdom: 7, miracles: 7 },
        ability: { name: "Holy Zeal", desc: "Transformed revolutionary fire into apostolic flame — carried the Gospel to the ends of the earth" },
        verse: "\"Simon who was called the Zealot.\"",
        reference: "Luke 6:15"
    },
    {
        name: "Saint Verena",
        title: "Healer of the Nile",
        category: "Saint",
        rarity: "Epic",
        image: "images/verena.jpg",
        stats: { faith: 10, courage: 8, wisdom: 9, miracles: 9 },
        ability: { name: "Healing Waters", desc: "Coptic Egyptian saint who healed the sick and taught hygiene — patroness of healing" },
        verse: "\"I was sick and you visited Me.\"",
        reference: "Matthew 25:36"
    },
    {
        name: "Saint Mary of Egypt",
        title: "Desert Penitent",
        category: "Saint",
        rarity: "Epic",
        image: "images/mary_egypt.jpg",
        stats: { faith: 10, courage: 9, wisdom: 9, miracles: 10 },
        ability: { name: "Total Transformation", desc: "From great sinner to great saint — 47 years alone in the desert transformed by grace" },
        verse: "\"Where sin abounded, grace abounded much more.\"",
        reference: "Romans 5:20"
    },
    {
        name: "Saint Pachomius",
        title: "Father of Communal Monasticism",
        category: "Saint",
        rarity: "Epic",
        image: "images/pachomius.jpg",
        stats: { faith: 10, courage: 8, wisdom: 10, miracles: 8 },
        ability: { name: "Monastic Rule", desc: "Received the angelic rule of monasticism — organized monks into the first communal monasteries" },
        verse: "\"Behold, how good and how pleasant it is for brethren to dwell together in unity!\"",
        reference: "Psalm 133:1"
    },
    {
        name: "Saint Macarius the Great",
        title: "Light of the Desert",
        category: "Saint",
        rarity: "Epic",
        image: "images/macarius.jpg",
        stats: { faith: 10, courage: 8, wisdom: 10, miracles: 10 },
        ability: { name: "Desert Wisdom", desc: "The greatest of the desert fathers of Scetis — his wisdom illuminated the entire monastic world" },
        verse: "\"If you are at peace, you will be able to make peace with others.\"",
        reference: "Sayings of the Fathers"
    },
    {
        name: "Saint Paul the Hermit",
        title: "First Christian Hermit",
        category: "Saint",
        rarity: "Rare",
        image: "images/paul_hermit.jpg",
        stats: { faith: 10, courage: 8, wisdom: 9, miracles: 8 },
        ability: { name: "Raven's Bread", desc: "Lived alone in a cave for 90 years — a raven brought him bread daily by God's command" },
        verse: "\"Your Father who is in heaven feeds them.\"",
        reference: "Matthew 6:26"
    },
    {
        name: "Pope Cyril the Great",
        title: "Pillar of the Faith",
        category: "Saint",
        rarity: "Legendary",
        image: "images/cyril.jpg",
        stats: { faith: 10, courage: 10, wisdom: 10, miracles: 7 },
        ability: { name: "Theotokos Defender", desc: "Championed the title Theotokos at the Council of Ephesus — defended the unity of Christ's nature" },
        verse: "\"The Word was made flesh and dwelt among us.\"",
        reference: "John 1:14"
    },
    {
        name: "Saint Karas",
        title: "The Anchorite",
        category: "Saint",
        rarity: "Epic",
        image: "images/karas.jpg",
        stats: { faith: 10, courage: 10, wisdom: 8, miracles: 10 },
        ability: { name: "Angelic Communion", desc: "So devoted that angels brought him the Holy Communion in the desert — a life of total surrender" },
        verse: "\"He who eats My flesh and drinks My blood abides in Me, and I in him.\"",
        reference: "John 6:56"
    },
    {
        name: "Saint Abaskhyroun",
        title: "The Soldier Saint",
        category: "Martyr",
        rarity: "Rare",
        image: "images/abaskhyroun.jpg",
        stats: { faith: 10, courage: 10, wisdom: 6, miracles: 8 },
        ability: { name: "Sword of Confession", desc: "Threw down his military sword to confess Christ — chose the crown of martyrdom over earthly rank" },
        verse: "\"No one can serve two masters.\"",
        reference: "Matthew 6:24"
    },
    {
        name: "Saint Justus",
        title: "The Holy Child Martyr",
        category: "Martyr",
        rarity: "Rare",
        image: "images/justus.jpg",
        stats: { faith: 10, courage: 10, wisdom: 7, miracles: 9 },
        ability: { name: "Childlike Boldness", desc: "A six-year-old boy who boldly confessed Christ — from the mouths of babes, God ordains praise" },
        verse: "\"Out of the mouth of babes and nursing infants You have ordained strength.\"",
        reference: "Psalm 8:2"
    },
    // ==================== EXPANSION PACK 4 ====================
    {
        name: "Saint Bartholomew",
        title: "The Israelite Without Guile",
        category: "Apostle",
        rarity: "Epic",
        image: "images/bartholomew.jpg",
        stats: { faith: 9, courage: 9, wisdom: 8, miracles: 8 },
        ability: { name: "True Israelite", desc: "Recognized by Christ under the fig tree — an Israelite in whom there is no deceit" },
        verse: "\"Behold, an Israelite indeed, in whom is no deceit!\"",
        reference: "John 1:47"
    },
    {
        name: "Saint Matthias",
        title: "The Chosen Replacement",
        category: "Apostle",
        rarity: "Rare",
        image: "images/matthias.jpg",
        stats: { faith: 9, courage: 8, wisdom: 7, miracles: 7 },
        ability: { name: "Divine Lot", desc: "Chosen by God through the casting of lots — filled the place left by Judas with faithfulness" },
        verse: "\"And they cast their lots, and the lot fell on Matthias.\"",
        reference: "Acts 1:26"
    },
    {
        name: "Saint Jude Thaddaeus",
        title: "Apostle of Lost Causes",
        category: "Apostle",
        rarity: "Epic",
        image: "images/jude.jpg",
        stats: { faith: 10, courage: 9, wisdom: 8, miracles: 8 },
        ability: { name: "Hope for the Hopeless", desc: "Patron of impossible cases — his intercession reaches where hope seems lost" },
        verse: "\"Keep yourselves in the love of God, looking for the mercy of our Lord Jesus Christ.\"",
        reference: "Jude 1:21"
    },
    {
        name: "Joseph of Arimathea",
        title: "Secret Disciple",
        category: "Saint",
        rarity: "Rare",
        image: "images/joseph_arimathea.jpg",
        stats: { faith: 9, courage: 9, wisdom: 8, miracles: 5 },
        ability: { name: "Burial of Christ", desc: "Risked everything to bury the Lord — a secret disciple who stepped into the light at the Cross" },
        verse: "\"Joseph of Arimathea, a prominent council member, who was himself waiting for the kingdom of God.\"",
        reference: "Mark 15:43"
    },
    {
        name: "Saint Photini",
        title: "The Samaritan Woman",
        category: "Saint",
        rarity: "Epic",
        image: "images/photini.jpg",
        stats: { faith: 9, courage: 8, wisdom: 8, miracles: 7 },
        ability: { name: "Living Water", desc: "Met Christ at the well and became the first evangelist — brought her entire city to faith" },
        verse: "\"Whoever drinks of the water that I shall give him will never thirst.\"",
        reference: "John 4:14"
    },
    {
        name: "Judith",
        title: "Deliverer of Israel",
        category: "Heroine",
        rarity: "Epic",
        image: "images/judith.jpg",
        stats: { faith: 10, courage: 10, wisdom: 9, miracles: 7 },
        ability: { name: "Holy Courage", desc: "Single-handedly saved her people from destruction — a widow's bravery that changed history" },
        verse: "\"The Lord has struck him down by the hand of a woman.\"",
        reference: "Judith 13:15"
    },
    {
        name: "Tobit",
        title: "The Righteous Exile",
        category: "Patriarch",
        rarity: "Rare",
        image: "images/tobit.jpg",
        stats: { faith: 10, courage: 7, wisdom: 9, miracles: 7 },
        ability: { name: "Faithful in Exile", desc: "Buried the dead when no one else dared — God rewarded his charity with restored sight" },
        verse: "\"Prayer with fasting is good, but better than both is almsgiving with righteousness.\"",
        reference: "Tobit 12:8"
    },
    {
        name: "Jonathan",
        title: "The Loyal Prince",
        category: "Leader",
        rarity: "Epic",
        image: "images/jonathan.jpg",
        stats: { faith: 9, courage: 10, wisdom: 8, miracles: 6 },
        ability: { name: "Covenant Friendship", desc: "Gave up the throne for his friend David — the greatest example of loyal friendship in Scripture" },
        verse: "\"The soul of Jonathan was knit to the soul of David, and Jonathan loved him as his own soul.\"",
        reference: "1 Samuel 18:1"
    },
    {
        name: "Joel",
        title: "Prophet of Pentecost",
        category: "Prophet",
        rarity: "Rare",
        image: "images/joel.jpg",
        stats: { faith: 9, courage: 8, wisdom: 9, miracles: 7 },
        ability: { name: "Spirit Outpouring", desc: "Prophesied the pouring out of the Holy Spirit on all flesh — fulfilled at Pentecost" },
        verse: "\"I will pour out My Spirit on all flesh; your sons and your daughters shall prophesy.\"",
        reference: "Joel 2:28"
    },
    {
        name: "Obadiah",
        title: "Prophet Against Pride",
        category: "Prophet",
        rarity: "Uncommon",
        image: "images/obadiah.jpg",
        stats: { faith: 8, courage: 9, wisdom: 8, miracles: 5 },
        ability: { name: "Pride Falls", desc: "Declared God's judgment on the pride of Edom — the arrogant are brought low" },
        verse: "\"The pride of your heart has deceived you.\"",
        reference: "Obadiah 1:3"
    },
    {
        name: "Zephaniah",
        title: "Prophet of the Day of the Lord",
        category: "Prophet",
        rarity: "Rare",
        image: "images/zephaniah.jpg",
        stats: { faith: 9, courage: 9, wisdom: 9, miracles: 5 },
        ability: { name: "Joyful Warrior", desc: "Warned of judgment but revealed God's joy — the Lord rejoices over you with singing" },
        verse: "\"The Lord your God in your midst, the Mighty One, will save; He will rejoice over you with gladness.\"",
        reference: "Zephaniah 3:17"
    },
    {
        name: "Haggai",
        title: "Temple Rebuilder Prophet",
        category: "Prophet",
        rarity: "Uncommon",
        image: "images/haggai.jpg",
        stats: { faith: 9, courage: 8, wisdom: 8, miracles: 5 },
        ability: { name: "Build God's House", desc: "Rallied a discouraged nation to finish rebuilding the temple — priorities restored" },
        verse: "\"Is it time for you to dwell in your paneled houses, and this temple to lie in ruins?\"",
        reference: "Haggai 1:4"
    },
    {
        name: "Nahum",
        title: "Prophet of Comfort",
        category: "Prophet",
        rarity: "Uncommon",
        image: "images/nahum.jpg",
        stats: { faith: 8, courage: 8, wisdom: 8, miracles: 5 },
        ability: { name: "Nineveh Falls", desc: "Proclaimed the fall of the mighty city — God's patience has limits, but His justice is sure" },
        verse: "\"The Lord is good, a stronghold in the day of trouble; and He knows those who trust in Him.\"",
        reference: "Nahum 1:7"
    },
    {
        name: "Hagar",
        title: "The God Who Sees",
        category: "Matriarch",
        rarity: "Rare",
        image: "images/hagar.jpg",
        stats: { faith: 8, courage: 8, wisdom: 7, miracles: 7 },
        ability: { name: "El Roi", desc: "Alone in the desert, she named God 'the One who sees me' — even outcasts are seen by God" },
        verse: "\"You are the God who sees me.\"",
        reference: "Genesis 16:13"
    },
    {
        name: "Phinehas",
        title: "The Zealous Priest",
        category: "Priest",
        rarity: "Rare",
        image: "images/phinehas.jpg",
        stats: { faith: 9, courage: 10, wisdom: 7, miracles: 7 },
        ability: { name: "Covenant of Peace", desc: "His zeal for God stopped the plague — earned a covenant of perpetual priesthood" },
        verse: "\"He was zealous for his God, and made atonement for the children of Israel.\"",
        reference: "Numbers 25:13"
    },
    {
        name: "Saint Thekla",
        title: "First Female Martyr",
        category: "Martyr",
        rarity: "Epic",
        image: "images/thekla.jpg",
        stats: { faith: 10, courage: 10, wisdom: 8, miracles: 10 },
        ability: { name: "Untouched by Fire", desc: "Beasts lay at her feet and fire could not harm her — the first female witness to give her life for Christ" },
        verse: "\"Who shall separate us from the love of Christ?\"",
        reference: "Romans 8:35"
    },
    {
        name: "Saint Abraam of Fayoum",
        title: "Friend of the Poor",
        category: "Saint",
        rarity: "Epic",
        image: "images/abraam.jpg",
        stats: { faith: 10, courage: 8, wisdom: 9, miracles: 9 },
        ability: { name: "Give Everything", desc: "Gave away every possession to the poor — even his own food, trusting God to provide" },
        verse: "\"Give, and it will be given to you: good measure, pressed down, shaken together, and running over.\"",
        reference: "Luke 6:38"
    },
    {
        name: "Pope Dioscorus",
        title: "Defender of Chalcedon",
        category: "Saint",
        rarity: "Legendary",
        image: "images/dioscorus.jpg",
        stats: { faith: 10, courage: 10, wisdom: 10, miracles: 7 },
        ability: { name: "Exile for Truth", desc: "Refused to compromise the faith at Chalcedon — exiled and beaten but never broke" },
        verse: "\"Buy the truth, and do not sell it.\"",
        reference: "Proverbs 23:23"
    },
    {
        name: "Saint Phoebe",
        title: "First Deaconess",
        category: "Saint",
        rarity: "Uncommon",
        image: "images/phoebe.jpg",
        stats: { faith: 9, courage: 8, wisdom: 8, miracles: 5 },
        ability: { name: "Servant Leader", desc: "Carried Paul's letter to Rome — a deaconess and patron who served the church with distinction" },
        verse: "\"I commend to you Phoebe our sister, who is a servant of the church.\"",
        reference: "Romans 16:1"
    },
    {
        name: "Saint Helena",
        title: "Finder of the True Cross",
        category: "Saint",
        rarity: "Legendary",
        image: "images/helena.jpg",
        stats: { faith: 10, courage: 9, wisdom: 9, miracles: 10 },
        ability: { name: "True Cross", desc: "Traveled to Jerusalem and discovered the True Cross of Christ — built the Church of the Holy Sepulchre" },
        verse: "\"God forbid that I should boast except in the cross of our Lord Jesus Christ.\"",
        reference: "Galatians 6:14"
    },
    {
        name: "Othniel",
        title: "First Judge of Israel",
        category: "Judge",
        rarity: "Uncommon",
        image: "images/othniel.jpg",
        stats: { faith: 8, courage: 9, wisdom: 7, miracles: 6 },
        ability: { name: "Spirit Empowered", desc: "The Spirit of the Lord came upon him — the first judge raised to deliver Israel from oppression" },
        verse: "\"The Spirit of the Lord came upon him, and he judged Israel.\"",
        reference: "Judges 3:10"
    },
    {
        name: "Barak",
        title: "Lightning Commander",
        category: "Leader",
        rarity: "Rare",
        image: "images/barak.jpg",
        stats: { faith: 8, courage: 9, wisdom: 7, miracles: 7 },
        ability: { name: "Thunder Strike", desc: "Led 10,000 men down Mount Tabor — God sent a storm that swept away the enemy's chariots" },
        verse: "\"Up! For this is the day in which the Lord has delivered Sisera into your hand.\"",
        reference: "Judges 4:14"
    },
    {
        name: "Seth",
        title: "Appointed Seed",
        category: "Patriarch",
        rarity: "Uncommon",
        image: "images/seth.jpg",
        stats: { faith: 8, courage: 6, wisdom: 7, miracles: 5 },
        ability: { name: "Righteous Line", desc: "Appointed by God to replace Abel — through his line, men began to call on the name of the Lord" },
        verse: "\"God has appointed another seed for me instead of Abel.\"",
        reference: "Genesis 4:25"
    },
    {
        name: "Bezalel",
        title: "Spirit-Filled Artisan",
        category: "Leader",
        rarity: "Rare",
        image: "images/bezalel.jpg",
        stats: { faith: 8, courage: 6, wisdom: 10, miracles: 7 },
        ability: { name: "Divine Craftsmanship", desc: "Filled with the Spirit of God in wisdom and skill — built the Ark of the Covenant and the Tabernacle" },
        verse: "\"I have filled him with the Spirit of God, in wisdom, in understanding, in knowledge, and in all manner of workmanship.\"",
        reference: "Exodus 31:3"
    },
    {
        name: "Widow of Zarephath",
        title: "The Faithful Provider",
        category: "Heroine",
        rarity: "Uncommon",
        image: "images/widow_zarephath.jpg",
        stats: { faith: 10, courage: 7, wisdom: 7, miracles: 8 },
        ability: { name: "Never-Empty Jar", desc: "Gave her last meal to the prophet — and her flour and oil never ran out" },
        verse: "\"The bin of flour was not used up, nor did the jar of oil run dry.\"",
        reference: "1 Kings 17:16"
    },
    {
        name: "Susanna",
        title: "The Vindicated Innocent",
        category: "Heroine",
        rarity: "Rare",
        image: "images/susanna.jpg",
        stats: { faith: 10, courage: 9, wisdom: 8, miracles: 6 },
        ability: { name: "Innocent Vindicated", desc: "Falsely accused but saved by Daniel's wisdom — God defends the righteous who cry to Him" },
        verse: "\"God raised up the holy spirit of a young boy named Daniel.\"",
        reference: "Daniel 13:45"
    },
    {
        name: "Zipporah",
        title: "Wife of Moses",
        category: "Matriarch",
        rarity: "Uncommon",
        image: "images/zipporah.jpg",
        stats: { faith: 8, courage: 9, wisdom: 7, miracles: 6 },
        ability: { name: "Quick Action", desc: "Her swift obedience saved Moses' life on the road — a woman of decisive faith" },
        verse: "\"Then Zipporah took a sharp stone and cut off the foreskin of her son.\"",
        reference: "Exodus 4:25"
    },
    {
        name: "Elizabeth",
        title: "Mother of the Forerunner",
        category: "Matriarch",
        rarity: "Epic",
        image: "images/elizabeth.jpg",
        stats: { faith: 10, courage: 7, wisdom: 9, miracles: 8 },
        ability: { name: "Blessed Among Women", desc: "Barren until old age, then filled with the Holy Spirit — the first to call Mary the Mother of the Lord" },
        verse: "\"Blessed are you among women, and blessed is the fruit of your womb!\"",
        reference: "Luke 1:42"
    },
    {
        name: "Saint Catherine",
        title: "Scholar & Martyr of Alexandria",
        category: "Martyr",
        rarity: "Legendary",
        image: "images/catherine.jpg",
        stats: { faith: 10, courage: 10, wisdom: 10, miracles: 9 },
        ability: { name: "Breaking Wheel", desc: "Debated and converted 50 philosophers — the wheel built to kill her shattered at her touch" },
        verse: "\"I will give you a mouth and wisdom which all your adversaries will not be able to contradict.\"",
        reference: "Luke 21:15"
    },
    {
        name: "Saint Ignatius of Antioch",
        title: "Bearer of God",
        category: "Martyr",
        rarity: "Legendary",
        image: "images/ignatius.jpg",
        stats: { faith: 10, courage: 10, wisdom: 10, miracles: 7 },
        ability: { name: "Wheat of God", desc: "Begged that nothing prevent his martyrdom — 'I am the wheat of God, ground by the teeth of beasts'" },
        verse: "\"Let me be food for the wild beasts, through whom I can reach God. I am God's wheat.\"",
        reference: "Letter to the Romans"
    },
    {
        name: "Pope Peter the Seal",
        title: "Last Patriarch Martyred",
        category: "Martyr",
        rarity: "Epic",
        image: "images/peter_seal.jpg",
        stats: { faith: 10, courage: 10, wisdom: 9, miracles: 8 },
        ability: { name: "Seal of Martyrs", desc: "The last pope of Alexandria to be martyred — sealed the age of persecution with his blood" },
        verse: "\"Be faithful until death, and I will give you the crown of life.\"",
        reference: "Revelation 2:10"
    },
    {
        name: "Saint Basil the Great",
        title: "Pillar of the Church",
        category: "Saint",
        rarity: "Legendary",
        image: "images/basil.jpg",
        stats: { faith: 10, courage: 10, wisdom: 10, miracles: 8 },
        ability: { name: "Liturgy of Basil", desc: "Wrote the great liturgy, defended the Trinity, and built the first hospital — a titan of the faith" },
        verse: "\"A good deed is never lost; he who sows courtesy reaps friendship.\"",
        reference: "Moralia"
    },
    {
        name: "Saint Ephrem the Syrian",
        title: "Harp of the Holy Spirit",
        category: "Saint",
        rarity: "Epic",
        image: "images/ephrem.jpg",
        stats: { faith: 10, courage: 7, wisdom: 10, miracles: 7 },
        ability: { name: "Sacred Poetry", desc: "Composed thousands of hymns — the Harp of the Holy Spirit whose poetry still echoes in worship" },
        verse: "\"Speaking to one another in psalms and hymns and spiritual songs.\"",
        reference: "Ephesians 5:19"
    },
    {
        name: "Archangel Suriel",
        title: "Angel of the Trumpet",
        category: "Archangel",
        rarity: "Legendary",
        image: "images/suriel.jpg",
        stats: { faith: 10, courage: 10, wisdom: 9, miracles: 10 },
        ability: { name: "Trumpet Call", desc: "Sounds the trumpet at the last day — the angel who escorts souls to their eternal rest" },
        verse: "\"For the Lord Himself will descend from heaven with a shout, with the voice of an archangel.\"",
        reference: "1 Thessalonians 4:16"
    },
    {
        name: "Saint Dimas",
        title: "The Good Thief",
        category: "Saint",
        rarity: "Epic",
        image: "images/dismas.jpg",
        stats: { faith: 10, courage: 8, wisdom: 7, miracles: 8 },
        ability: { name: "Paradise Today", desc: "With his last breath confessed Christ as Lord — the first human to enter paradise after the Cross" },
        verse: "\"Today you will be with Me in Paradise.\"",
        reference: "Luke 23:43"
    },
    {
        name: "Judas Maccabeus",
        title: "The Hammer of God",
        category: "Leader",
        rarity: "Legendary",
        image: "images/maccabeus.jpg",
        stats: { faith: 10, courage: 10, wisdom: 9, miracles: 8 },
        ability: { name: "Temple Rededication", desc: "Defeated the mighty Seleucid Empire and rededicated the Temple — the Hammer who never surrendered" },
        verse: "\"It is not on the size of the army that victory depends, but strength comes from Heaven.\"",
        reference: "1 Maccabees 3:19"
    },
    {
        name: "King Asa",
        title: "The Reformer King",
        category: "King",
        rarity: "Rare",
        image: "images/asa.jpg",
        stats: { faith: 9, courage: 8, wisdom: 8, miracles: 6 },
        ability: { name: "Idol Smasher", desc: "Smashed every idol in the land and restored true worship — even removed his own grandmother for idolatry" },
        verse: "\"Lord, it is nothing for You to help, whether with many or with those who have no power.\"",
        reference: "2 Chronicles 14:11"
    },
    {
        name: "King Jehoshaphat",
        title: "The Worship Warrior",
        category: "King",
        rarity: "Epic",
        image: "images/jehoshaphat.jpg",
        stats: { faith: 10, courage: 8, wisdom: 9, miracles: 9 },
        ability: { name: "Praise Battle", desc: "Sent worship singers ahead of the army — the enemy destroyed themselves as Israel sang" },
        verse: "\"Believe in the Lord your God, and you shall be established; believe His prophets, and you shall prosper.\"",
        reference: "2 Chronicles 20:20"
    },
    {
        name: "The Centurion",
        title: "Man of Great Faith",
        category: "Saint",
        rarity: "Rare",
        image: "images/centurion.jpg",
        stats: { faith: 10, courage: 8, wisdom: 9, miracles: 7 },
        ability: { name: "Word of Authority", desc: "Understood Christ's authority like no one else — Jesus marveled at a Roman's faith" },
        verse: "\"I have not found such great faith, not even in Israel!\"",
        reference: "Matthew 8:10"
    },
    {
        name: "The Canaanite Woman",
        title: "Mother of Persistent Faith",
        category: "Heroine",
        rarity: "Rare",
        image: "images/canaanite_woman.jpg",
        stats: { faith: 10, courage: 9, wisdom: 9, miracles: 7 },
        ability: { name: "Even the Crumbs", desc: "Would not take no for an answer — her persistence moved Jesus to call her faith great" },
        verse: "\"O woman, great is your faith! Let it be to you as you desire.\"",
        reference: "Matthew 15:28"
    },
    {
        name: "Saint Abanoub",
        title: "The Child Confessor",
        category: "Martyr",
        rarity: "Rare",
        image: "images/abanoub.jpg",
        stats: { faith: 10, courage: 10, wisdom: 7, miracles: 9 },
        ability: { name: "Young Confessor", desc: "A twelve-year-old boy who refused to deny Christ — his blood became seed for the Coptic Church" },
        verse: "\"Do not fear those who kill the body but cannot kill the soul.\"",
        reference: "Matthew 10:28"
    },
    {
        name: "Anba Noufer",
        title: "The Desert Hermit",
        category: "Saint",
        rarity: "Epic",
        image: "images/noufer.jpg",
        stats: { faith: 10, courage: 9, wisdom: 9, miracles: 10 },
        ability: { name: "Desert Solitude", desc: "Lived alone in the desert for 70 years — angels brought him communion and his hair became his garment" },
        verse: "\"Be still, and know that I am God.\"",
        reference: "Psalm 46:10"
    },
    {
        name: "Didymus the Blind",
        title: "Sightless Scholar",
        category: "Saint",
        rarity: "Rare",
        image: "images/didymus.jpg",
        stats: { faith: 9, courage: 7, wisdom: 10, miracles: 6 },
        ability: { name: "Inner Vision", desc: "Blind from age four yet became the greatest theologian of his day — headed the School of Alexandria" },
        verse: "\"We walk by faith, not by sight.\"",
        reference: "2 Corinthians 5:7"
    },
    {
        name: "Saint Clement of Alexandria",
        title: "Bridge of Faith & Philosophy",
        category: "Saint",
        rarity: "Epic",
        image: "images/clement.jpg",
        stats: { faith: 9, courage: 7, wisdom: 10, miracles: 5 },
        ability: { name: "Christian Philosophy", desc: "Proved that faith and reason are allies — the teacher who showed Greek philosophers the way to Christ" },
        verse: "\"The knowledge of God is the beginning of wisdom.\"",
        reference: "Stromata"
    },
    // ==================== EXPANSION PACK 5 (FINAL) ====================
    {
        name: "Shem",
        title: "Father of the Semitic Peoples",
        category: "Patriarch",
        rarity: "Uncommon",
        image: "images/shem.jpg",
        stats: { faith: 8, courage: 7, wisdom: 8, miracles: 5 },
        ability: { name: "Respectful Son", desc: "Walked backward to cover his father's shame — blessed by Noah with a special blessing" },
        verse: "\"Blessed be the Lord, the God of Shem.\"",
        reference: "Genesis 9:26"
    },
    {
        name: "Jairus",
        title: "The Desperate Father",
        category: "Saint",
        rarity: "Rare",
        image: "images/jairus.jpg",
        stats: { faith: 9, courage: 8, wisdom: 7, miracles: 8 },
        ability: { name: "Do Not Fear", desc: "His daughter died but Jesus said 'only believe' — and the dead girl rose at Christ's command" },
        verse: "\"Do not be afraid; only believe.\"",
        reference: "Mark 5:36"
    },
    {
        name: "Saint John the Short",
        title: "Tree of Obedience",
        category: "Saint",
        rarity: "Epic",
        image: "images/john_short.jpg",
        stats: { faith: 10, courage: 7, wisdom: 10, miracles: 10 },
        ability: { name: "Obedience Tree", desc: "Watered a dry stick daily in obedience — it grew into a miraculous fruit-bearing tree" },
        verse: "\"If you are willing and obedient, you shall eat the good of the land.\"",
        reference: "Isaiah 1:19"
    },
    {
        name: "The Maccabee Martyrs",
        title: "Seven Brothers & Their Mother",
        category: "Martyr",
        rarity: "Legendary",
        image: "images/maccabee_martyrs.jpg",
        stats: { faith: 10, courage: 10, wisdom: 8, miracles: 7 },
        ability: { name: "Family of Faith", desc: "Seven brothers and their mother chose death over disobedience — each one stronger than the last" },
        verse: "\"The King of the universe will raise us up to an everlasting renewal of life.\"",
        reference: "2 Maccabees 7:9"
    },
    {
        name: "Saint John Chrysostom",
        title: "The Golden Mouth",
        category: "Saint",
        rarity: "Legendary",
        image: "images/chrysostom.jpg",
        stats: { faith: 10, courage: 10, wisdom: 10, miracles: 7 },
        ability: { name: "Golden Tongue", desc: "The greatest preacher in church history — his sermons moved empires and comforted the broken" },
        verse: "\"No one can harm the man who does himself no wrong.\"",
        reference: "Letter from Exile"
    },
    {
        name: "Saint Reweis",
        title: "The Simple Saint",
        category: "Saint",
        rarity: "Rare",
        image: "images/reweis.jpg",
        stats: { faith: 10, courage: 6, wisdom: 7, miracles: 10 },
        ability: { name: "Childlike Wonder", desc: "A simple man whose childlike faith worked mighty miracles — God's power perfected in weakness" },
        verse: "\"My grace is sufficient for you, for My strength is made perfect in weakness.\"",
        reference: "2 Corinthians 12:9"
    }
];


// ==================== PARTICLE BACKGROUND ====================
function initParticles() {
    const canvas = document.getElementById('particles');
    const ctx = canvas.getContext('2d');
    let particles = [];

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < 60; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.3,
            vy: (Math.random() - 0.5) * 0.3,
            size: Math.random() * 2 + 0.5,
            alpha: Math.random() * 0.4 + 0.1,
            color: Math.random() > 0.7 ? '#ffd700' : '#ffffff'
        });
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;
            if (p.x < 0) p.x = canvas.width;
            if (p.x > canvas.width) p.x = 0;
            if (p.y < 0) p.y = canvas.height;
            if (p.y > canvas.height) p.y = 0;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.globalAlpha = p.alpha;
            ctx.fill();
        });
        ctx.globalAlpha = 1;
        requestAnimationFrame(animate);
    }
    animate();
}

// ==================== CATEGORY COLORS ====================
const CATEGORY_COLORS = {
    'Divine': '#DAA520',
    'Theotokos': '#1565C0',
    'Patriarch': '#6D4C41',
    'Matriarch': '#AD1457',
    'Prophet': '#7B1FA2',
    'King': '#9C27B0',
    'Leader': '#C62828',
    'Apostle': '#00838F',
    'Judge': '#E65100',
    'Heroine': '#D81B60',
    'Martyr': '#B71C1C',
    'Saint': '#00695C',
    'Archangel': '#1E88E5',
    'Priest': '#FF8F00'
};

// ==================== CARD RENDERING ====================
function createCardHTML(card, index) {
    const catColor = CATEGORY_COLORS[card.category] || '#555';
    const statBars = ['faith', 'courage', 'wisdom', 'miracles'].map(stat => {
        const val = card.stats[stat];
        const pct = val * 10;
        return `
            <div class="stat-row stat-${stat}">
                <span class="stat-label">${stat}</span>
                <div class="stat-bar-bg">
                    <div class="stat-bar-fill" style="width:${pct}%"></div>
                </div>
                <span class="stat-value">${val}</span>
            </div>`;
    }).join('');

    return `
    <div class="card-wrapper" data-rarity="${card.rarity}" data-category="${card.category}" data-index="${index}" style="animation-delay: ${index * 0.08}s">
        <div class="card" id="card-${index}">
            <div class="card-face card-front">
                <div class="card-image-area">
                    <img class="card-art-img" src="${card.image}" alt="${card.name}" loading="lazy">
                    <div class="card-category-strip" style="background: ${catColor}">${card.category}</div>
                </div>
                <div class="card-name-area">
                    <div class="card-name">${card.name}</div>
                    <div class="card-title-sub">${card.title}</div>
                </div>
            </div>
            <div class="card-face card-back">
                <div class="back-header" style="border-color: ${catColor}">
                    <div class="back-name">${card.name}</div>
                    <div class="back-title">${card.title}</div>
                </div>
                <div class="back-body">
                    <div class="back-verse" style="border-color: ${catColor}">${card.verse}</div>
                    <div class="back-reference">— ${card.reference}</div>
                    <div class="back-ability">
                        <div class="ability-name">✦ ${card.ability.name}</div>
                        <div class="ability-desc">${card.ability.desc}</div>
                    </div>
                    <div class="back-stats">${statBars}</div>
                </div>
                <div class="back-footer">
                    <span class="back-category-badge" style="background: ${catColor}">${card.category}</span>
                    <span class="back-rarity-badge ${card.rarity}">${card.rarity}</span>
                </div>
            </div>
        </div>
    </div>`;
}

function renderCards(cards) {
    const grid = document.getElementById('card-grid');
    grid.innerHTML = cards.map((c, i) => createCardHTML(c, i)).join('');
    document.getElementById('collected-count').textContent = cards.length;
    attachCardEvents();
}

// ==================== CARD INTERACTIONS ====================
function attachCardEvents() {
    document.querySelectorAll('.card-wrapper').forEach(wrapper => {
        const card = wrapper.querySelector('.card');

        // Click to flip
        wrapper.addEventListener('click', (e) => {
            card.style.transform = '';
            card.classList.add('flipping');
            card.classList.toggle('flipped');
            setTimeout(() => card.classList.remove('flipping'), 900);
        });

        // 3D tilt + holographic angle on mousemove
        wrapper.addEventListener('mousemove', (e) => {
            const rect = wrapper.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const cx = rect.width / 2;
            const cy = rect.height / 2;
            const rotX = ((y - cy) / cy) * -8;
            const rotY = ((x - cx) / cx) * 8;
            const angle = Math.atan2(y - cy, x - cx) * (180 / Math.PI) + 180;

            if (!card.classList.contains('flipped')) {
                card.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;
            }
            wrapper.style.setProperty('--holo-angle', `${angle}deg`);
            card.querySelector('.card-front').style.setProperty('--holo-angle', `${angle}deg`);
        });

        wrapper.addEventListener('mouseleave', () => {
            if (!card.classList.contains('flipped')) {
                card.style.transform = '';
            }
        });

        // Add sparkles for legendary cards
        if (wrapper.dataset.rarity === 'Legendary') {
            addSparkles(wrapper);
        }
    });
}

function addSparkles(wrapper) {
    for (let i = 0; i < 5; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.style.left = `${Math.random() * 90 + 5}%`;
        sparkle.style.top = `${Math.random() * 80 + 5}%`;
        sparkle.style.animationDelay = `${Math.random() * 2}s`;
        sparkle.style.animationDuration = `${1 + Math.random() * 1.5}s`;
        wrapper.querySelector('.card-front').appendChild(sparkle);
    }
}

// ==================== FILTERING ====================
let activeCategory = 'all';
let activeRarity = 'all';
let searchQuery = '';

function filterCards() {
    const filtered = CARDS.filter(card => {
        const catMatch = activeCategory === 'all' || card.category === activeCategory;
        const rarMatch = activeRarity === 'all' || card.rarity === activeRarity;
        const searchMatch = searchQuery === '' ||
            card.name.toLowerCase().includes(searchQuery) ||
            card.title.toLowerCase().includes(searchQuery) ||
            card.category.toLowerCase().includes(searchQuery);
        return catMatch && rarMatch && searchMatch;
    });
    renderCards(filtered);
}

document.getElementById('category-filters').addEventListener('click', (e) => {
    if (e.target.classList.contains('filter-btn')) {
        document.querySelectorAll('#category-filters .filter-btn').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        activeCategory = e.target.dataset.filter;
        filterCards();
    }
});

document.getElementById('rarity-filters').addEventListener('click', (e) => {
    if (e.target.classList.contains('filter-btn')) {
        document.querySelectorAll('#rarity-filters .filter-btn').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        activeRarity = e.target.dataset.filter;
        filterCards();
    }
});

document.getElementById('search-input').addEventListener('input', (e) => {
    searchQuery = e.target.value.toLowerCase().trim();
    filterCards();
});

// ==================== MODAL ====================
const modalOverlay = document.getElementById('modal-overlay');
const modalClose = document.getElementById('modal-close');

modalClose.addEventListener('click', () => {
    modalOverlay.classList.remove('active');
});

modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
        modalOverlay.classList.remove('active');
    }
});

// ==================== INIT ====================
document.getElementById('total-count').textContent = CARDS.length;
initParticles();
renderCards(CARDS);
