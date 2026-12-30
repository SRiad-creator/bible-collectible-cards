// ==================== ABILITY MECHANICS & CARD DATA ====================
// Unified 153-card collectible & playable deck — 5 gift-based stats, playable abilities, holos, and QR stories.

const STAT_META = [
    { key: 'courage',    label: 'Courage',    icon: '⚔' },
    { key: 'wisdom',     label: 'Wisdom',     icon: '📜' },
    { key: 'leadership', label: 'Leadership', icon: '👑' },
    { key: 'compassion', label: 'Compassion', icon: '💚' },
    { key: 'miracles',   label: 'Miracles',   icon: '✨' }
];

const ABILITY_TYPES = {
    "DIVINE_TRIUMPH": {
        "label": "Divine Triumph",
        "icon": "✝",
        "color": "#B8860B",
        "rule": "Unconquerable: Always wins the round — no stat boost or ability can surpass Christ."
    },
    "GIANT_SLAYER": {
        "label": "Giant Slayer",
        "icon": "⚔",
        "color": "#C62828",
        "rule": "+3 to your chosen stat whenever the opponent's stat is 9 or 10."
    },
    "INTERCESSION": {
        "label": "Intercession",
        "icon": "🛡",
        "color": "#1565C0",
        "rule": "Shield: Negates the opponent's ability this round and grants +1 to your chosen stat."
    },
    "PROPHETIC_SIGHT": {
        "label": "Prophetic Sight",
        "icon": "👁",
        "color": "#6A1B9A",
        "rule": "Dice Duel: May re-roll the die once before resolving (Classic: peek at opponent first)."
    },
    "MIRACLE_SURGE": {
        "label": "Miracle Surge",
        "icon": "✨",
        "color": "#7B1FA2",
        "rule": "+2 Miracles when battling with Miracles, and automatically wins ties."
    },
    "MARTYR_STAND": {
        "label": "Stand Firm",
        "icon": "🔥",
        "color": "#B71C1C",
        "rule": "+2 Courage when battling with Courage; if losing any round by 1–2 pts, force a Draw."
    },
    "SHEPHERD_COMMAND": {
        "label": "Shepherd's Call",
        "icon": "👑",
        "color": "#AD6800",
        "rule": "+2 Leadership when battling with Leadership, or +1 to any other stat if Leadership is 9–10."
    },
    "GENEROUS_GRACE": {
        "label": "Generous Grace",
        "icon": "💚",
        "color": "#00796B",
        "rule": "+2 Compassion when battling with Compassion, or +1 to any other stat if your Compassion is higher."
    },
    "SCHOLAR_WISDOM": {
        "label": "Keen Wisdom",
        "icon": "📜",
        "color": "#1976D2",
        "rule": "+2 Wisdom when battling with Wisdom; lowers opponent's stat by -1 if their Courage > Wisdom."
    },
    "SECOND_CHANCE": {
        "label": "Redemption",
        "icon": "🕊",
        "color": "#00838F",
        "rule": "Comeback Grace: If you are currently behind in the match score, gain +3 to your chosen stat."
    },
    "UNDERDOG_BLESSING": {
        "label": "Hidden Strength",
        "icon": "⭐",
        "color": "#2E7D32",
        "rule": "+2 to your chosen stat when facing a higher-rarity card (or +1 vs. equal rarity)."
    }
};

const CARDS = [
    {
        "id": 1,
        "slug": "jesus-christ",
        "name": "Jesus Christ",
        "title": "Son of God · The Messiah",
        "category": "Divine",
        "rarity": "Legendary",
        "holo": "divine",
        "era": "New Testament · Eternal",
        "image": "images/jesus.jpg",
        "stats": {
            "courage": 10,
            "wisdom": 10,
            "leadership": 10,
            "compassion": 10,
            "miracles": 10
        },
        "ability": {
            "name": "Salvation",
            "desc": "Conquers death and redeems all of humanity through divine love",
            "type": "DIVINE_TRIUMPH"
        },
        "verse": "\"For God so loved the world that He gave His only begotten Son, that whoever believes in Him should not perish but have everlasting life.\"",
        "reference": "John 3:16",
        "story": "The incarnate Son of God, Savior of the world, and Head of the Church. Born of the Virgin Mary in Bethlehem, He preached the Kingdom of Heaven, healed the sick, raised the dead, conquered death through His Cross and Resurrection, and ascended in glory to grant eternal life to all who believe."
    },
    {
        "id": 2,
        "slug": "virgin-mary",
        "name": "Virgin Mary",
        "title": "Theotokos · Mother of God",
        "category": "Theotokos",
        "rarity": "Legendary",
        "holo": "celestial",
        "era": "New Testament · Theotokos",
        "image": "images/mary.jpg",
        "stats": {
            "courage": 9,
            "wisdom": 9,
            "leadership": 7,
            "compassion": 10,
            "miracles": 10
        },
        "ability": {
            "name": "Intercession",
            "desc": "Protects and prays for all the faithful with a mother's unending love",
            "type": "INTERCESSION"
        },
        "verse": "\"Hail, full of grace, the Lord is with you; blessed are you among women!\"",
        "reference": "Luke 1:28",
        "story": "Chosen above all creation to be the Theotokos (Mother of God), Saint Mary answered Archangel Gabriel with humble obedience: 'Let it be to me according to your word.' Standing faithfully beneath the Cross and praying with the Apostles in the Upper Room, she is honored in the Coptic Orthodox Church as the Queen and tireless intercessor for all believers."
    },
    {
        "id": 3,
        "slug": "moses",
        "name": "Moses",
        "title": "Deliverer of Israel",
        "category": "Prophet",
        "rarity": "Legendary",
        "holo": "legendary",
        "era": "Old Testament · Exodus",
        "image": "images/moses.jpg",
        "stats": {
            "courage": 9,
            "wisdom": 9,
            "leadership": 10,
            "compassion": 8,
            "miracles": 10
        },
        "ability": {
            "name": "Red Sea",
            "desc": "Parts any obstacle — no barrier can stand against God's appointed deliverer",
            "type": "MIRACLE_SURGE"
        },
        "verse": "\"And Moses stretched out his hand over the sea; and the Lord caused the sea to go back.\"",
        "reference": "Exodus 14:21",
        "story": "Raised in Pharaoh's palace and called by God from the Burning Bush, Moses led Israel out of 400 years of Egyptian bondage. Through him God parted the Red Sea, gave the Ten Commandments on Mount Sinai, and fed a nation in the wilderness for forty years—yet Scripture still calls him the humblest man on earth."
    },
    {
        "id": 4,
        "slug": "abraham",
        "name": "Abraham",
        "title": "Father of Nations",
        "category": "Patriarch",
        "rarity": "Legendary",
        "holo": "legendary",
        "era": "Old Testament · Patriarchs",
        "image": "images/abraham.jpg",
        "stats": {
            "courage": 8,
            "wisdom": 9,
            "leadership": 10,
            "compassion": 9,
            "miracles": 6
        },
        "ability": {
            "name": "Covenant",
            "desc": "Establishes an eternal covenant — blessings multiply through every generation",
            "type": "INTERCESSION"
        },
        "verse": "\"And he believed in the Lord, and He accounted it to him for righteousness.\"",
        "reference": "Genesis 15:6",
        "story": "Called out of Ur into an unknown land, Abraham became the father of faith and the nations. He welcomed strangers at Mamre—hosting the Lord Himself—pleaded boldly with God for Sodom, and trusted God's promise even on Mount Moriah when asked to offer his beloved son Isaac."
    },
    {
        "id": 5,
        "slug": "king-david",
        "name": "King David",
        "title": "Man After God's Heart",
        "category": "King",
        "rarity": "Legendary",
        "holo": "legendary",
        "era": "Old Testament · United Kingdom",
        "image": "images/david.jpg",
        "stats": {
            "courage": 10,
            "wisdom": 8,
            "leadership": 10,
            "compassion": 8,
            "miracles": 5
        },
        "ability": {
            "name": "Giant Slayer",
            "desc": "Defeats enemies of any size — faith overcomes the mightiest foe",
            "type": "GIANT_SLAYER"
        },
        "verse": "\"The Lord does not save with sword and spear; for the battle is the Lord's.\"",
        "reference": "1 Samuel 17:47",
        "story": "The youngest shepherd boy of Jesse who felled Goliath with a sling and a stone, David united the twelve tribes of Israel and established Jerusalem. Though he stumbled deeply, his heartfelt repentance and the Psalms he composed made him forever known as 'a man after God's own heart.'"
    },
    {
        "id": 6,
        "slug": "elijah",
        "name": "Elijah",
        "title": "Prophet of Fire",
        "category": "Prophet",
        "rarity": "Legendary",
        "holo": "legendary",
        "era": "Old Testament · Prophets",
        "image": "images/elijah.jpg",
        "stats": {
            "courage": 9,
            "wisdom": 7,
            "leadership": 5,
            "compassion": 5,
            "miracles": 10
        },
        "ability": {
            "name": "Fire from Heaven",
            "desc": "Calls down holy fire — God answers with undeniable power from above",
            "type": "MIRACLE_SURGE"
        },
        "verse": "\"Then the fire of the Lord fell and consumed the burnt sacrifice.\"",
        "reference": "1 Kings 18:38",
        "story": "The fiery Tishbite prophet who confronted King Ahab and the 450 prophets of Baal on Mount Carmel. God answered his prayer with fire from heaven, ended a three-year drought, and finally carried him into heaven in a whirlwind and chariot of fire. Centuries later, he appeared beside Moses at Christ's Transfiguration."
    },
    {
        "id": 7,
        "slug": "saint-paul",
        "name": "Saint Paul",
        "title": "Apostle to the Gentiles",
        "category": "Apostle",
        "rarity": "Legendary",
        "holo": "legendary",
        "era": "New Testament · Apostolic Age",
        "image": "images/paul.jpg",
        "stats": {
            "courage": 10,
            "wisdom": 10,
            "leadership": 9,
            "compassion": 8,
            "miracles": 8
        },
        "ability": {
            "name": "Conversion",
            "desc": "Transforms hearts from darkness to light through the power of the Gospel",
            "type": "SCHOLAR_WISDOM"
        },
        "verse": "\"I can do all things through Christ who strengthens me.\"",
        "reference": "Philippians 4:13",
        "story": "Once Saul of Tarsus, a fierce persecutor of Christians, he was transformed by the Risen Christ on the road to Damascus. Enduring shipwrecks, beatings, and imprisonment across the Mediterranean, he planted churches throughout the Roman Empire and wrote fourteen epistles that illuminate Christian theology."
    },
    {
        "id": 8,
        "slug": "noah",
        "name": "Noah",
        "title": "Builder of the Ark",
        "category": "Patriarch",
        "rarity": "Epic",
        "holo": "foil",
        "era": "Old Testament · Primeval",
        "image": "images/noah.jpg",
        "stats": {
            "courage": 8,
            "wisdom": 8,
            "leadership": 8,
            "compassion": 7,
            "miracles": 7
        },
        "ability": {
            "name": "The Ark",
            "desc": "Saves the faithful from destruction — a refuge in the midst of judgment",
            "type": "UNDERDOG_BLESSING"
        },
        "verse": "\"Thus Noah did; according to all that God commanded him, so he did.\"",
        "reference": "Genesis 6:22",
        "story": "In a generation drowned in corruption, Noah walked faithfully with God. Obeying a command that seemed impossible to everyone around him, he built the Ark to preserve humanity and creation through the Great Flood, becoming the bearer of God's rainbow covenant."
    },
    {
        "id": 9,
        "slug": "daniel",
        "name": "Daniel",
        "title": "Lion's Den Survivor",
        "category": "Prophet",
        "rarity": "Epic",
        "holo": "foil",
        "era": "Old Testament · Babylonian Exile",
        "image": "images/daniel.jpg",
        "stats": {
            "courage": 10,
            "wisdom": 10,
            "leadership": 8,
            "compassion": 7,
            "miracles": 8
        },
        "ability": {
            "name": "Unshakeable Faith",
            "desc": "Immune to all threats — God shuts the mouths of every adversary",
            "type": "PROPHETIC_SIGHT"
        },
        "verse": "\"My God sent His angel and shut the lions' mouths.\"",
        "reference": "Daniel 6:22",
        "story": "Taken captive to Babylon as a youth, Daniel refused to defile himself or compromise his daily prayers. God gifted him to interpret kings' dreams, receive sweeping prophecies of the Messiah, and emerge untouched from the lions' den—serving faithfully as a statesman under multiple empires."
    },
    {
        "id": 10,
        "slug": "solomon",
        "name": "Solomon",
        "title": "The Wisest King",
        "category": "King",
        "rarity": "Epic",
        "holo": "foil",
        "era": "Old Testament · United Kingdom",
        "image": "images/solomon.jpg",
        "stats": {
            "courage": 5,
            "wisdom": 10,
            "leadership": 9,
            "compassion": 6,
            "miracles": 3
        },
        "ability": {
            "name": "Divine Wisdom",
            "desc": "Reveals hidden knowledge — discerns truth that others cannot see",
            "type": "PROPHETIC_SIGHT"
        },
        "verse": "\"God gave Solomon wisdom and exceedingly great understanding.\"",
        "reference": "1 Kings 4:29",
        "story": "When God offered him anything, young King Solomon asked not for riches or conquest, but for an understanding heart to judge God's people. He built the magnificent First Temple in Jerusalem and penned Proverbs, Ecclesiastes, and the Song of Songs, drawing rulers from across the earth to hear his wisdom."
    },
    {
        "id": 11,
        "slug": "saint-peter",
        "name": "Saint Peter",
        "title": "The Rock of the Church",
        "category": "Apostle",
        "rarity": "Epic",
        "holo": "foil",
        "era": "New Testament · Apostolic Age",
        "image": "images/peter.jpg",
        "stats": {
            "courage": 9,
            "wisdom": 7,
            "leadership": 10,
            "compassion": 8,
            "miracles": 9
        },
        "ability": {
            "name": "Rock Foundation",
            "desc": "Unbreakable foundation — upon this rock the church stands forever",
            "type": "SHEPHERD_COMMAND"
        },
        "verse": "\"You are Peter, and on this rock I will build My church.\"",
        "reference": "Matthew 16:18",
        "story": "A Galilean fisherman called by Jesus to become a fisher of men, Peter was the first to confess Christ as the Son of the Living God. Though he denied Jesus in fear, Christ restored him after the Resurrection to shepherd the flock; at Pentecost his sermon brought 3,000 souls into the Church."
    },
    {
        "id": 12,
        "slug": "joseph",
        "name": "Joseph",
        "title": "Dreamer of Dreams",
        "category": "Patriarch",
        "rarity": "Epic",
        "holo": "foil",
        "era": "Old Testament · Patriarchs",
        "image": "images/joseph.jpg",
        "stats": {
            "courage": 8,
            "wisdom": 10,
            "leadership": 10,
            "compassion": 10,
            "miracles": 6
        },
        "ability": {
            "name": "Dream Interpreter",
            "desc": "Foresees the future — God reveals hidden plans through divine visions",
            "type": "PROPHETIC_SIGHT"
        },
        "verse": "\"You meant evil against me; but God meant it for good.\"",
        "reference": "Genesis 50:20",
        "story": "Betrayed by his brothers, sold into slavery, and falsely imprisoned in Egypt, Joseph never abandoned integrity. Gifted by God to interpret dreams, he rose to governor of Egypt, saved nations from famine, and forgave his brothers with Christ-like grace: 'You meant evil against me, but God meant it for good.'"
    },
    {
        "id": 13,
        "slug": "joshua",
        "name": "Joshua",
        "title": "Conqueror of Canaan",
        "category": "Leader",
        "rarity": "Epic",
        "holo": "foil",
        "era": "Old Testament · Conquest",
        "image": "images/joshua.jpg",
        "stats": {
            "courage": 10,
            "wisdom": 7,
            "leadership": 10,
            "compassion": 6,
            "miracles": 8
        },
        "ability": {
            "name": "Jericho",
            "desc": "Destroys fortifications — no wall stands when God fights the battle",
            "type": "SHEPHERD_COMMAND"
        },
        "verse": "\"Be strong and of good courage; do not be afraid, for the Lord your God is with you.\"",
        "reference": "Joshua 1:9",
        "story": "Moses' faithful aide and one of only two spies who trusted God to enter the Promised Land. Taking command after Moses, Joshua led Israel across the parted Jordan River, marched around Jericho until its walls collapsed, and declared: 'As for me and my house, we will serve the Lord.'"
    },
    {
        "id": 14,
        "slug": "saint-john",
        "name": "Saint John",
        "title": "The Beloved Disciple",
        "category": "Apostle",
        "rarity": "Epic",
        "holo": "foil",
        "era": "New Testament · Apostolic Age",
        "image": "images/john.jpg",
        "stats": {
            "courage": 8,
            "wisdom": 10,
            "leadership": 7,
            "compassion": 10,
            "miracles": 7
        },
        "ability": {
            "name": "Revelation",
            "desc": "Reveals divine mysteries — sees beyond the veil into heavenly glory",
            "type": "PROPHETIC_SIGHT"
        },
        "verse": "\"Now there was leaning on Jesus' bosom one of His disciples, whom Jesus loved.\"",
        "reference": "John 13:23",
        "story": "The Beloved Disciple who leaned on Jesus' chest at the Last Supper and stood faithfully at the foot of the Cross, where Christ entrusted the Virgin Mary to his care. Author of the Fourth Gospel, three epistles of love, and the Book of Revelation on Patmos, he is the eagle soaring to heavenly heights."
    },
    {
        "id": 15,
        "slug": "samson",
        "name": "Samson",
        "title": "Mighty Judge of Israel",
        "category": "Judge",
        "rarity": "Rare",
        "holo": "none",
        "era": "Old Testament · Judges",
        "image": "images/samson.jpg",
        "stats": {
            "courage": 10,
            "wisdom": 3,
            "leadership": 5,
            "compassion": 4,
            "miracles": 9
        },
        "ability": {
            "name": "Strength of God",
            "desc": "Unleashes supernatural strength — topples the pillars of the enemy",
            "type": "GIANT_SLAYER"
        },
        "verse": "\"O Lord God, remember me, I pray! Strengthen me, I pray, just this once.\"",
        "reference": "Judges 16:28",
        "story": "A Nazirite set apart from birth and empowered by the Spirit of the Lord with astonishing physical strength to deliver Israel from the Philistines. Though betrayed through his own weakness, he repented in his final hour and toppled the temple of Dagon, accomplishing more in his death than in his life."
    },
    {
        "id": 16,
        "slug": "esther",
        "name": "Esther",
        "title": "Queen of Courage",
        "category": "Heroine",
        "rarity": "Rare",
        "holo": "none",
        "era": "Old Testament · Persian Exile",
        "image": "images/esther.jpg",
        "stats": {
            "courage": 10,
            "wisdom": 8,
            "leadership": 8,
            "compassion": 9,
            "miracles": 4
        },
        "ability": {
            "name": "For Such a Time",
            "desc": "Perfect divine timing — raised up for this exact moment in history",
            "type": "UNDERDOG_BLESSING"
        },
        "verse": "\"Who knows whether you have come to the kingdom for such a time as this?\"",
        "reference": "Esther 4:14",
        "story": "A young Jewish orphan who became Queen of Persia, Esther risked execution by approaching King Ahasuerus uninvited after three days of fasting and prayer. Her poise, wisdom, and fearless courage exposed Haman's plot and saved the entire Jewish people from annihilation."
    },
    {
        "id": 17,
        "slug": "isaiah",
        "name": "Isaiah",
        "title": "The Messianic Prophet",
        "category": "Prophet",
        "rarity": "Rare",
        "holo": "none",
        "era": "Old Testament · Prophets",
        "image": "images/isaiah.jpg",
        "stats": {
            "courage": 8,
            "wisdom": 10,
            "leadership": 6,
            "compassion": 7,
            "miracles": 6
        },
        "ability": {
            "name": "Prophecy",
            "desc": "Foretells the coming of the Messiah — words that echo through eternity",
            "type": "PROPHETIC_SIGHT"
        },
        "verse": "\"He was wounded for our transgressions, He was bruised for our iniquities.\"",
        "reference": "Isaiah 53:5",
        "story": "Called in a breathtaking vision of the seraphim chanting 'Holy, Holy, Holy,' Isaiah prophesied in Jerusalem for decades. His prophecies of the Virgin Birth, the Suffering Servant, and the Prince of Peace are so vivid that the Church Fathers call him the 'Fifth Evangelist.'"
    },
    {
        "id": 18,
        "slug": "jonah",
        "name": "Jonah",
        "title": "The Reluctant Prophet",
        "category": "Prophet",
        "rarity": "Uncommon",
        "holo": "none",
        "era": "Old Testament · Prophets",
        "image": "images/jonah.jpg",
        "stats": {
            "courage": 4,
            "wisdom": 5,
            "leadership": 5,
            "compassion": 4,
            "miracles": 8
        },
        "ability": {
            "name": "Second Chance",
            "desc": "Receives a second calling — God's grace pursues the reluctant heart",
            "type": "SECOND_CHANCE"
        },
        "verse": "\"Salvation is of the Lord.\"",
        "reference": "Jonah 2:9",
        "story": "Sent to preach repentance to Israel's feared enemies in Nineveh, Jonah fled by sea instead—only to be swallowed by a great fish for three days and nights, foreshadowing Christ's three days in the tomb. Given a second chance, his preaching sparked one of the greatest revivals in Scripture."
    },
    {
        "id": 19,
        "slug": "saint-mark",
        "name": "Saint Mark",
        "title": "Founder of the Coptic Church",
        "category": "Apostle",
        "rarity": "Legendary",
        "holo": "legendary",
        "era": "1st Century · Coptic Church",
        "image": "images/mark.jpg",
        "stats": {
            "courage": 9,
            "wisdom": 9,
            "leadership": 9,
            "compassion": 8,
            "miracles": 8
        },
        "ability": {
            "name": "Apostolic Foundation",
            "desc": "Established the See of Alexandria — the root of the Coptic Orthodox Church",
            "type": "SHEPHERD_COMMAND"
        },
        "verse": "\"Go into all the world and preach the gospel to every creature.\"",
        "reference": "Mark 16:15",
        "story": "Author of the earliest Gospel and founder of the Coptic Orthodox Church of Alexandria. After a cobbler named Anianus cried 'O One God!' when piercing his hand, Saint Mark healed him and lit the flame of Christianity in Egypt, sealing his apostolic witness with martyrdom in Alexandria."
    },
    {
        "id": 20,
        "slug": "pope-athanasius",
        "name": "Pope Athanasius",
        "title": "Defender of the Faith",
        "category": "Saint",
        "rarity": "Legendary",
        "holo": "legendary",
        "era": "4th Century · Church Fathers",
        "image": "images/athanasius.jpg",
        "stats": {
            "courage": 10,
            "wisdom": 10,
            "leadership": 10,
            "compassion": 7,
            "miracles": 5
        },
        "ability": {
            "name": "Athanasius Contra Mundum",
            "desc": "Stood alone against the world to defend the divinity of Christ",
            "type": "SHEPHERD_COMMAND"
        },
        "verse": "\"The Son of God became man so that we might become God.\"",
        "reference": "On the Incarnation",
        "story": "The 20th Pope of Alexandria and fearless champion of the Council of Nicaea. Exiled five times for refusing to compromise the full divinity of Christ against Arianism, he earned the immortal title 'Athanasius Contra Mundum'—Athanasius Against the World—and wrote the classic treatise On the Incarnation."
    },
    {
        "id": 21,
        "slug": "saint-anthony",
        "name": "Saint Anthony",
        "title": "Father of Monasticism",
        "category": "Saint",
        "rarity": "Legendary",
        "holo": "legendary",
        "era": "3rd–4th Century · Desert Fathers",
        "image": "images/anthony.jpg",
        "stats": {
            "courage": 10,
            "wisdom": 10,
            "leadership": 8,
            "compassion": 8,
            "miracles": 9
        },
        "ability": {
            "name": "Desert Father",
            "desc": "Conquered every temptation through prayer — the pioneer of monastic life",
            "type": "UNDERDOG_BLESSING"
        },
        "verse": "\"I saw the snares of the enemy spread out and I said, who can get past them? Then I heard a voice saying, humility.\"",
        "reference": "Life of Anthony",
        "story": "Hearing the Gospel call to sell all and follow Christ, young Anthony of Egypt gave away his wealth and entered the inner desert to battle spiritual warfare through prayer and humility. Known as the Star of the Desert and Father of Monasticism, his life inspired generations of monks worldwide."
    },
    {
        "id": 22,
        "slug": "saint-george",
        "name": "Saint George",
        "title": "The Dragon Slayer",
        "category": "Saint",
        "rarity": "Legendary",
        "holo": "legendary",
        "era": "3rd–4th Century · Martyrs",
        "image": "images/george.jpg",
        "stats": {
            "courage": 10,
            "wisdom": 6,
            "leadership": 9,
            "compassion": 7,
            "miracles": 9
        },
        "ability": {
            "name": "Dragon Slayer",
            "desc": "Defeated evil with unwavering faith — a prince among the martyrs",
            "type": "GIANT_SLAYER"
        },
        "verse": "\"Be strong in the Lord and in the power of His might.\"",
        "reference": "Ephesians 6:10",
        "story": "A decorated Roman military tribune and commander under Emperor Diocletian, Mar Girgis tore down the imperial edict of persecution and openly confessed Christ. Enduring seven years of unimaginable torture, God healed him repeatedly and converted thousands who witnessed his courage—earning him the title Prince of Martyrs."
    },
    {
        "id": 23,
        "slug": "jacob",
        "name": "Jacob",
        "title": "Israel · Father of Twelve Tribes",
        "category": "Patriarch",
        "rarity": "Epic",
        "holo": "foil",
        "era": "Old Testament · Patriarchs",
        "image": "images/jacob.jpg",
        "stats": {
            "courage": 7,
            "wisdom": 8,
            "leadership": 9,
            "compassion": 7,
            "miracles": 6
        },
        "ability": {
            "name": "Wrestling with God",
            "desc": "Wrestled the Man and prevailed — transformed from deceiver to Israel",
            "type": "SECOND_CHANCE"
        },
        "verse": "\"I will not let You go unless You bless me!\"",
        "reference": "Genesis 32:26",
        "story": "Once a schemer who grasped his brother's heel, Jacob was transformed through hardship, exile, and a dramatic night wrestling with God at Peniel. Renamed Israel, he reconciled humbly with Esau and became the father of the twelve tribes through whom God's covenant unfolded."
    },
    {
        "id": 24,
        "slug": "samuel",
        "name": "Samuel",
        "title": "Prophet & King-Maker",
        "category": "Prophet",
        "rarity": "Epic",
        "holo": "foil",
        "era": "Old Testament · Judges & Prophets",
        "image": "images/samuel.jpg",
        "stats": {
            "courage": 8,
            "wisdom": 10,
            "leadership": 9,
            "compassion": 8,
            "miracles": 7
        },
        "ability": {
            "name": "Anointing",
            "desc": "Heard God's voice as a child — anointed the first kings of Israel",
            "type": "INTERCESSION"
        },
        "verse": "\"Speak, Lord, for Your servant hears.\"",
        "reference": "1 Samuel 3:9",
        "story": "Dedicated to the Lord's service as a toddler by his mother Hannah, Samuel heard God's voice in the sanctuary as a boy. The last Judge of Israel and a towering prophet, he guided the nation through transition and anointed both Saul and David as kings."
    },
    {
        "id": 25,
        "slug": "elisha",
        "name": "Elisha",
        "title": "Successor of Elijah",
        "category": "Prophet",
        "rarity": "Epic",
        "holo": "foil",
        "era": "Old Testament · Prophets",
        "image": "images/elisha.jpg",
        "stats": {
            "courage": 8,
            "wisdom": 8,
            "leadership": 6,
            "compassion": 8,
            "miracles": 10
        },
        "ability": {
            "name": "Double Portion",
            "desc": "Received twice the spirit of Elijah — performed miracles beyond count",
            "type": "MIRACLE_SURGE"
        },
        "verse": "\"Please let a double portion of your spirit be upon me.\"",
        "reference": "2 Kings 2:9",
        "story": "Left his plow behind to follow Elijah and asked for a double portion of his master's spirit. Elisha healed poisoned waters, multiplied a widow's oil, cured Naaman's leprosy, raised a boy from the dead, and revealed God's invisible armies of fiery chariots surrounding the faithful."
    },
    {
        "id": 26,
        "slug": "mary-magdalene",
        "name": "Mary Magdalene",
        "title": "First Witness of the Resurrection",
        "category": "Heroine",
        "rarity": "Epic",
        "holo": "foil",
        "era": "New Testament · Disciples",
        "image": "images/magdalene.jpg",
        "stats": {
            "courage": 9,
            "wisdom": 7,
            "leadership": 6,
            "compassion": 10,
            "miracles": 6
        },
        "ability": {
            "name": "First Witness",
            "desc": "First to see the Risen Lord — Apostle to the Apostles",
            "type": "UNDERDOG_BLESSING"
        },
        "verse": "\"I have seen the Lord.\"",
        "reference": "John 20:18",
        "story": "Healed by Jesus of seven demons, Mary Magdalene followed Him with fierce devotion all the way to the Cross when others fled. Coming to the tomb at dawn on Easter morning, she became the very first witness of the Resurrection and the 'Apostle to the Apostles.'"
    },
    {
        "id": 27,
        "slug": "saint-matthew",
        "name": "Saint Matthew",
        "title": "Evangelist & Tax Collector",
        "category": "Apostle",
        "rarity": "Epic",
        "holo": "foil",
        "era": "New Testament · Apostolic Age",
        "image": "images/matthew.jpg",
        "stats": {
            "courage": 7,
            "wisdom": 10,
            "leadership": 6,
            "compassion": 8,
            "miracles": 6
        },
        "ability": {
            "name": "Gospel Writer",
            "desc": "Left everything to follow Christ — recorded the words of the Messiah",
            "type": "SCHOLAR_WISDOM"
        },
        "verse": "\"Follow Me. And he arose and followed Him.\"",
        "reference": "Matthew 9:9",
        "story": "A despised tax collector seated at his booth in Capernaum, Matthew rose immediately when Jesus said 'Follow Me' and threw a banquet for his fellow outcasts. He wrote the Gospel of Matthew, masterfully showing how Jesus fulfills every Old Testament prophecy of the Messiah."
    },
    {
        "id": 28,
        "slug": "saint-stephen",
        "name": "Saint Stephen",
        "title": "First Christian Martyr",
        "category": "Martyr",
        "rarity": "Epic",
        "holo": "foil",
        "era": "New Testament · First Martyr",
        "image": "images/stephen.jpg",
        "stats": {
            "courage": 10,
            "wisdom": 9,
            "leadership": 7,
            "compassion": 9,
            "miracles": 7
        },
        "ability": {
            "name": "Crown of Martyrdom",
            "desc": "Saw heaven open while being stoned — forgave his killers like Christ",
            "type": "MARTYR_STAND"
        },
        "verse": "\"Lord, do not charge them with this sin.\"",
        "reference": "Acts 7:60",
        "story": "One of the seven original deacons chosen to serve the poor in Jerusalem, Stephen was full of grace and power. Falsely accused before the Sanhedrin, he delivered a blazing defense of salvation history, beheld heaven opened with Christ standing at God's right hand, and forgave those stoning him."
    },
    {
        "id": 29,
        "slug": "saint-mina",
        "name": "Saint Mina",
        "title": "The Wonder Worker",
        "category": "Saint",
        "rarity": "Epic",
        "holo": "foil",
        "era": "3rd–4th Century · Martyrs",
        "image": "images/mina.jpg",
        "stats": {
            "courage": 10,
            "wisdom": 6,
            "leadership": 8,
            "compassion": 8,
            "miracles": 10
        },
        "ability": {
            "name": "Wonder Worker",
            "desc": "Performs countless miracles — the beloved Egyptian saint who answers prayers",
            "type": "MIRACLE_SURGE"
        },
        "verse": "\"Be faithful until death, and I will give you the crown of life.\"",
        "reference": "Revelation 2:10",
        "story": "An Egyptian officer in the Roman army who left military rank for the desert when persecution erupted, then boldly returned to confess Christ before the governor. Buried in the Western Desert at Maryut, countless miracles of healing and protection flow through his intercession to this day."
    },
    {
        "id": 30,
        "slug": "adam",
        "name": "Adam",
        "title": "First Man · Father of Humanity",
        "category": "Patriarch",
        "rarity": "Rare",
        "holo": "none",
        "era": "Old Testament · Creation",
        "image": "images/adam.jpg",
        "stats": {
            "courage": 6,
            "wisdom": 6,
            "leadership": 7,
            "compassion": 6,
            "miracles": 6
        },
        "ability": {
            "name": "Garden of Eden",
            "desc": "First to walk with God in paradise — the origin of all humanity",
            "type": "SECOND_CHANCE"
        },
        "verse": "\"So God created man in His own image; in the image of God He created him.\"",
        "reference": "Genesis 1:27",
        "story": "Formed by God's own hand and breathed into with the breath of life, Adam walked with the Creator in Eden and named every living creature. Though the Fall brought sorrow, God immediately promised a Redeemer—and Orthodox iconography depicts Christ lifting Adam and Eve first out of Hades."
    },
    {
        "id": 31,
        "slug": "sarah",
        "name": "Sarah",
        "title": "Mother of Isaac",
        "category": "Matriarch",
        "rarity": "Rare",
        "holo": "none",
        "era": "Old Testament · Matriarchs",
        "image": "images/sarah.jpg",
        "stats": {
            "courage": 7,
            "wisdom": 8,
            "leadership": 7,
            "compassion": 8,
            "miracles": 7
        },
        "ability": {
            "name": "Promise Fulfilled",
            "desc": "Laughed at God's promise — then held the miracle child in her arms",
            "type": "UNDERDOG_BLESSING"
        },
        "verse": "\"Is anything too hard for the Lord?\"",
        "reference": "Genesis 18:14",
        "story": "Left her homeland alongside Abraham in trust of God's unseen promise. Waiting into her nineties before bearing Isaac ('laughter'), Sarah's journey from doubt to joyful amazement stands as proof that nothing is too hard for the Lord."
    },
    {
        "id": 32,
        "slug": "ruth",
        "name": "Ruth",
        "title": "The Faithful Moabite",
        "category": "Heroine",
        "rarity": "Rare",
        "holo": "none",
        "era": "Old Testament · Judges Era",
        "image": "images/ruth.jpg",
        "stats": {
            "courage": 8,
            "wisdom": 7,
            "leadership": 4,
            "compassion": 10,
            "miracles": 3
        },
        "ability": {
            "name": "Loyal Devotion",
            "desc": "Chose God and her mother-in-law over comfort — ancestor of King David",
            "type": "GENEROUS_GRACE"
        },
        "verse": "\"Where you go I will go, and where you stay I will stay. Your people will be my people and your God my God.\"",
        "reference": "Ruth 1:16",
        "story": "A Moabite widow who chose sacrificial love over returning to safety, clinging to her grieving mother-in-law Naomi and the God of Israel. Gleaning humbly in the fields of Bethlehem, her loyalty was rewarded by Boaz—making this faithful foreigner the great-grandmother of King David and an ancestor of Christ."
    },
    {
        "id": 33,
        "slug": "deborah",
        "name": "Deborah",
        "title": "Judge & Prophetess",
        "category": "Judge",
        "rarity": "Rare",
        "holo": "none",
        "era": "Old Testament · Judges",
        "image": "images/deborah.jpg",
        "stats": {
            "courage": 9,
            "wisdom": 9,
            "leadership": 10,
            "compassion": 7,
            "miracles": 5
        },
        "ability": {
            "name": "Mother of Israel",
            "desc": "Led Israel to victory — judged the nation with wisdom under the palm tree",
            "type": "SHEPHERD_COMMAND"
        },
        "verse": "\"I, Deborah, arose as a mother in Israel.\"",
        "reference": "Judges 5:7",
        "story": "A wise prophetess and Judge who held court beneath a palm tree in Ephraim, settling disputes for all Israel. When Canaanite chariots terrorized the land, Deborah rallied commander Barak with fearless faith, led Israel to victory, and sang one of Scripture's oldest victory hymns."
    },
    {
        "id": 34,
        "slug": "gideon",
        "name": "Gideon",
        "title": "Mighty Warrior of God",
        "category": "Judge",
        "rarity": "Rare",
        "holo": "none",
        "era": "Old Testament · Judges",
        "image": "images/gideon.jpg",
        "stats": {
            "courage": 9,
            "wisdom": 7,
            "leadership": 9,
            "compassion": 6,
            "miracles": 8
        },
        "ability": {
            "name": "300 Warriors",
            "desc": "Defeated a vast army with only 300 men — God fights with the few",
            "type": "GIANT_SLAYER"
        },
        "verse": "\"The Lord is with you, you mighty man of valor!\"",
        "reference": "Judges 6:12",
        "story": "Found threshing wheat in hiding when the Angel of the Lord greeted him as a 'mighty man of valor.' God trimmed Gideon's army from 32,000 down to just 300 men armed with torches and trumpets, routing a vast Midianite host so Israel would know victory belongs to God alone."
    },
    {
        "id": 35,
        "slug": "job",
        "name": "Job",
        "title": "The Patient Sufferer",
        "category": "Patriarch",
        "rarity": "Rare",
        "holo": "none",
        "era": "Old Testament · Wisdom",
        "image": "images/job.jpg",
        "stats": {
            "courage": 9,
            "wisdom": 9,
            "leadership": 6,
            "compassion": 8,
            "miracles": 3
        },
        "ability": {
            "name": "Unshakeable Patience",
            "desc": "Lost everything yet never cursed God — his faith was restored double",
            "type": "UNDERDOG_BLESSING"
        },
        "verse": "\"The Lord gave, and the Lord has taken away; blessed be the name of the Lord.\"",
        "reference": "Job 1:21",
        "story": "A righteous man of Uz who lost his wealth, his children, and his health in a single storm of suffering. Refusing to curse God despite agony and misunderstanding from his friends, Job wrestled honestly with the Almighty, beheld God's majesty in the whirlwind, and was restored twofold."
    },
    {
        "id": 36,
        "slug": "saint-thomas",
        "name": "Saint Thomas",
        "title": "The Believing Apostle",
        "category": "Apostle",
        "rarity": "Rare",
        "holo": "none",
        "era": "New Testament · Apostolic Age",
        "image": "images/thomas.jpg",
        "stats": {
            "courage": 8,
            "wisdom": 7,
            "leadership": 7,
            "compassion": 7,
            "miracles": 7
        },
        "ability": {
            "name": "My Lord and My God",
            "desc": "Doubt became the greatest confession — brought the Gospel to India",
            "type": "SECOND_CHANCE"
        },
        "verse": "\"My Lord and my God!\"",
        "reference": "John 20:28",
        "story": "Often remembered for demanding to touch Christ's wounds, Thomas also bravely urged the disciples to follow Jesus to Judea even unto death. Encountering the Risen Lord, he uttered the boldest confession in the Gospels—'My Lord and my God!'—and carried the Gospel all the way to India."
    },
    {
        "id": 37,
        "slug": "saint-andrew",
        "name": "Saint Andrew",
        "title": "The First Called",
        "category": "Apostle",
        "rarity": "Rare",
        "holo": "none",
        "era": "New Testament · Apostolic Age",
        "image": "images/andrew.jpg",
        "stats": {
            "courage": 8,
            "wisdom": 7,
            "leadership": 7,
            "compassion": 9,
            "miracles": 7
        },
        "ability": {
            "name": "First Called",
            "desc": "First disciple to follow Christ — brought his brother Peter to Jesus",
            "type": "GENEROUS_GRACE"
        },
        "verse": "\"We have found the Messiah.\"",
        "reference": "John 1:41",
        "story": "The 'First-Called' Apostle who immediately ran to bring his brother Peter to Jesus—and later brought the boy with five loaves and two fish to Christ. Preaching across Greece and around the Black Sea, he embraced martyrdom on an X-shaped cross with joy."
    },
    {
        "id": 38,
        "slug": "nehemiah",
        "name": "Nehemiah",
        "title": "Rebuilder of the Walls",
        "category": "Leader",
        "rarity": "Uncommon",
        "holo": "none",
        "era": "Old Testament · Restoration",
        "image": "images/nehemiah.jpg",
        "stats": {
            "courage": 8,
            "wisdom": 9,
            "leadership": 10,
            "compassion": 7,
            "miracles": 2
        },
        "ability": {
            "name": "Restore & Rebuild",
            "desc": "Rebuilt Jerusalem's walls in 52 days — faith in action against all odds",
            "type": "SHEPHERD_COMMAND"
        },
        "verse": "\"The God of heaven will give us success. We His servants will arise and build.\"",
        "reference": "Nehemiah 2:20",
        "story": "Cupbearer to the Persian king whose heart broke upon hearing Jerusalem lay in ruins. Armed with prayer, careful planning, and tireless resolve, he rallied a discouraged people to rebuild the city walls in just 52 days—working with a trowel in one hand and a sword in the other."
    },
    {
        "id": 39,
        "slug": "eve",
        "name": "Eve",
        "title": "Mother of All Living",
        "category": "Matriarch",
        "rarity": "Epic",
        "holo": "foil",
        "era": "Old Testament · Creation",
        "image": "images/eve.jpg",
        "stats": {
            "courage": 6,
            "wisdom": 6,
            "leadership": 5,
            "compassion": 8,
            "miracles": 6
        },
        "ability": {
            "name": "Mother of Life",
            "desc": "First woman created — the beginning of all humanity from God's own design",
            "type": "SECOND_CHANCE"
        },
        "verse": "\"And Adam called his wife's name Eve, because she was the mother of all living.\"",
        "reference": "Genesis 3:20",
        "story": "Created as Adam's equal partner and named 'Mother of all living.' Though deceived in Eden, she became the recipient of the first Gospel promise—that her Seed would crush the serpent's head—a promise fulfilled through the New Eve, the Virgin Mary, and Christ."
    },
    {
        "id": 40,
        "slug": "isaac",
        "name": "Isaac",
        "title": "Child of Promise",
        "category": "Patriarch",
        "rarity": "Epic",
        "holo": "foil",
        "era": "Old Testament · Patriarchs",
        "image": "images/isaac.jpg",
        "stats": {
            "courage": 7,
            "wisdom": 8,
            "leadership": 7,
            "compassion": 9,
            "miracles": 6
        },
        "ability": {
            "name": "Promise Fulfilled",
            "desc": "The miraculous child of laughter — God's covenant carried through faith",
            "type": "GENEROUS_GRACE"
        },
        "verse": "\"God will provide for Himself the lamb for a burnt offering, my son.\"",
        "reference": "Genesis 22:8",
        "story": "The long-awaited child of promise whose name means laughter. Submitting quietly on Mount Moriah in a moving foreshadowing of Christ, Isaac became a peacemaker who dug wells rather than fighting over them, passing the covenant blessing peacefully to the next generation."
    },
    {
        "id": 41,
        "slug": "rebekah",
        "name": "Rebekah",
        "title": "Bride of Faith",
        "category": "Matriarch",
        "rarity": "Rare",
        "holo": "none",
        "era": "Old Testament · Matriarchs",
        "image": "images/rebekah.jpg",
        "stats": {
            "courage": 8,
            "wisdom": 8,
            "leadership": 6,
            "compassion": 9,
            "miracles": 4
        },
        "ability": {
            "name": "Divine Appointment",
            "desc": "Chosen by God at the well — a bride destined to carry the covenant line",
            "type": "GENEROUS_GRACE"
        },
        "verse": "\"The thing comes from the Lord; we cannot speak to you either bad or good.\"",
        "reference": "Genesis 24:50",
        "story": "Generously watered a stranger's ten thirsty camels at the well—an extraordinary act of hospitality that fulfilled Abraham's servant's prayer. Without hesitation she left her family to journey to Canaan and marry Isaac, stepping boldly into God's covenant story."
    },
    {
        "id": 42,
        "slug": "rachel",
        "name": "Rachel",
        "title": "Beloved of Jacob",
        "category": "Matriarch",
        "rarity": "Rare",
        "holo": "none",
        "era": "Old Testament · Matriarchs",
        "image": "images/rachel.jpg",
        "stats": {
            "courage": 6,
            "wisdom": 7,
            "leadership": 5,
            "compassion": 8,
            "miracles": 5
        },
        "ability": {
            "name": "Enduring Love",
            "desc": "Jacob labored fourteen years for her love — mother of Joseph and Benjamin",
            "type": "UNDERDOG_BLESSING"
        },
        "verse": "\"So Jacob served seven years for Rachel, and they seemed only a few days to him because of the love he had for her.\"",
        "reference": "Genesis 29:20",
        "story": "Beloved wife of Jacob for whom he labored fourteen years. After years of sorrowful barrenness and fervent prayer, God remembered Rachel and gave her Joseph and Benjamin—two sons pivotal to Israel's survival and story."
    },
    {
        "id": 43,
        "slug": "leah",
        "name": "Leah",
        "title": "Mother of Six Tribes",
        "category": "Matriarch",
        "rarity": "Rare",
        "holo": "none",
        "era": "Old Testament · Matriarchs",
        "image": "images/leah.jpg",
        "stats": {
            "courage": 7,
            "wisdom": 7,
            "leadership": 5,
            "compassion": 9,
            "miracles": 5
        },
        "ability": {
            "name": "Seen by God",
            "desc": "Though unloved by man, God saw her tears and blessed her abundantly",
            "type": "UNDERDOG_BLESSING"
        },
        "verse": "\"When the Lord saw that Leah was unloved, He opened her womb.\"",
        "reference": "Genesis 29:31",
        "story": "Often overlooked by her husband, Leah was tenderly seen and honored by God. Through her pain she learned to turn her heart wholly to praising the Lord, becoming the mother of six tribes of Israel—including Levi the priestly line and Judah, the royal line of Christ."
    },
    {
        "id": 44,
        "slug": "hannah",
        "name": "Hannah",
        "title": "Woman of Prayer",
        "category": "Matriarch",
        "rarity": "Rare",
        "holo": "none",
        "era": "Old Testament · Judges Era",
        "image": "images/hannah.jpg",
        "stats": {
            "courage": 7,
            "wisdom": 8,
            "leadership": 5,
            "compassion": 9,
            "miracles": 7
        },
        "ability": {
            "name": "Persistent Prayer",
            "desc": "Prayed with such fervor she was mistaken for drunk — God answered her cry",
            "type": "INTERCESSION"
        },
        "verse": "\"For this child I prayed, and the Lord has granted me my petition.\"",
        "reference": "1 Samuel 1:27",
        "story": "Endured years of grief and mockery over barrenness, yet poured out her soul in silent, tearful prayer at the Tabernacle in Shiloh. God answered with Samuel, whom she faithfully dedicated back to the Lord, singing a prophetic hymn of praise echoed centuries later in Mary's Magnificat."
    },
    {
        "id": 45,
        "slug": "miriam",
        "name": "Miriam",
        "title": "Prophetess of Praise",
        "category": "Prophet",
        "rarity": "Rare",
        "holo": "none",
        "era": "Old Testament · Exodus",
        "image": "images/miriam.jpg",
        "stats": {
            "courage": 8,
            "wisdom": 7,
            "leadership": 8,
            "compassion": 7,
            "miracles": 5
        },
        "ability": {
            "name": "Song of Victory",
            "desc": "Led Israel in triumphant worship at the Red Sea — the first worship leader",
            "type": "SHEPHERD_COMMAND"
        },
        "verse": "\"Sing to the Lord, for He has triumphed gloriously!\"",
        "reference": "Exodus 15:21",
        "story": "Watched over baby Moses in the Nile reeds and cleverly arranged for his own mother to nurse him. After the crossing of the Red Sea, this prophetess grabbed her timbrel and led the women of Israel in triumphant worship and song."
    },
    {
        "id": 46,
        "slug": "naomi",
        "name": "Naomi",
        "title": "Mother of Faithfulness",
        "category": "Matriarch",
        "rarity": "Uncommon",
        "holo": "none",
        "era": "Old Testament · Judges Era",
        "image": "images/naomi.jpg",
        "stats": {
            "courage": 6,
            "wisdom": 9,
            "leadership": 6,
            "compassion": 9,
            "miracles": 3
        },
        "ability": {
            "name": "Restoration",
            "desc": "Lost everything in Moab but found God's redemption through Ruth and Boaz",
            "type": "GENEROUS_GRACE"
        },
        "verse": "\"The Lord has brought me home again.\"",
        "reference": "Ruth 1:21",
        "story": "Returned to Bethlehem emptied by famine and grief, asking to be called 'bitter.' Yet her selfless care for Ruth and wise guidance turned sorrow into joy as God restored her home and placed David's grandfather in her arms."
    },
    {
        "id": 47,
        "slug": "jeremiah",
        "name": "Jeremiah",
        "title": "The Weeping Prophet",
        "category": "Prophet",
        "rarity": "Epic",
        "holo": "foil",
        "era": "Old Testament · Prophets",
        "image": "images/jeremiah.jpg",
        "stats": {
            "courage": 10,
            "wisdom": 9,
            "leadership": 6,
            "compassion": 9,
            "miracles": 4
        },
        "ability": {
            "name": "Burning Word",
            "desc": "God's word was like fire in his bones — spoke truth even when they refused to listen",
            "type": "MARTYR_STAND"
        },
        "verse": "\"Before I formed you in the womb I knew you; before you were born I set you apart.\"",
        "reference": "Jeremiah 1:5",
        "story": "Called while still a youth to speak unpopular truth to rebellious kings, Jeremiah wept deeply over Jerusalem's coming exile. Beaten, mocked, and lowered into a muddy cistern, he never stopped proclaiming God's word—and foretold the glorious New Covenant written on human hearts."
    },
    {
        "id": 48,
        "slug": "ezekiel",
        "name": "Ezekiel",
        "title": "Prophet of Visions",
        "category": "Prophet",
        "rarity": "Epic",
        "holo": "foil",
        "era": "Old Testament · Prophets",
        "image": "images/ezekiel.jpg",
        "stats": {
            "courage": 8,
            "wisdom": 10,
            "leadership": 6,
            "compassion": 6,
            "miracles": 9
        },
        "ability": {
            "name": "Valley of Dry Bones",
            "desc": "Prophesied life into death — the dead rose at God's command through his words",
            "type": "PROPHETIC_SIGHT"
        },
        "verse": "\"I will put My Spirit in you, and you shall live.\"",
        "reference": "Ezekiel 37:14",
        "story": "A priest exiled to Babylon who beheld dazzling visions of God's fiery chariot throne and the river of life flowing from the Temple. In the Valley of Dry Bones, God showed him that the Spirit can breathe resurrection life into even the most hopeless places."
    },
    {
        "id": 49,
        "slug": "micah",
        "name": "Micah",
        "title": "Prophet of Justice",
        "category": "Prophet",
        "rarity": "Rare",
        "holo": "none",
        "era": "Old Testament · Prophets",
        "image": "images/micah.jpg",
        "stats": {
            "courage": 9,
            "wisdom": 9,
            "leadership": 5,
            "compassion": 8,
            "miracles": 4
        },
        "ability": {
            "name": "Walk Humbly",
            "desc": "Declared what God requires — justice, mercy, and humble walking with the Lord",
            "type": "SCHOLAR_WISDOM"
        },
        "verse": "\"What does the Lord require of you but to do justly, love mercy, and walk humbly with your God?\"",
        "reference": "Micah 6:8",
        "story": "A countryside prophet who fearlessly challenged corrupt leaders and defended the poor. Centuries ahead of time, he named tiny Bethlehem as the birthplace of the Eternal Ruler and summed up true godliness: 'Do justly, love mercy, and walk humbly with your God.'"
    },
    {
        "id": 50,
        "slug": "caleb",
        "name": "Caleb",
        "title": "Wholehearted Warrior",
        "category": "Leader",
        "rarity": "Rare",
        "holo": "none",
        "era": "Old Testament · Conquest",
        "image": "images/caleb.jpg",
        "stats": {
            "courage": 10,
            "wisdom": 7,
            "leadership": 9,
            "compassion": 6,
            "miracles": 5
        },
        "ability": {
            "name": "Giant Conqueror",
            "desc": "At 85 still strong as ever — drove out the giants and claimed his inheritance",
            "type": "GIANT_SLAYER"
        },
        "verse": "\"Give me this mountain of which the Lord spoke.\"",
        "reference": "Joshua 14:12",
        "story": "Stood beside Joshua against ten fearful spies, insisting God could conquer the giants of Canaan. Even at age 85, his wholehearted zeal hadn't faded a bit: 'Give me this mountain!'—and he drove out the Anakim to claim Hebron."
    },
    {
        "id": 51,
        "slug": "rahab",
        "name": "Rahab",
        "title": "The Faithful Convert",
        "category": "Heroine",
        "rarity": "Rare",
        "holo": "none",
        "era": "Old Testament · Conquest",
        "image": "images/rahab.jpg",
        "stats": {
            "courage": 10,
            "wisdom": 8,
            "leadership": 6,
            "compassion": 7,
            "miracles": 4
        },
        "ability": {
            "name": "Scarlet Cord",
            "desc": "Hid the spies and was saved by faith — an ancestor in the line of Christ",
            "type": "SECOND_CHANCE"
        },
        "verse": "\"I know that the Lord has given you the land.\"",
        "reference": "Joshua 2:9",
        "story": "An outsider in Jericho who recognized the power of Israel's God and risked her life to shelter the two Israelite spies. Hanging the scarlet cord from her window—a symbol of Christ's saving blood—she saved her whole family and entered the genealogy of Jesus."
    },
    {
        "id": 52,
        "slug": "boaz",
        "name": "Boaz",
        "title": "The Kinsman Redeemer",
        "category": "Leader",
        "rarity": "Uncommon",
        "holo": "none",
        "era": "Old Testament · Judges Era",
        "image": "images/boaz.jpg",
        "stats": {
            "courage": 7,
            "wisdom": 8,
            "leadership": 8,
            "compassion": 10,
            "miracles": 3
        },
        "ability": {
            "name": "Kinsman Redeemer",
            "desc": "Redeemed Ruth and Naomi — a picture of Christ's redemptive love for the church",
            "type": "GENEROUS_GRACE"
        },
        "verse": "\"The Lord repay your work, under whose wings you have come for refuge.\"",
        "reference": "Ruth 2:12",
        "story": "A prosperous landowner of Bethlehem who treated his workers with blessing and protected a poor foreign widow gleaning in his fields. Stepping forward legally as Ruth's kinsman-redeemer, he became a luminous Old Testament portrait of Christ redeeming the Church."
    },
    {
        "id": 53,
        "slug": "jephthah",
        "name": "Jephthah",
        "title": "Outcast Judge of Israel",
        "category": "Judge",
        "rarity": "Uncommon",
        "holo": "none",
        "era": "Old Testament · Judges",
        "image": "images/jephthah.jpg",
        "stats": {
            "courage": 10,
            "wisdom": 5,
            "leadership": 8,
            "compassion": 4,
            "miracles": 5
        },
        "ability": {
            "name": "Outcast Victor",
            "desc": "Rejected by family, chosen by God — defeated the Ammonites against all odds",
            "type": "GIANT_SLAYER"
        },
        "verse": "\"If You will indeed deliver the people of Ammon into my hands...\"",
        "reference": "Judges 11:30",
        "story": "Driven out by his own brothers as an outcast, Jephthah became a seasoned warrior whom Israel's elders begged to return in their hour of crisis. Though his story carries a sober warning about rash vows, the Spirit empowered him to deliver Israel from Ammon."
    },
    {
        "id": 54,
        "slug": "saint-barnabas",
        "name": "Saint Barnabas",
        "title": "Son of Encouragement",
        "category": "Apostle",
        "rarity": "Rare",
        "holo": "none",
        "era": "New Testament · Apostolic Age",
        "image": "images/barnabas.jpg",
        "stats": {
            "courage": 7,
            "wisdom": 8,
            "leadership": 8,
            "compassion": 10,
            "miracles": 6
        },
        "ability": {
            "name": "Encourager",
            "desc": "Sold everything for the church — gave Paul his first chance when no one else would",
            "type": "GENEROUS_GRACE"
        },
        "verse": "\"He was a good man, full of the Holy Spirit and of faith.\"",
        "reference": "Acts 11:24",
        "story": "Nicknamed 'Son of Encouragement' by the Apostles, Barnabas sold his land for the poor, vouched for the newly converted Paul when everyone feared him, and later gave young John Mark a second chance—proving how gentle encouragement shapes history."
    },
    {
        "id": 55,
        "slug": "saint-luke",
        "name": "Saint Luke",
        "title": "Physician & Evangelist",
        "category": "Apostle",
        "rarity": "Epic",
        "holo": "foil",
        "era": "New Testament · Apostolic Age",
        "image": "images/luke.jpg",
        "stats": {
            "courage": 7,
            "wisdom": 10,
            "leadership": 6,
            "compassion": 9,
            "miracles": 5
        },
        "ability": {
            "name": "Beloved Physician",
            "desc": "Healed bodies and souls — wrote the most detailed account of Christ's life",
            "type": "SCHOLAR_WISDOM"
        },
        "verse": "\"It seemed good to me also, having had perfect understanding of all things from the very first, to write to you an orderly account.\"",
        "reference": "Luke 1:3",
        "story": "A Gentile physician, historian, and faithful companion of Saint Paul—and by Church tradition, the first iconographer who painted the Virgin Mary. He authored both the Gospel of Luke and the Book of Acts, highlighting Christ's tenderness toward the poor, outsiders, and sinners."
    },
    {
        "id": 56,
        "slug": "saint-timothy",
        "name": "Saint Timothy",
        "title": "Young Bishop of Ephesus",
        "category": "Apostle",
        "rarity": "Rare",
        "holo": "none",
        "era": "New Testament · Apostolic Age",
        "image": "images/timothy.jpg",
        "stats": {
            "courage": 7,
            "wisdom": 8,
            "leadership": 8,
            "compassion": 8,
            "miracles": 4
        },
        "ability": {
            "name": "Youthful Faith",
            "desc": "Don't let anyone look down on your youth — a young man with an old soul for God",
            "type": "UNDERDOG_BLESSING"
        },
        "verse": "\"Let no one despise your youth, but be an example to the believers.\"",
        "reference": "1 Timothy 4:12",
        "story": "Mentored like a son by Saint Paul and raised in Scripture by his mother Eunice and grandmother Lois. Appointed young Bishop of Ephesus, he proved that youth is no barrier to steadfast leadership, purity, and sound teaching."
    },
    {
        "id": 57,
        "slug": "saint-philip",
        "name": "Saint Philip",
        "title": "Evangelist of the Nations",
        "category": "Apostle",
        "rarity": "Rare",
        "holo": "none",
        "era": "New Testament · Apostolic Age",
        "image": "images/philip.jpg",
        "stats": {
            "courage": 8,
            "wisdom": 8,
            "leadership": 7,
            "compassion": 8,
            "miracles": 8
        },
        "ability": {
            "name": "Road Baptism",
            "desc": "Led the Ethiopian eunuch to Christ on a desert road — the Gospel goes to Africa",
            "type": "MIRACLE_SURGE"
        },
        "verse": "\"Do you understand what you are reading? How can I, unless someone guides me?\"",
        "reference": "Acts 8:30-31",
        "story": "One of the seven original deacons whose preaching in Samaria sparked miracles and joy. Guided by an angel onto a desert road, he explained Isaiah 53 to the Ethiopian royal official and baptized him—carrying the Gospel early into Africa."
    },
    {
        "id": 58,
        "slug": "lazarus",
        "name": "Lazarus",
        "title": "The Risen Friend of Christ",
        "category": "Saint",
        "rarity": "Epic",
        "holo": "foil",
        "era": "New Testament · Disciples",
        "image": "images/lazarus.jpg",
        "stats": {
            "courage": 7,
            "wisdom": 6,
            "leadership": 6,
            "compassion": 8,
            "miracles": 10
        },
        "ability": {
            "name": "Risen from Death",
            "desc": "Dead four days yet called back to life — living proof of Christ's power over death",
            "type": "MIRACLE_SURGE"
        },
        "verse": "\"Lazarus, come forth!\"",
        "reference": "John 11:43",
        "story": "Close friend of Jesus from Bethany who lay four days in the tomb until Christ wept and cried, 'Lazarus, come forth!' His raising became a living sign of the coming Resurrection, and tradition remembers him later serving faithfully as Bishop of Cyprus."
    },
    {
        "id": 59,
        "slug": "martha",
        "name": "Martha",
        "title": "Devoted Servant of Christ",
        "category": "Saint",
        "rarity": "Rare",
        "holo": "none",
        "era": "New Testament · Disciples",
        "image": "images/martha.jpg",
        "stats": {
            "courage": 7,
            "wisdom": 7,
            "leadership": 7,
            "compassion": 9,
            "miracles": 4
        },
        "ability": {
            "name": "Great Confession",
            "desc": "Confessed Christ as Lord even before the resurrection — faith in action and word",
            "type": "GENEROUS_GRACE"
        },
        "verse": "\"Yes, Lord, I believe that You are the Christ, the Son of God.\"",
        "reference": "John 11:27",
        "story": "Sister of Mary and Lazarus who opened her home generously to Jesus and His disciples. Even in the depths of grief over her brother's death, Martha spoke one of the clearest confessions of faith in Scripture: 'Yes, Lord, I believe that You are the Christ, the Son of God.'"
    },
    {
        "id": 60,
        "slug": "nicodemus",
        "name": "Nicodemus",
        "title": "Seeker in the Night",
        "category": "Leader",
        "rarity": "Rare",
        "holo": "none",
        "era": "New Testament · Disciples",
        "image": "images/nicodemus.jpg",
        "stats": {
            "courage": 7,
            "wisdom": 9,
            "leadership": 8,
            "compassion": 7,
            "miracles": 3
        },
        "ability": {
            "name": "Born Again",
            "desc": "Came to Jesus in secret and learned the mystery of spiritual rebirth",
            "type": "SCHOLAR_WISDOM"
        },
        "verse": "\"Unless one is born again, he cannot see the kingdom of God.\"",
        "reference": "John 3:3",
        "story": "A respected Pharisee and member of the Sanhedrin who first visited Jesus under cover of night and heard the mystery of being born again. Though cautious at first, he spoke up for Jesus before the council and openly brought costly myrrh and aloes to honor Christ's burial."
    },
    {
        "id": 61,
        "slug": "zacchaeus",
        "name": "Zacchaeus",
        "title": "The Repentant Tax Collector",
        "category": "Saint",
        "rarity": "Uncommon",
        "holo": "none",
        "era": "New Testament · Disciples",
        "image": "images/zacchaeus.jpg",
        "stats": {
            "courage": 6,
            "wisdom": 6,
            "leadership": 6,
            "compassion": 9,
            "miracles": 3
        },
        "ability": {
            "name": "Joyful Repentance",
            "desc": "Climbed a tree to see Jesus — gave half his wealth to the poor in response",
            "type": "SECOND_CHANCE"
        },
        "verse": "\"Today salvation has come to this house.\"",
        "reference": "Luke 19:9",
        "story": "A wealthy chief tax collector in Jericho despised by his neighbors, who swallowed his pride and climbed a sycamore tree just to glimpse Jesus. Welcomed with grace by Christ, his heart overflowed into joyful generosity—giving half his wealth to the poor and repaying wrongs fourfold."
    },
    {
        "id": 62,
        "slug": "saint-marina",
        "name": "Saint Marina",
        "title": "Conqueror of Demons",
        "category": "Martyr",
        "rarity": "Legendary",
        "holo": "legendary",
        "era": "3rd–4th Century · Martyrs",
        "image": "images/marina.jpg",
        "stats": {
            "courage": 10,
            "wisdom": 7,
            "leadership": 6,
            "compassion": 7,
            "miracles": 10
        },
        "ability": {
            "name": "Dragon Slayer",
            "desc": "Defeated the devil himself in prison — her prayers shattered chains and darkness",
            "type": "GIANT_SLAYER"
        },
        "verse": "\"Be strong in the Lord and in the power of His might.\"",
        "reference": "Ephesians 6:10",
        "story": "Cast out by her pagan father at fifteen for loving Christ, Saint Marina of Antioch endured horrific prison trials—where tradition recounts her overcoming a terrifying demonic apparition in the form of a dragon through the sign of the Cross. She remains deeply beloved across the Coptic Church for courage and protection."
    },
    {
        "id": 63,
        "slug": "saint-demiana",
        "name": "Saint Demiana",
        "title": "Brave Virgin Martyr",
        "category": "Martyr",
        "rarity": "Epic",
        "holo": "foil",
        "era": "4th Century · Martyrs",
        "image": "images/demiana.jpg",
        "stats": {
            "courage": 10,
            "wisdom": 8,
            "leadership": 9,
            "compassion": 8,
            "miracles": 7
        },
        "ability": {
            "name": "40 Virgins",
            "desc": "Led 40 faithful women to stand firm — chose death over denying Christ",
            "type": "MARTYR_STAND"
        },
        "verse": "\"Whoever loses his life for My sake will find it.\"",
        "reference": "Matthew 16:25",
        "story": "The noble daughter of an Egyptian governor who chose a life of monastic devotion alongside forty virgins. When her father temporarily faltered under persecution, her fearless rebuke brought him back to Christ—and she led all forty sisters steadfastly to the crown of martyrdom."
    },
    {
        "id": 64,
        "slug": "saint-barbara",
        "name": "Saint Barbara",
        "title": "Patron Saint of Protection",
        "category": "Martyr",
        "rarity": "Epic",
        "holo": "foil",
        "era": "3rd–4th Century · Martyrs",
        "image": "images/barbara.jpg",
        "stats": {
            "courage": 10,
            "wisdom": 8,
            "leadership": 5,
            "compassion": 7,
            "miracles": 8
        },
        "ability": {
            "name": "Trinity Tower",
            "desc": "Cut three windows in her tower for the Trinity — faith that defied her own father",
            "type": "MARTYR_STAND"
        },
        "verse": "\"Do not fear those who kill the body but cannot kill the soul.\"",
        "reference": "Matthew 10:28",
        "story": "Locked in a tower by her wealthy pagan father, young Barbara came to know the Creator through contemplating the stars and heavens. Adding a third window to her tower in honor of the Holy Trinity, she confessed Christ fearlessly even when betrayed by her own father."
    },
    {
        "id": 65,
        "slug": "pope-kyrillos-vi",
        "name": "Pope Kyrillos VI",
        "title": "Man of Prayer & Miracles",
        "category": "Saint",
        "rarity": "Legendary",
        "holo": "legendary",
        "era": "20th Century · Coptic Saints",
        "image": "images/kyrillos.jpg",
        "stats": {
            "courage": 8,
            "wisdom": 9,
            "leadership": 9,
            "compassion": 10,
            "miracles": 10
        },
        "ability": {
            "name": "Miraculous Prayers",
            "desc": "Prayed and miracles happened — the beloved pope who rebuilt the cathedral of Saint Mark",
            "type": "INTERCESSION"
        },
        "verse": "\"The effective, fervent prayer of a righteous man avails much.\"",
        "reference": "James 5:16",
        "story": "The 116th Pope of Alexandria, a solitary hermit of the Old Cairo windmill turned beloved patriarch. Celebrated for praying the Divine Liturgy daily, founding the Monastery of Saint Mina, and working countless quiet miracles through fervent intercession, he sparked a modern spiritual renewal in Egypt."
    },
    {
        "id": 66,
        "slug": "saint-mercurius",
        "name": "Saint Mercurius",
        "title": "Abu Seifein · The Two-Sworded",
        "category": "Martyr",
        "rarity": "Legendary",
        "holo": "legendary",
        "era": "3rd Century · Martyrs",
        "image": "images/mercurius.jpg",
        "stats": {
            "courage": 10,
            "wisdom": 6,
            "leadership": 9,
            "compassion": 6,
            "miracles": 10
        },
        "ability": {
            "name": "Two Flaming Swords",
            "desc": "Given a divine sword by Archangel Michael — a warrior saint who fights for the faithful",
            "type": "GIANT_SLAYER"
        },
        "verse": "\"Fight the good fight of faith, lay hold on eternal life.\"",
        "reference": "1 Timothy 6:12",
        "story": "Known across Egypt as Abu Seifein ('Holder of Two Swords'), Mercurius was a brilliant young Roman military commander gifted a second heavenly sword by Archangel Michael. Refusing to sacrifice to idols after winning victory for Rome, he embraced martyrdom and remains a fierce heavenly defender."
    },
    {
        "id": 67,
        "slug": "saint-moses-the-black",
        "name": "Saint Moses the Black",
        "title": "From Robber to Saint",
        "category": "Saint",
        "rarity": "Epic",
        "holo": "foil",
        "era": "4th Century · Desert Fathers",
        "image": "images/moses_black.jpg",
        "stats": {
            "courage": 9,
            "wisdom": 9,
            "leadership": 7,
            "compassion": 9,
            "miracles": 7
        },
        "ability": {
            "name": "Radical Transformation",
            "desc": "From feared robber to beloved desert father — no one is beyond God's redemption",
            "type": "SECOND_CHANCE"
        },
        "verse": "\"If anyone is in Christ, he is a new creation.\"",
        "reference": "2 Corinthians 5:17",
        "story": "Once a towering, feared Ethiopian bandit leader, Moses fled to the monastery of Scetis and surrendered his fierce strength to radical humility and repentance. Becoming a priest and wise desert father, he chose non-violence even when raiders attacked, proving no past is beyond God's grace."
    },
    {
        "id": 68,
        "slug": "archangel-michael",
        "name": "Archangel Michael",
        "title": "Commander of the Heavenly Host",
        "category": "Archangel",
        "rarity": "Legendary",
        "holo": "celestial",
        "era": "Heavenly Host · Archangels",
        "image": "images/michael.jpg",
        "stats": {
            "courage": 10,
            "wisdom": 9,
            "leadership": 10,
            "compassion": 8,
            "miracles": 10
        },
        "ability": {
            "name": "Heavenly War",
            "desc": "Cast Satan from heaven — the protector who stands guard over God's people",
            "type": "SHEPHERD_COMMAND"
        },
        "verse": "\"Michael and his angels fought against the dragon.\"",
        "reference": "Revelation 12:7",
        "story": "Chief commander of the angelic armies whose name asks 'Who is like God?' Cast down the dragon from heaven in Revelation, defended God's people throughout Scripture, and is honored on the 12th of every Coptic month as the merciful protector and intercessor for creation."
    },
    {
        "id": 69,
        "slug": "archangel-raphael",
        "name": "Archangel Raphael",
        "title": "The Healer of God",
        "category": "Archangel",
        "rarity": "Legendary",
        "holo": "celestial",
        "era": "Heavenly Host · Archangels",
        "image": "images/raphael.jpg",
        "stats": {
            "courage": 8,
            "wisdom": 9,
            "leadership": 7,
            "compassion": 10,
            "miracles": 10
        },
        "ability": {
            "name": "Divine Healing",
            "desc": "Heals every affliction and guides travelers — God's medicine for body and soul",
            "type": "INTERCESSION"
        },
        "verse": "\"I am Raphael, one of the seven holy angels who present the prayers of the saints.\"",
        "reference": "Tobit 12:15",
        "story": "The 'Joy of Hearts' and 'Healer of God,' one of the seven archangels who stand before the Lord's throne. In the Book of Tobit, he disguised himself as a traveler to guide young Tobias safely, heal Tobit's blindness, and deliver Sarah from evil."
    },
    {
        "id": 70,
        "slug": "saint-bishoy",
        "name": "Saint Bishoy",
        "title": "Beloved of Christ",
        "category": "Saint",
        "rarity": "Epic",
        "holo": "foil",
        "era": "4th Century · Desert Fathers",
        "image": "images/bishoy.jpg",
        "stats": {
            "courage": 8,
            "wisdom": 9,
            "leadership": 7,
            "compassion": 10,
            "miracles": 9
        },
        "ability": {
            "name": "Washing Christ's Feet",
            "desc": "Washed the feet of Christ disguised as a stranger — his body remains incorrupt",
            "type": "GENEROUS_GRACE"
        },
        "verse": "\"Inasmuch as you did it to one of the least of these, you did it to Me.\"",
        "reference": "Matthew 25:40",
        "story": "A beloved disciple of Saint Pambo in Wadi El Natrun, called the 'Perfect Man' and 'Beloved of our Good Savior.' Famous for washing the feet of a weary stranger who revealed Himself as Christ, his monastery stands to this day and his body remains incorrupt."
    },
    {
        "id": 71,
        "slug": "pope-shenouda-iii",
        "name": "Pope Shenouda III",
        "title": "Teacher of Generations",
        "category": "Saint",
        "rarity": "Legendary",
        "holo": "legendary",
        "era": "20th–21st Century · Coptic Patriarch",
        "image": "images/shenouda.jpg",
        "stats": {
            "courage": 9,
            "wisdom": 10,
            "leadership": 10,
            "compassion": 9,
            "miracles": 6
        },
        "ability": {
            "name": "Shepherd of Millions",
            "desc": "Taught the faith to an entire generation — his words still echo in every Coptic heart",
            "type": "SHEPHERD_COMMAND"
        },
        "verse": "\"Feed my sheep.\"",
        "reference": "John 21:17",
        "story": "The 117th Pope of Alexandria and 'Teacher of Generations.' A monk, poet, theologian, and shepherd for forty years, he authored over 100 spiritual books, expanded Coptic Orthodox churches across every continent, and answered millions of seekers every Wednesday night with clarity and wit."
    },
    {
        "id": 72,
        "slug": "saint-john-the-baptist",
        "name": "Saint John the Baptist",
        "title": "Forerunner of the Messiah",
        "category": "Prophet",
        "rarity": "Legendary",
        "holo": "legendary",
        "era": "New Testament · Forerunner",
        "image": "images/john_baptist.jpg",
        "stats": {
            "courage": 10,
            "wisdom": 9,
            "leadership": 8,
            "compassion": 7,
            "miracles": 8
        },
        "ability": {
            "name": "Voice in the Wilderness",
            "desc": "Prepared the way of the Lord — baptized Christ Himself in the Jordan",
            "type": "MARTYR_STAND"
        },
        "verse": "\"Behold! The Lamb of God who takes away the sin of the world!\"",
        "reference": "John 1:29",
        "story": "The fiery voice crying in the wilderness, greatest among those born of women. Living simply in the desert, he called Israel to repentance, baptized Jesus in the Jordan River, pointed to 'the Lamb of God,' and bravely confronted King Herod's sin at the cost of his life."
    },
    {
        "id": 73,
        "slug": "archangel-gabriel",
        "name": "Archangel Gabriel",
        "title": "Messenger of God",
        "category": "Archangel",
        "rarity": "Legendary",
        "holo": "celestial",
        "era": "Heavenly Host · Archangels",
        "image": "images/gabriel.jpg",
        "stats": {
            "courage": 9,
            "wisdom": 10,
            "leadership": 8,
            "compassion": 9,
            "miracles": 10
        },
        "ability": {
            "name": "Divine Announcement",
            "desc": "Delivered the greatest news in history — announced the birth of the Savior to the Virgin Mary",
            "type": "PROPHETIC_SIGHT"
        },
        "verse": "\"Do not be afraid, Mary, for you have found favor with God.\"",
        "reference": "Luke 1:30",
        "story": "The heavenly herald of God's saving mysteries. He explained visions to Daniel, announced John the Baptist's birth to Zechariah, and brought the joyful Annunciation to the Virgin Mary that the Son of the Most High would be born of her."
    },
    {
        "id": 74,
        "slug": "aaron",
        "name": "Aaron",
        "title": "First High Priest of Israel",
        "category": "Priest",
        "rarity": "Epic",
        "holo": "foil",
        "era": "Old Testament · Exodus",
        "image": "images/aaron.jpg",
        "stats": {
            "courage": 6,
            "wisdom": 7,
            "leadership": 8,
            "compassion": 7,
            "miracles": 8
        },
        "ability": {
            "name": "Budding Staff",
            "desc": "His staff bloomed with almonds overnight — God's chosen priest confirmed by miracle",
            "type": "INTERCESSION"
        },
        "verse": "\"And the staff of Aaron had sprouted and put forth buds, had produced blossoms and yielded ripe almonds.\"",
        "reference": "Numbers 17:8",
        "story": "Older brother of Moses, eloquent spokesman before Pharaoh, and the first High Priest of Israel. Though he faltered with the golden calf, God mercifully confirmed his priestly calling when his dry almond staff miraculously sprouted buds, blossoms, and fruit overnight."
    },
    {
        "id": 75,
        "slug": "king-hezekiah",
        "name": "King Hezekiah",
        "title": "The Praying King",
        "category": "King",
        "rarity": "Epic",
        "holo": "foil",
        "era": "Old Testament · Kingdom of Judah",
        "image": "images/hezekiah.jpg",
        "stats": {
            "courage": 8,
            "wisdom": 8,
            "leadership": 9,
            "compassion": 7,
            "miracles": 8
        },
        "ability": {
            "name": "Prayer Warrior",
            "desc": "Turned his face to the wall and prayed — God added 15 years and destroyed 185,000 enemies",
            "type": "INTERCESSION"
        },
        "verse": "\"I have heard your prayer, I have seen your tears; surely I will heal you.\"",
        "reference": "2 Kings 20:5",
        "story": "One of Judah's most faithful reformer kings who tore down idols and restored Temple worship. When the mighty Assyrian army besieged Jerusalem, Hezekiah spread their threatening letter before the Lord in prayer—and an angel struck down 185,000 invaders overnight."
    },
    {
        "id": 76,
        "slug": "king-josiah",
        "name": "King Josiah",
        "title": "The Child Reformer",
        "category": "King",
        "rarity": "Epic",
        "holo": "foil",
        "era": "Old Testament · Kingdom of Judah",
        "image": "images/josiah.jpg",
        "stats": {
            "courage": 9,
            "wisdom": 8,
            "leadership": 9,
            "compassion": 7,
            "miracles": 4
        },
        "ability": {
            "name": "Book of the Law",
            "desc": "Found the lost scriptures and tore his robes — restored the nation to God at age eight",
            "type": "SHEPHERD_COMMAND"
        },
        "verse": "\"Because your heart was tender, and you humbled yourself before the Lord... I also have heard you.\"",
        "reference": "2 Kings 22:19",
        "story": "Crowned king at just eight years old, Josiah sought the God of David from his youth. When the lost Book of the Law was rediscovered during Temple repairs, he wept in humility and led the greatest spiritual revival in Judah's history."
    },
    {
        "id": 77,
        "slug": "enoch",
        "name": "Enoch",
        "title": "He Who Walked with God",
        "category": "Patriarch",
        "rarity": "Epic",
        "holo": "foil",
        "era": "Old Testament · Primeval",
        "image": "images/enoch.jpg",
        "stats": {
            "courage": 7,
            "wisdom": 9,
            "leadership": 6,
            "compassion": 7,
            "miracles": 10
        },
        "ability": {
            "name": "Taken by God",
            "desc": "Walked so closely with God that he never tasted death — translated directly to heaven",
            "type": "MIRACLE_SURGE"
        },
        "verse": "\"Enoch walked with God; and he was not, for God took him.\"",
        "reference": "Genesis 5:24",
        "story": "Seventh from Adam, Enoch lived in such unbroken intimacy with the Lord that Scripture sums up his 365 years simply: 'Enoch walked with God; and he was not, for God took him'—translated directly to heaven without tasting death."
    },
    {
        "id": 78,
        "slug": "melchizedek",
        "name": "Melchizedek",
        "title": "Priest-King of Salem",
        "category": "Priest",
        "rarity": "Legendary",
        "holo": "legendary",
        "era": "Old Testament · Patriarchs",
        "image": "images/melchizedek.jpg",
        "stats": {
            "courage": 7,
            "wisdom": 10,
            "leadership": 9,
            "compassion": 8,
            "miracles": 7
        },
        "ability": {
            "name": "Eternal Priesthood",
            "desc": "Without father, without mother — a priest forever, foreshadowing Christ the eternal High Priest",
            "type": "INTERCESSION"
        },
        "verse": "\"You are a priest forever according to the order of Melchizedek.\"",
        "reference": "Psalm 110:4",
        "story": "Mysterious King of Salem ('Peace') and Priest of God Most High who blessed Abraham with bread and wine—an unmistakable foreshadowing of the Eucharist and of Christ, our eternal High Priest 'according to the order of Melchizedek.'"
    },
    {
        "id": 79,
        "slug": "hosea",
        "name": "Hosea",
        "title": "Prophet of Unfailing Love",
        "category": "Prophet",
        "rarity": "Rare",
        "holo": "none",
        "era": "Old Testament · Prophets",
        "image": "images/hosea.jpg",
        "stats": {
            "courage": 8,
            "wisdom": 8,
            "leadership": 4,
            "compassion": 10,
            "miracles": 3
        },
        "ability": {
            "name": "Relentless Love",
            "desc": "Married an unfaithful wife to show God's relentless love for His unfaithful people",
            "type": "GENEROUS_GRACE"
        },
        "verse": "\"I will heal their backsliding, I will love them freely.\"",
        "reference": "Hosea 14:4",
        "story": "Called to live out a heartbreaking parable of divine love by loving and redeeming his unfaithful wife Gomer. Through his own costly faithfulness, Hosea revealed how relentlessly God pursues, heals, and restores a wandering people."
    },
    {
        "id": 80,
        "slug": "amos",
        "name": "Amos",
        "title": "The Shepherd Prophet",
        "category": "Prophet",
        "rarity": "Rare",
        "holo": "none",
        "era": "Old Testament · Prophets",
        "image": "images/amos.jpg",
        "stats": {
            "courage": 10,
            "wisdom": 8,
            "leadership": 6,
            "compassion": 8,
            "miracles": 3
        },
        "ability": {
            "name": "Justice Rolling",
            "desc": "A humble shepherd who thundered against injustice — let justice roll down like waters",
            "type": "MARTYR_STAND"
        },
        "verse": "\"But let justice run down like water, and righteousness like a mighty stream.\"",
        "reference": "Amos 5:24",
        "story": "A humble shepherd and fig-dresser from Tekoa who had no royal pedigree—yet marched north to confront wealthy, complacent Israel for crushing the poor. His thunderous cry echoes across centuries: 'Let justice run down like water!'"
    },
    {
        "id": 81,
        "slug": "habakkuk",
        "name": "Habakkuk",
        "title": "The Questioning Prophet",
        "category": "Prophet",
        "rarity": "Uncommon",
        "holo": "none",
        "era": "Old Testament · Prophets",
        "image": "images/habakkuk.jpg",
        "stats": {
            "courage": 7,
            "wisdom": 9,
            "leadership": 4,
            "compassion": 7,
            "miracles": 3
        },
        "ability": {
            "name": "Watchtower Faith",
            "desc": "Dared to question God and received an answer — the just shall live by faith",
            "type": "SCHOLAR_WISDOM"
        },
        "verse": "\"The just shall live by his faith.\"",
        "reference": "Habakkuk 2:4",
        "story": "The honest prophet who climbed his watchtower to ask God the hardest question of all: why do the wicked prosper? God answered with the cornerstone verse of faith—'The just shall live by his faith'—turning Habakkuk's complaint into a song of unshakeable joy."
    },
    {
        "id": 82,
        "slug": "zechariah",
        "name": "Zechariah",
        "title": "Prophet of the Messiah's Entry",
        "category": "Prophet",
        "rarity": "Rare",
        "holo": "none",
        "era": "Old Testament · Prophets",
        "image": "images/zechariah.jpg",
        "stats": {
            "courage": 7,
            "wisdom": 10,
            "leadership": 6,
            "compassion": 7,
            "miracles": 6
        },
        "ability": {
            "name": "Messianic Vision",
            "desc": "Saw the King riding on a donkey — prophesied the triumphal entry centuries before it happened",
            "type": "PROPHETIC_SIGHT"
        },
        "verse": "\"Rejoice greatly, O daughter of Zion! Your King is coming to you, lowly and riding on a donkey.\"",
        "reference": "Zechariah 9:9",
        "story": "Encouraged the exiles rebuilding Jerusalem's Temple through eight vivid night visions and sweeping Messianic prophecies—from the King riding humbly into Jerusalem on a donkey to the thirty pieces of silver and the pierced Shepherd."
    },
    {
        "id": 83,
        "slug": "malachi",
        "name": "Malachi",
        "title": "The Final Messenger",
        "category": "Prophet",
        "rarity": "Rare",
        "holo": "none",
        "era": "Old Testament · Prophets",
        "image": "images/malachi.jpg",
        "stats": {
            "courage": 8,
            "wisdom": 9,
            "leadership": 5,
            "compassion": 6,
            "miracles": 3
        },
        "ability": {
            "name": "Refiner's Fire",
            "desc": "Last voice before 400 years of silence — foretold the messenger who would prepare the way",
            "type": "PROPHETIC_SIGHT"
        },
        "verse": "\"But who can endure the day of His coming? For He is like a refiner's fire.\"",
        "reference": "Malachi 3:2",
        "story": "The final prophetic voice of the Old Testament before four centuries of silence. Calling God's people back from half-hearted worship, he promised the 'Sun of Righteousness' rising with healing in His wings and the forerunner who would prepare the Lord's way."
    },
    {
        "id": 84,
        "slug": "abigail",
        "name": "Abigail",
        "title": "Woman of Wisdom",
        "category": "Heroine",
        "rarity": "Rare",
        "holo": "none",
        "era": "Old Testament · Kingdom Era",
        "image": "images/abigail.jpg",
        "stats": {
            "courage": 9,
            "wisdom": 10,
            "leadership": 7,
            "compassion": 9,
            "miracles": 3
        },
        "ability": {
            "name": "Peacemaker",
            "desc": "Saved her household with wisdom and courage — talked David out of bloodshed with grace",
            "type": "SCHOLAR_WISDOM"
        },
        "verse": "\"Blessed is your advice and blessed are you, because you have kept me this day from bloodshed.\"",
        "reference": "1 Samuel 25:33",
        "story": "Married to the foolish, hot-tempered Nabal, Abigail acted swiftly when David marched in fury to avenge an insult. Meeting David with generous provisions, humility, and piercing wisdom, she stopped bloodshed and prevented the future king from staining his conscience."
    },
    {
        "id": 85,
        "slug": "jael",
        "name": "Jael",
        "title": "Warrior of the Tent",
        "category": "Heroine",
        "rarity": "Rare",
        "holo": "none",
        "era": "Old Testament · Judges",
        "image": "images/jael.jpg",
        "stats": {
            "courage": 10,
            "wisdom": 7,
            "leadership": 5,
            "compassion": 4,
            "miracles": 4
        },
        "ability": {
            "name": "Tent Peg Victory",
            "desc": "Defeated the mighty general Sisera with a tent peg — most blessed of women in the camp",
            "type": "GIANT_SLAYER"
        },
        "verse": "\"Most blessed among women is Jael.\"",
        "reference": "Judges 5:24",
        "story": "When the feared Canaanite general Sisera fled the battlefield and hid in her tent, Jael seized the moment with decisive bravery and ended twenty years of oppression with nothing more than a tent peg and mallet, fulfilling Deborah's prophecy."
    },
    {
        "id": 86,
        "slug": "simeon-the-elder",
        "name": "Simeon the Elder",
        "title": "He Who Held the Messiah",
        "category": "Saint",
        "rarity": "Epic",
        "holo": "foil",
        "era": "New Testament · Infancy",
        "image": "images/simeon.jpg",
        "stats": {
            "courage": 6,
            "wisdom": 10,
            "leadership": 5,
            "compassion": 9,
            "miracles": 7
        },
        "ability": {
            "name": "Nunc Dimittis",
            "desc": "Waited his entire life to hold the infant Christ — then departed in perfect peace",
            "type": "PROPHETIC_SIGHT"
        },
        "verse": "\"Lord, now You are letting Your servant depart in peace, for my eyes have seen Your salvation.\"",
        "reference": "Luke 2:29-30",
        "story": "A devout, righteous elder promised by the Holy Spirit that he would not die before seeing the Messiah. Taking the forty-day-old Jesus into his arms in the Temple, he blessed God with the Nunc Dimittis—sung still in Orthodox prayers."
    },
    {
        "id": 87,
        "slug": "anna-the-prophetess",
        "name": "Anna the Prophetess",
        "title": "Temple Prayer Warrior",
        "category": "Prophet",
        "rarity": "Rare",
        "holo": "none",
        "era": "New Testament · Infancy",
        "image": "images/anna.jpg",
        "stats": {
            "courage": 7,
            "wisdom": 9,
            "leadership": 5,
            "compassion": 9,
            "miracles": 5
        },
        "ability": {
            "name": "Lifelong Devotion",
            "desc": "Fasted and prayed in the temple for 60 years — recognized the Redeemer at first sight",
            "type": "PROPHETIC_SIGHT"
        },
        "verse": "\"She gave thanks to the Lord, and spoke of Him to all those who looked for redemption.\"",
        "reference": "Luke 2:38",
        "story": "Widowed after just seven years of marriage, Anna devoted decades to fasting and praying night and day in the Temple. At eighty-four, her lifelong watchfulness allowed her to recognize the infant Christ immediately and tell everyone waiting for redemption."
    },
    {
        "id": 88,
        "slug": "the-three-holy-youth",
        "name": "The Three Holy Youth",
        "title": "Furnace Survivors",
        "category": "Saint",
        "rarity": "Legendary",
        "holo": "legendary",
        "era": "Old Testament · Babylonian Exile",
        "image": "images/three_youth.jpg",
        "stats": {
            "courage": 10,
            "wisdom": 8,
            "leadership": 7,
            "compassion": 7,
            "miracles": 10
        },
        "ability": {
            "name": "Fiery Furnace",
            "desc": "Refused to bow to any idol — walked through fire with the Son of God at their side",
            "type": "MIRACLE_SURGE"
        },
        "verse": "\"Our God whom we serve is able to deliver us from the burning fiery furnace.\"",
        "reference": "Daniel 3:17",
        "story": "Ananias, Azarias, and Misael (Shadrach, Meshach, and Abednego) refused to bow to Nebuchadnezzar's golden statue even when threatened with a blazing furnace. Walking unharmed through the flames beside the Son of God, their hymn of praise is chanted in every Coptic Midnight Praise."
    },
    {
        "id": 89,
        "slug": "cornelius",
        "name": "Cornelius",
        "title": "First Gentile Convert",
        "category": "Saint",
        "rarity": "Rare",
        "holo": "none",
        "era": "New Testament · Acts",
        "image": "images/cornelius.jpg",
        "stats": {
            "courage": 8,
            "wisdom": 7,
            "leadership": 8,
            "compassion": 9,
            "miracles": 6
        },
        "ability": {
            "name": "Open Door",
            "desc": "A devout centurion whose prayers reached heaven — opened the door of faith to all nations",
            "type": "GENEROUS_GRACE"
        },
        "verse": "\"Your prayers and your alms have come up for a memorial before God.\"",
        "reference": "Acts 10:4",
        "story": "A devout Roman centurion in Caesarea known for constant prayer and generosity to the poor. Through synchronized visions to him and Saint Peter, the Holy Spirit fell on his household—throwing wide the doors of the Church to all Gentiles."
    },
    {
        "id": 90,
        "slug": "lydia",
        "name": "Lydia",
        "title": "First European Convert",
        "category": "Saint",
        "rarity": "Uncommon",
        "holo": "none",
        "era": "New Testament · Acts",
        "image": "images/lydia.jpg",
        "stats": {
            "courage": 7,
            "wisdom": 8,
            "leadership": 8,
            "compassion": 9,
            "miracles": 3
        },
        "ability": {
            "name": "Open Heart",
            "desc": "The Lord opened her heart to heed Paul's message — first convert in Europe, dealer in purple",
            "type": "GENEROUS_GRACE"
        },
        "verse": "\"The Lord opened her heart to heed the things spoken by Paul.\"",
        "reference": "Acts 16:14",
        "story": "A successful merchant of purple cloth in Philippi whose heart the Lord opened as she listened to Paul by the river. Becoming the first recorded European convert to Christ, she immediately opened her home as the anchor of the Philippian church."
    },
    {
        "id": 91,
        "slug": "priscilla-and-aquila",
        "name": "Priscilla & Aquila",
        "title": "Church in Their Home",
        "category": "Saint",
        "rarity": "Rare",
        "holo": "none",
        "era": "New Testament · Acts",
        "image": "images/priscilla.jpg",
        "stats": {
            "courage": 9,
            "wisdom": 9,
            "leadership": 8,
            "compassion": 9,
            "miracles": 3
        },
        "ability": {
            "name": "House Church",
            "desc": "Risked their own necks for Paul — taught Apollos and hosted the church in their home",
            "type": "SCHOLAR_WISDOM"
        },
        "verse": "\"Greet Priscilla and Aquila, my fellow workers in Christ Jesus, who risked their own necks for my life.\"",
        "reference": "Romans 16:3-4",
        "story": "A devoted tentmaking couple expelled from Rome who became Paul's dearest co-workers, risking their own lives for him. Hosting a church in their home, they gently mentored the eloquent Apollos in the fullness of the Gospel."
    },
    {
        "id": 92,
        "slug": "dorcas",
        "name": "Dorcas",
        "title": "Servant of the Poor",
        "category": "Saint",
        "rarity": "Uncommon",
        "holo": "none",
        "era": "New Testament · Acts",
        "image": "images/dorcas.jpg",
        "stats": {
            "courage": 5,
            "wisdom": 7,
            "leadership": 5,
            "compassion": 10,
            "miracles": 8
        },
        "ability": {
            "name": "Raised to Serve",
            "desc": "So beloved that Peter raised her from the dead — a life of charity that moved heaven",
            "type": "GENEROUS_GRACE"
        },
        "verse": "\"This woman was full of good works and charitable deeds.\"",
        "reference": "Acts 9:36",
        "story": "Also called Tabitha, a disciple in Joppa famous for sewing garments and caring tirelessly for poor widows. When she died, the grieving widows showed Saint Peter the coats she had made—and God answered Peter's prayer by raising her back to life."
    },
    {
        "id": 93,
        "slug": "saint-james",
        "name": "Saint James",
        "title": "Son of Thunder",
        "category": "Apostle",
        "rarity": "Epic",
        "holo": "foil",
        "era": "New Testament · Apostolic Age",
        "image": "images/james.jpg",
        "stats": {
            "courage": 10,
            "wisdom": 7,
            "leadership": 8,
            "compassion": 7,
            "miracles": 6
        },
        "ability": {
            "name": "First Apostolic Martyr",
            "desc": "Brother of John, first apostle to be martyred — drank the cup of Christ without hesitation",
            "type": "MARTYR_STAND"
        },
        "verse": "\"He killed James the brother of John with the sword.\"",
        "reference": "Acts 12:2",
        "story": "Brother of John and one of the 'Sons of Thunder' who witnessed Christ's Transfiguration and agony in Gethsemane. Zealous and fearless, he became the very first of the Twelve Apostles to drink Christ's cup through martyrdom under King Herod Agrippa."
    },
    {
        "id": 94,
        "slug": "saint-simon-the-zealot",
        "name": "Saint Simon the Zealot",
        "title": "The Fervent Apostle",
        "category": "Apostle",
        "rarity": "Rare",
        "holo": "none",
        "era": "New Testament · Apostolic Age",
        "image": "images/simon.jpg",
        "stats": {
            "courage": 10,
            "wisdom": 7,
            "leadership": 7,
            "compassion": 6,
            "miracles": 6
        },
        "ability": {
            "name": "Holy Zeal",
            "desc": "Transformed revolutionary fire into apostolic flame — carried the Gospel to the ends of the earth",
            "type": "MARTYR_STAND"
        },
        "verse": "\"Simon who was called the Zealot.\"",
        "reference": "Luke 6:15",
        "story": "Once a passionate revolutionary longing to overthrow Rome by force, Simon surrendered his zeal to Christ's kingdom of love. Tradition tells of him carrying the Gospel across Egypt, North Africa, and Persia before winning the martyr's crown."
    },
    {
        "id": 95,
        "slug": "saint-verena",
        "name": "Saint Verena",
        "title": "Healer of the Nile",
        "category": "Saint",
        "rarity": "Epic",
        "holo": "foil",
        "era": "3rd–4th Century · Coptic Saints",
        "image": "images/verena.jpg",
        "stats": {
            "courage": 8,
            "wisdom": 9,
            "leadership": 6,
            "compassion": 10,
            "miracles": 8
        },
        "ability": {
            "name": "Healing Waters",
            "desc": "Coptic Egyptian saint who healed the sick and taught hygiene — patroness of healing",
            "type": "GENEROUS_GRACE"
        },
        "verse": "\"I was sick and you visited Me.\"",
        "reference": "Matthew 25:36",
        "story": "A noble Egyptian Christian nurse who traveled with the Theban Legion to Switzerland. After their martyrdom, she stayed to heal the sick, care for lepers, and teach hygiene and compassion—honored to this day across both Egypt and Europe."
    },
    {
        "id": 96,
        "slug": "saint-mary-of-egypt",
        "name": "Saint Mary of Egypt",
        "title": "Desert Penitent",
        "category": "Saint",
        "rarity": "Epic",
        "holo": "foil",
        "era": "5th Century · Desert Mothers",
        "image": "images/mary_egypt.jpg",
        "stats": {
            "courage": 9,
            "wisdom": 9,
            "leadership": 4,
            "compassion": 8,
            "miracles": 10
        },
        "ability": {
            "name": "Total Transformation",
            "desc": "From great sinner to great saint — 47 years alone in the desert transformed by grace",
            "type": "SECOND_CHANCE"
        },
        "verse": "\"Where sin abounded, grace abounded much more.\"",
        "reference": "Romans 5:20",
        "story": "After seventeen years living in deep sin in Alexandria, she felt an invisible power bar her from entering the Church of the Holy Sepulchre in Jerusalem. Cut to the heart, she repented before the icon of the Virgin Mary and spent 47 years in radical desert solitude, radiating heavenly grace."
    },
    {
        "id": 97,
        "slug": "saint-pachomius",
        "name": "Saint Pachomius",
        "title": "Father of Communal Monasticism",
        "category": "Saint",
        "rarity": "Epic",
        "holo": "foil",
        "era": "4th Century · Desert Fathers",
        "image": "images/pachomius.jpg",
        "stats": {
            "courage": 7,
            "wisdom": 9,
            "leadership": 10,
            "compassion": 8,
            "miracles": 7
        },
        "ability": {
            "name": "Monastic Rule",
            "desc": "Received the angelic rule of monasticism — organized monks into the first communal monasteries",
            "type": "SHEPHERD_COMMAND"
        },
        "verse": "\"Behold, how good and how pleasant it is for brethren to dwell together in unity!\"",
        "reference": "Psalm 133:1",
        "story": "A former Roman conscript moved to faith by the kindness of Christians who fed imprisoned soldiers. Guided by an angel, he founded cenobitic (communal) monasticism in Upper Egypt—organizing thousands of monks into structured communities of prayer, work, and brotherhood."
    },
    {
        "id": 98,
        "slug": "saint-macarius-the-great",
        "name": "Saint Macarius the Great",
        "title": "Light of the Desert",
        "category": "Saint",
        "rarity": "Epic",
        "holo": "foil",
        "era": "4th Century · Desert Fathers",
        "image": "images/macarius.jpg",
        "stats": {
            "courage": 8,
            "wisdom": 10,
            "leadership": 8,
            "compassion": 9,
            "miracles": 10
        },
        "ability": {
            "name": "Desert Wisdom",
            "desc": "The greatest of the desert fathers of Scetis — his wisdom illuminated the entire monastic world",
            "type": "MIRACLE_SURGE"
        },
        "verse": "\"If you are at peace, you will be able to make peace with others.\"",
        "reference": "Sayings of the Fathers",
        "story": "A disciple of Saint Anthony and spiritual lamp of Wadi El Natrun (Scetis). Gifted with extraordinary discernment, humility, and miracle-working prayer, he taught monks to cover their neighbors' faults with mercy just as God covers ours."
    },
    {
        "id": 99,
        "slug": "saint-paul-the-hermit",
        "name": "Saint Paul the Hermit",
        "title": "First Christian Hermit",
        "category": "Saint",
        "rarity": "Rare",
        "holo": "none",
        "era": "3rd–4th Century · Desert Fathers",
        "image": "images/paul_hermit.jpg",
        "stats": {
            "courage": 8,
            "wisdom": 9,
            "leadership": 4,
            "compassion": 7,
            "miracles": 8
        },
        "ability": {
            "name": "Raven's Bread",
            "desc": "Lived alone in a cave for 90 years — a raven brought him bread daily by God's command",
            "type": "UNDERDOG_BLESSING"
        },
        "verse": "\"Your Father who is in heaven feeds them.\"",
        "reference": "Matthew 6:26",
        "story": "Fleeing persecution as a teenager, Paul settled in a quiet cave in Egypt's Eastern Desert for nearly ninety years—the first Christian hermit. God sent a raven daily to bring him half a loaf of bread, and a full loaf on the day Saint Anthony miraculously visited him."
    },
    {
        "id": 100,
        "slug": "pope-cyril-the-great",
        "name": "Pope Cyril the Great",
        "title": "Pillar of the Faith",
        "category": "Saint",
        "rarity": "Legendary",
        "holo": "legendary",
        "era": "5th Century · Church Fathers",
        "image": "images/cyril.jpg",
        "stats": {
            "courage": 9,
            "wisdom": 10,
            "leadership": 10,
            "compassion": 6,
            "miracles": 5
        },
        "ability": {
            "name": "Theotokos Defender",
            "desc": "Championed the title Theotokos at the Council of Ephesus — defended the unity of Christ's nature",
            "type": "SHEPHERD_COMMAND"
        },
        "verse": "\"The Word was made flesh and dwelt among us.\"",
        "reference": "John 1:14",
        "story": "The 24th Pope of Alexandria and 'Pillar of Faith.' Presiding over the Third Ecumenical Council of Ephesus (431 AD), he defended the unity of Christ's person and championed the title Theotokos ('Mother of God') for Saint Mary, shaping Orthodox Christology forever."
    },
    {
        "id": 101,
        "slug": "saint-karas",
        "name": "Saint Karas",
        "title": "The Anchorite",
        "category": "Saint",
        "rarity": "Epic",
        "holo": "foil",
        "era": "4th–5th Century · Desert Fathers",
        "image": "images/karas.jpg",
        "stats": {
            "courage": 9,
            "wisdom": 8,
            "leadership": 4,
            "compassion": 8,
            "miracles": 10
        },
        "ability": {
            "name": "Angelic Communion",
            "desc": "So devoted that angels brought him the Holy Communion in the desert — a life of total surrender",
            "type": "MIRACLE_SURGE"
        },
        "verse": "\"He who eats My flesh and drinks My blood abides in Me, and I in him.\"",
        "reference": "John 6:56",
        "story": "Brother of an emperor who renounced palace luxury to spend 57 hidden years in deep desert solitude in Egypt. Discovered at the end of his life by Abba Pimen, he radiated Christ's presence so brightly that angels ministered Holy Communion to him."
    },
    {
        "id": 102,
        "slug": "saint-abaskhyroun",
        "name": "Saint Abaskhyroun",
        "title": "The Soldier Saint",
        "category": "Martyr",
        "rarity": "Rare",
        "holo": "foil",
        "era": "3rd–4th Century · Martyrs",
        "image": "images/abaskhyroun.jpg",
        "stats": {
            "courage": 10,
            "wisdom": 6,
            "leadership": 7,
            "compassion": 6,
            "miracles": 8
        },
        "ability": {
            "name": "Sword of Confession",
            "desc": "Threw down his military sword to confess Christ — chose the crown of martyrdom over earthly rank",
            "type": "MARTYR_STAND"
        },
        "verse": "\"No one can serve two masters.\"",
        "reference": "Matthew 6:24",
        "story": "An Egyptian soldier of Qillin who cast down his military belt and sword rather than burn incense to pagan idols. Remaining steadfast under torture, he became a beloved Coptic martyr remembered for miracles—including the miraculous transport of his church overnight."
    },
    {
        "id": 103,
        "slug": "saint-justus",
        "name": "Saint Justus",
        "title": "The Holy Child Martyr",
        "category": "Martyr",
        "rarity": "Rare",
        "holo": "foil",
        "era": "4th Century · Child Martyrs",
        "image": "images/justus.jpg",
        "stats": {
            "courage": 10,
            "wisdom": 6,
            "leadership": 4,
            "compassion": 7,
            "miracles": 8
        },
        "ability": {
            "name": "Childlike Boldness",
            "desc": "A six-year-old boy who boldly confessed Christ — from the mouths of babes, God ordains praise",
            "type": "MARTYR_STAND"
        },
        "verse": "\"Out of the mouth of babes and nursing infants You have ordained strength.\"",
        "reference": "Psalm 8:2",
        "story": "A young boy of only six who stood with astonishing fearlessness beside his mother Saint Julitta before a Roman judge. Confessing Christ without flinching, he fulfilled the Psalm: 'Out of the mouth of babes You have ordained strength.'"
    },
    {
        "id": 104,
        "slug": "saint-bartholomew",
        "name": "Saint Bartholomew",
        "title": "The Israelite Without Guile",
        "category": "Apostle",
        "rarity": "Epic",
        "holo": "foil",
        "era": "New Testament · Apostolic Age",
        "image": "images/bartholomew.jpg",
        "stats": {
            "courage": 9,
            "wisdom": 8,
            "leadership": 7,
            "compassion": 8,
            "miracles": 7
        },
        "ability": {
            "name": "True Israelite",
            "desc": "Recognized by Christ under the fig tree — an Israelite in whom there is no deceit",
            "type": "UNDERDOG_BLESSING"
        },
        "verse": "\"Behold, an Israelite indeed, in whom is no deceit!\"",
        "reference": "John 1:47",
        "story": "Identified with Nathanael, whom Jesus praised beneath the fig tree as 'an Israelite indeed, in whom is no deceit!' Carrying the Gospel to Armenia, India, and beyond, he witnessed for Christ with pure-hearted honesty until his martyrdom."
    },
    {
        "id": 105,
        "slug": "saint-matthias",
        "name": "Saint Matthias",
        "title": "The Chosen Replacement",
        "category": "Apostle",
        "rarity": "Rare",
        "holo": "none",
        "era": "New Testament · Apostolic Age",
        "image": "images/matthias.jpg",
        "stats": {
            "courage": 8,
            "wisdom": 7,
            "leadership": 7,
            "compassion": 8,
            "miracles": 6
        },
        "ability": {
            "name": "Divine Lot",
            "desc": "Chosen by God through the casting of lots — filled the place left by Judas with faithfulness",
            "type": "UNDERDOG_BLESSING"
        },
        "verse": "\"And they cast their lots, and the lot fell on Matthias.\"",
        "reference": "Acts 1:26",
        "story": "Followed Jesus quietly from His baptism in the Jordan all the way to the Ascension without seeking the spotlight. Chosen by prayer and lot in Acts 1 to restore the number of the Twelve, he faithfully carried the Gospel to Judea and Ethiopia."
    },
    {
        "id": 106,
        "slug": "saint-jude-thaddaeus",
        "name": "Saint Jude Thaddaeus",
        "title": "Apostle of Lost Causes",
        "category": "Apostle",
        "rarity": "Epic",
        "holo": "foil",
        "era": "New Testament · Apostolic Age",
        "image": "images/jude.jpg",
        "stats": {
            "courage": 9,
            "wisdom": 8,
            "leadership": 7,
            "compassion": 9,
            "miracles": 8
        },
        "ability": {
            "name": "Hope for the Hopeless",
            "desc": "Patron of impossible cases — his intercession reaches where hope seems lost",
            "type": "INTERCESSION"
        },
        "verse": "\"Keep yourselves in the love of God, looking for the mercy of our Lord Jesus Christ.\"",
        "reference": "Jude 1:21",
        "story": "One of the Twelve Apostles and author of the concise, urgent Epistle of Jude calling believers to contend earnestly for the faith. Remembered across Christian tradition as a powerful intercessor in desperate and seemingly impossible trials."
    },
    {
        "id": 107,
        "slug": "joseph-of-arimathea",
        "name": "Joseph of Arimathea",
        "title": "Secret Disciple",
        "category": "Saint",
        "rarity": "Rare",
        "holo": "none",
        "era": "New Testament · Passion",
        "image": "images/joseph_arimathea.jpg",
        "stats": {
            "courage": 9,
            "wisdom": 8,
            "leadership": 7,
            "compassion": 9,
            "miracles": 3
        },
        "ability": {
            "name": "Burial of Christ",
            "desc": "Risked everything to bury the Lord — a secret disciple who stepped into the light at the Cross",
            "type": "GENEROUS_GRACE"
        },
        "verse": "\"Joseph of Arimathea, a prominent council member, who was himself waiting for the kingdom of God.\"",
        "reference": "Mark 15:43",
        "story": "A wealthy, respected member of the Jewish council who had followed Jesus quietly—until the darkest hour of the Cross. Stepping boldly before Pilate when others hid in fear, he claimed Christ's body and gave Him his own brand-new rock tomb."
    },
    {
        "id": 108,
        "slug": "saint-photini",
        "name": "Saint Photini",
        "title": "The Samaritan Woman",
        "category": "Saint",
        "rarity": "Epic",
        "holo": "foil",
        "era": "New Testament · Disciples",
        "image": "images/photini.jpg",
        "stats": {
            "courage": 8,
            "wisdom": 8,
            "leadership": 7,
            "compassion": 9,
            "miracles": 6
        },
        "ability": {
            "name": "Living Water",
            "desc": "Met Christ at the well and became the first evangelist — brought her entire city to faith",
            "type": "SECOND_CHANCE"
        },
        "verse": "\"Whoever drinks of the water that I shall give him will never thirst.\"",
        "reference": "John 4:14",
        "story": "Remembered in Orthodox tradition as the Samaritan Woman who met Jesus at Jacob's well. Transformed by Christ's offer of Living Water, she left her water jar behind, brought her entire town to the Messiah, and later spread the Gospel boldly to Rome."
    },
    {
        "id": 109,
        "slug": "judith",
        "name": "Judith",
        "title": "Deliverer of Israel",
        "category": "Heroine",
        "rarity": "Epic",
        "holo": "foil",
        "era": "Old Testament · Deuterocanon",
        "image": "images/judith.jpg",
        "stats": {
            "courage": 10,
            "wisdom": 9,
            "leadership": 8,
            "compassion": 6,
            "miracles": 5
        },
        "ability": {
            "name": "Holy Courage",
            "desc": "Single-handedly saved her people from destruction — a widow's bravery that changed history",
            "type": "GIANT_SLAYER"
        },
        "verse": "\"The Lord has struck him down by the hand of a woman.\"",
        "reference": "Judith 13:15",
        "story": "A devout, courageous widow who stepped forward when her besieged city of Bethulia was ready to surrender to the Assyrian general Holofernes. Trusting wholly in God through fasting and prayer, her daring plan routed the invading army and delivered Israel."
    },
    {
        "id": 110,
        "slug": "tobit",
        "name": "Tobit",
        "title": "The Righteous Exile",
        "category": "Patriarch",
        "rarity": "Rare",
        "holo": "none",
        "era": "Old Testament · Deuterocanon",
        "image": "images/tobit.jpg",
        "stats": {
            "courage": 7,
            "wisdom": 8,
            "leadership": 6,
            "compassion": 10,
            "miracles": 6
        },
        "ability": {
            "name": "Faithful in Exile",
            "desc": "Buried the dead when no one else dared — God rewarded his charity with restored sight",
            "type": "GENEROUS_GRACE"
        },
        "verse": "\"Prayer with fasting is good, but better than both is almsgiving with righteousness.\"",
        "reference": "Tobit 12:8",
        "story": "A faithful Israelite exiled in Nineveh who risked arrest to give proper burial to the slain and shared his meals with the hungry. Even after losing his eyesight, he remained steadfast in almsgiving and prayer until God sent Archangel Raphael to heal him."
    },
    {
        "id": 111,
        "slug": "jonathan",
        "name": "Jonathan",
        "title": "The Loyal Prince",
        "category": "Leader",
        "rarity": "Epic",
        "holo": "foil",
        "era": "Old Testament · Kingdom Era",
        "image": "images/jonathan.jpg",
        "stats": {
            "courage": 10,
            "wisdom": 8,
            "leadership": 8,
            "compassion": 10,
            "miracles": 3
        },
        "ability": {
            "name": "Covenant Friendship",
            "desc": "Gave up the throne for his friend David — the greatest example of loyal friendship in Scripture",
            "type": "GENEROUS_GRACE"
        },
        "verse": "\"The soul of Jonathan was knit to the soul of David, and Jonathan loved him as his own soul.\"",
        "reference": "1 Samuel 18:1",
        "story": "Crown prince of Israel and a brilliant, fearless warrior who routed a Philistine garrison with only his armor-bearer. Even more remarkable was his selfless love for David—gladly relinquishing his own right to the throne to protect God's anointed friend."
    },
    {
        "id": 112,
        "slug": "joel",
        "name": "Joel",
        "title": "Prophet of Pentecost",
        "category": "Prophet",
        "rarity": "Rare",
        "holo": "none",
        "era": "Old Testament · Prophets",
        "image": "images/joel.jpg",
        "stats": {
            "courage": 7,
            "wisdom": 9,
            "leadership": 6,
            "compassion": 7,
            "miracles": 6
        },
        "ability": {
            "name": "Spirit Outpouring",
            "desc": "Prophesied the pouring out of the Holy Spirit on all flesh — fulfilled at Pentecost",
            "type": "PROPHETIC_SIGHT"
        },
        "verse": "\"I will pour out My Spirit on all flesh; your sons and your daughters shall prophesy.\"",
        "reference": "Joel 2:28",
        "story": "During a devastating locust plague, Joel summoned Judah to tear their hearts rather than their garments and return to the merciful Lord. He delivered the breathtaking prophecy fulfilled at Pentecost: 'I will pour out My Spirit on all flesh.'"
    },
    {
        "id": 113,
        "slug": "obadiah",
        "name": "Obadiah",
        "title": "Prophet Against Pride",
        "category": "Prophet",
        "rarity": "Uncommon",
        "holo": "none",
        "era": "Old Testament · Prophets",
        "image": "images/obadiah.jpg",
        "stats": {
            "courage": 8,
            "wisdom": 8,
            "leadership": 4,
            "compassion": 5,
            "miracles": 3
        },
        "ability": {
            "name": "Pride Falls",
            "desc": "Declared God's judgment on the pride of Edom — the arrogant are brought low",
            "type": "SCHOLAR_WISDOM"
        },
        "verse": "\"The pride of your heart has deceived you.\"",
        "reference": "Obadiah 1:3",
        "story": "Author of the shortest book in the Old Testament, Obadiah spoke fearlessly against the pride and betrayal of Edom when Jerusalem fell—reminding every nation that human arrogance collapses while the Kingdom belongs eternally to the Lord."
    },
    {
        "id": 114,
        "slug": "zephaniah",
        "name": "Zephaniah",
        "title": "Prophet of the Day of the Lord",
        "category": "Prophet",
        "rarity": "Rare",
        "holo": "none",
        "era": "Old Testament · Prophets",
        "image": "images/zephaniah.jpg",
        "stats": {
            "courage": 8,
            "wisdom": 9,
            "leadership": 5,
            "compassion": 7,
            "miracles": 3
        },
        "ability": {
            "name": "Joyful Warrior",
            "desc": "Warned of judgment but revealed God's joy — the Lord rejoices over you with singing",
            "type": "PROPHETIC_SIGHT"
        },
        "verse": "\"The Lord your God in your midst, the Mighty One, will save; He will rejoice over you with gladness.\"",
        "reference": "Zephaniah 3:17",
        "story": "Prophesied during the reign of King Josiah, warning honestly of the coming Day of the Lord while painting one of the tenderest portraits of God in all Scripture: the Mighty Savior quieting His people with love and rejoicing over them with singing."
    },
    {
        "id": 115,
        "slug": "haggai",
        "name": "Haggai",
        "title": "Temple Rebuilder Prophet",
        "category": "Prophet",
        "rarity": "Uncommon",
        "holo": "none",
        "era": "Old Testament · Restoration",
        "image": "images/haggai.jpg",
        "stats": {
            "courage": 7,
            "wisdom": 8,
            "leadership": 8,
            "compassion": 6,
            "miracles": 3
        },
        "ability": {
            "name": "Build God's House",
            "desc": "Rallied a discouraged nation to finish rebuilding the temple — priorities restored",
            "type": "SHEPHERD_COMMAND"
        },
        "verse": "\"Is it time for you to dwell in your paneled houses, and this temple to lie in ruins?\"",
        "reference": "Haggai 1:4",
        "story": "When returned exiles grew discouraged and left God's Temple half-built for sixteen years, Haggai stirred their hearts in just four short sermons. Realigning their priorities, he promised that the glory of the latter house—visited by Christ Himself—would surpass the first."
    },
    {
        "id": 116,
        "slug": "nahum",
        "name": "Nahum",
        "title": "Prophet of Comfort",
        "category": "Prophet",
        "rarity": "Uncommon",
        "holo": "none",
        "era": "Old Testament · Prophets",
        "image": "images/nahum.jpg",
        "stats": {
            "courage": 8,
            "wisdom": 8,
            "leadership": 5,
            "compassion": 6,
            "miracles": 3
        },
        "ability": {
            "name": "Nineveh Falls",
            "desc": "Proclaimed the fall of the mighty city — God's patience has limits, but His justice is sure",
            "type": "UNDERDOG_BLESSING"
        },
        "verse": "\"The Lord is good, a stronghold in the day of trouble; and He knows those who trust in Him.\"",
        "reference": "Nahum 1:7",
        "story": "A century after Jonah's revival faded and Nineveh returned to brutal cruelty, Nahum comforted oppressed Judah with the assurance that God is slow to anger yet never ignores injustice—a stronghold in the day of trouble for all who trust Him."
    },
    {
        "id": 117,
        "slug": "hagar",
        "name": "Hagar",
        "title": "The God Who Sees",
        "category": "Matriarch",
        "rarity": "Rare",
        "holo": "none",
        "era": "Old Testament · Patriarchs",
        "image": "images/hagar.jpg",
        "stats": {
            "courage": 8,
            "wisdom": 6,
            "leadership": 4,
            "compassion": 8,
            "miracles": 6
        },
        "ability": {
            "name": "El Roi",
            "desc": "Alone in the desert, she named God 'the One who sees me' — even outcasts are seen by God",
            "type": "UNDERDOG_BLESSING"
        },
        "verse": "\"You are the God who sees me.\"",
        "reference": "Genesis 16:13",
        "story": "An Egyptian maidservant cast out alone into a harsh wilderness with her son Ishmael. Met tenderly by the Angel of the Lord at a desert spring, she became the only person in Scripture to give God a name: 'El Roi—the God Who Sees Me.'"
    },
    {
        "id": 118,
        "slug": "phinehas",
        "name": "Phinehas",
        "title": "The Zealous Priest",
        "category": "Priest",
        "rarity": "Rare",
        "holo": "none",
        "era": "Old Testament · Wilderness",
        "image": "images/phinehas.jpg",
        "stats": {
            "courage": 10,
            "wisdom": 7,
            "leadership": 7,
            "compassion": 4,
            "miracles": 6
        },
        "ability": {
            "name": "Covenant of Peace",
            "desc": "His zeal for God stopped the plague — earned a covenant of perpetual priesthood",
            "type": "GIANT_SLAYER"
        },
        "verse": "\"He was zealous for his God, and made atonement for the children of Israel.\"",
        "reference": "Numbers 25:13",
        "story": "Grandson of Aaron whose fearless zeal for God's holiness halted a deadly plague sweeping through Israel's camp. God honored his decisive stand with a lasting covenant of peace and perpetual priesthood."
    },
    {
        "id": 119,
        "slug": "saint-thekla",
        "name": "Saint Thekla",
        "title": "First Female Martyr",
        "category": "Martyr",
        "rarity": "Epic",
        "holo": "foil",
        "era": "1st Century · Martyrs",
        "image": "images/thekla.jpg",
        "stats": {
            "courage": 10,
            "wisdom": 8,
            "leadership": 6,
            "compassion": 8,
            "miracles": 10
        },
        "ability": {
            "name": "Untouched by Fire",
            "desc": "Beasts lay at her feet and fire could not harm her — the first female witness to give her life for Christ",
            "type": "MIRACLE_SURGE"
        },
        "verse": "\"Who shall separate us from the love of Christ?\"",
        "reference": "Romans 8:35",
        "story": "Converted by Saint Paul's preaching in Iconium, Saint Thekla became the first female martyr-witness and 'Equal to the Apostles.' Rain quenched the pyre lit beneath her and arena lions lay peacefully at her feet as she proclaimed Christ fearlessly."
    },
    {
        "id": 120,
        "slug": "saint-abraam-of-fayoum",
        "name": "Saint Abraam of Fayoum",
        "title": "Friend of the Poor",
        "category": "Saint",
        "rarity": "Epic",
        "holo": "foil",
        "era": "19th–20th Century · Coptic Saints",
        "image": "images/abraam.jpg",
        "stats": {
            "courage": 7,
            "wisdom": 8,
            "leadership": 8,
            "compassion": 10,
            "miracles": 9
        },
        "ability": {
            "name": "Give Everything",
            "desc": "Gave away every possession to the poor — even his own food, trusting God to provide",
            "type": "GENEROUS_GRACE"
        },
        "verse": "\"Give, and it will be given to you: good measure, pressed down, shaken together, and running over.\"",
        "reference": "Luke 6:38",
        "story": "Beloved Bishop of Fayoum known across Egypt as the 'Friend of the Poor.' He kept his bishopric open day and night, gave away every coin—and even his own dinner—to the needy, and answered every trial with prayer and miraculous provision."
    },
    {
        "id": 121,
        "slug": "pope-dioscorus",
        "name": "Pope Dioscorus",
        "title": "Defender of Chalcedon",
        "category": "Saint",
        "rarity": "Legendary",
        "holo": "legendary",
        "era": "5th Century · Coptic Patriarch",
        "image": "images/dioscorus.jpg",
        "stats": {
            "courage": 10,
            "wisdom": 10,
            "leadership": 9,
            "compassion": 6,
            "miracles": 5
        },
        "ability": {
            "name": "Exile for Truth",
            "desc": "Refused to compromise the faith at Chalcedon — exiled and beaten but never broke",
            "type": "SHEPHERD_COMMAND"
        },
        "verse": "\"Buy the truth, and do not sell it.\"",
        "reference": "Proverbs 23:23",
        "story": "The 25th Pope of Alexandria who stood unyielding at the Council of Chalcedon (451 AD) to guard the Alexandrian teaching of Saint Cyril on the unity of Christ. Exiled to Gangra and mistreated, he refused to trade away the Orthodox faith."
    },
    {
        "id": 122,
        "slug": "saint-phoebe",
        "name": "Saint Phoebe",
        "title": "First Deaconess",
        "category": "Saint",
        "rarity": "Uncommon",
        "holo": "none",
        "era": "New Testament · Apostolic Age",
        "image": "images/phoebe.jpg",
        "stats": {
            "courage": 7,
            "wisdom": 8,
            "leadership": 7,
            "compassion": 10,
            "miracles": 3
        },
        "ability": {
            "name": "Servant Leader",
            "desc": "Carried Paul's letter to Rome — a deaconess and patron who served the church with distinction",
            "type": "GENEROUS_GRACE"
        },
        "verse": "\"I commend to you Phoebe our sister, who is a servant of the church.\"",
        "reference": "Romans 16:1",
        "story": "A respected deaconess and benefactor of the church in Cenchreae whom Saint Paul entrusted to carry his monumental Letter to the Romans. Her quiet courage, hospitality, and servant leadership helped anchor the early Christian community."
    },
    {
        "id": 123,
        "slug": "saint-helena",
        "name": "Saint Helena",
        "title": "Finder of the True Cross",
        "category": "Saint",
        "rarity": "Legendary",
        "holo": "legendary",
        "era": "4th Century · Saints",
        "image": "images/helena.jpg",
        "stats": {
            "courage": 8,
            "wisdom": 9,
            "leadership": 9,
            "compassion": 9,
            "miracles": 9
        },
        "ability": {
            "name": "True Cross",
            "desc": "Traveled to Jerusalem and discovered the True Cross of Christ — built the Church of the Holy Sepulchre",
            "type": "SHEPHERD_COMMAND"
        },
        "verse": "\"God forbid that I should boast except in the cross of our Lord Jesus Christ.\"",
        "reference": "Galatians 6:14",
        "story": "Mother of Emperor Constantine who turned imperial influence into humble devotion. At nearly eighty years old, she journeyed to Jerusalem, uncovered the True Cross of Christ—confirmed by a miraculous healing—and built churches at Bethlehem and the Holy Sepulchre."
    },
    {
        "id": 124,
        "slug": "othniel",
        "name": "Othniel",
        "title": "First Judge of Israel",
        "category": "Judge",
        "rarity": "Uncommon",
        "holo": "none",
        "era": "Old Testament · Judges",
        "image": "images/othniel.jpg",
        "stats": {
            "courage": 9,
            "wisdom": 7,
            "leadership": 8,
            "compassion": 5,
            "miracles": 5
        },
        "ability": {
            "name": "Spirit Empowered",
            "desc": "The Spirit of the Lord came upon him — the first judge raised to deliver Israel from oppression",
            "type": "SHEPHERD_COMMAND"
        },
        "verse": "\"The Spirit of the Lord came upon him, and he judged Israel.\"",
        "reference": "Judges 3:10",
        "story": "Nephew of Caleb and the very first Judge raised up by God after Joshua's generation. Empowered by the Spirit of the Lord, he delivered Israel from Mesopotamian oppression and secured forty years of peace."
    },
    {
        "id": 125,
        "slug": "barak",
        "name": "Barak",
        "title": "Lightning Commander",
        "category": "Leader",
        "rarity": "Rare",
        "holo": "none",
        "era": "Old Testament · Judges",
        "image": "images/barak.jpg",
        "stats": {
            "courage": 9,
            "wisdom": 7,
            "leadership": 9,
            "compassion": 5,
            "miracles": 6
        },
        "ability": {
            "name": "Thunder Strike",
            "desc": "Led 10,000 men down Mount Tabor — God sent a storm that swept away the enemy's chariots",
            "type": "SHEPHERD_COMMAND"
        },
        "verse": "\"Up! For this is the day in which the Lord has delivered Sisera into your hand.\"",
        "reference": "Judges 4:14",
        "story": "Summoned by Deborah to challenge Sisera's 900 iron chariots, Barak trusted God's prophetess and marched 10,000 men down Mount Tabor. God unleashed a sudden torrential storm that bogged down the enemy chariots and handed Israel victory."
    },
    {
        "id": 126,
        "slug": "seth",
        "name": "Seth",
        "title": "Appointed Seed",
        "category": "Patriarch",
        "rarity": "Uncommon",
        "holo": "none",
        "era": "Old Testament · Primeval",
        "image": "images/seth.jpg",
        "stats": {
            "courage": 6,
            "wisdom": 7,
            "leadership": 6,
            "compassion": 7,
            "miracles": 4
        },
        "ability": {
            "name": "Righteous Line",
            "desc": "Appointed by God to replace Abel — through his line, men began to call on the name of the Lord",
            "type": "UNDERDOG_BLESSING"
        },
        "verse": "\"God has appointed another seed for me instead of Abel.\"",
        "reference": "Genesis 4:25",
        "story": "Born to Adam and Eve after the tragedy of Abel's murder as God's 'appointed seed.' Through Seth's righteous descendants—leading to Enoch, Noah, and ultimately Christ—humanity first began to call upon the name of the Lord."
    },
    {
        "id": 127,
        "slug": "bezalel",
        "name": "Bezalel",
        "title": "Spirit-Filled Artisan",
        "category": "Leader",
        "rarity": "Rare",
        "holo": "none",
        "era": "Old Testament · Exodus",
        "image": "images/bezalel.jpg",
        "stats": {
            "courage": 5,
            "wisdom": 10,
            "leadership": 7,
            "compassion": 6,
            "miracles": 6
        },
        "ability": {
            "name": "Divine Craftsmanship",
            "desc": "Filled with the Spirit of God in wisdom and skill — built the Ark of the Covenant and the Tabernacle",
            "type": "SCHOLAR_WISDOM"
        },
        "verse": "\"I have filled him with the Spirit of God, in wisdom, in understanding, in knowledge, and in all manner of workmanship.\"",
        "reference": "Exodus 31:3",
        "story": "The first person in the Bible specifically described as 'filled with the Spirit of God'—not for battle, but for art and craftsmanship! Gifted in gold, wood, bronze, and embroidery, he crafted the Ark of the Covenant and the Tabernacle."
    },
    {
        "id": 128,
        "slug": "widow-of-zarephath",
        "name": "Widow of Zarephath",
        "title": "The Faithful Provider",
        "category": "Heroine",
        "rarity": "Uncommon",
        "holo": "none",
        "era": "Old Testament · Prophets",
        "image": "images/widow_zarephath.jpg",
        "stats": {
            "courage": 7,
            "wisdom": 6,
            "leadership": 3,
            "compassion": 10,
            "miracles": 8
        },
        "ability": {
            "name": "Never-Empty Jar",
            "desc": "Gave her last meal to the prophet — and her flour and oil never ran out",
            "type": "GENEROUS_GRACE"
        },
        "verse": "\"The bin of flour was not used up, nor did the jar of oil run dry.\"",
        "reference": "1 Kings 17:16",
        "story": "Down to her very last handful of flour during a lethal famine, this Gentile widow still obeyed Elijah's request to bake bread for him first. God rewarded her radical generosity so her jar of flour and jug of oil never ran dry—and later raised her son back to life."
    },
    {
        "id": 129,
        "slug": "susanna",
        "name": "Susanna",
        "title": "The Vindicated Innocent",
        "category": "Heroine",
        "rarity": "Rare",
        "holo": "none",
        "era": "Old Testament · Deuterocanon",
        "image": "images/susanna.jpg",
        "stats": {
            "courage": 9,
            "wisdom": 8,
            "leadership": 5,
            "compassion": 7,
            "miracles": 5
        },
        "ability": {
            "name": "Innocent Vindicated",
            "desc": "Falsely accused but saved by Daniel's wisdom — God defends the righteous who cry to Him",
            "type": "MARTYR_STAND"
        },
        "verse": "\"God raised up the holy spirit of a young boy named Daniel.\"",
        "reference": "Daniel 13:45",
        "story": "A righteous woman in Babylon falsely framed by two corrupt elders who tried to blackmail her. Choosing potential death over sinning against God, her silent cry to heaven was answered when young Daniel exposed the liars through cross-examination."
    },
    {
        "id": 130,
        "slug": "zipporah",
        "name": "Zipporah",
        "title": "Wife of Moses",
        "category": "Matriarch",
        "rarity": "Uncommon",
        "holo": "none",
        "era": "Old Testament · Exodus",
        "image": "images/zipporah.jpg",
        "stats": {
            "courage": 9,
            "wisdom": 7,
            "leadership": 5,
            "compassion": 6,
            "miracles": 4
        },
        "ability": {
            "name": "Quick Action",
            "desc": "Her swift obedience saved Moses' life on the road — a woman of decisive faith",
            "type": "UNDERDOG_BLESSING"
        },
        "verse": "\"Then Zipporah took a sharp stone and cut off the foreskin of her son.\"",
        "reference": "Exodus 4:25",
        "story": "Daughter of Jethro in Midian and wife of Moses during his forty years as a shepherd. On the dangerous journey back to Egypt, her sharp awareness and swift obedience saved Moses' life so he could fulfill his mission to deliver Israel."
    },
    {
        "id": 131,
        "slug": "elizabeth",
        "name": "Elizabeth",
        "title": "Mother of the Forerunner",
        "category": "Matriarch",
        "rarity": "Epic",
        "holo": "foil",
        "era": "New Testament · Infancy",
        "image": "images/elizabeth.jpg",
        "stats": {
            "courage": 7,
            "wisdom": 8,
            "leadership": 5,
            "compassion": 9,
            "miracles": 7
        },
        "ability": {
            "name": "Blessed Among Women",
            "desc": "Barren until old age, then filled with the Holy Spirit — the first to call Mary the Mother of the Lord",
            "type": "UNDERDOG_BLESSING"
        },
        "verse": "\"Blessed are you among women, and blessed is the fruit of your womb!\"",
        "reference": "Luke 1:42",
        "story": "A righteous descendant of Aaron who waited faithfully through lifelong barrenness before conceiving Saint John the Baptist in old age. Filled with the Holy Spirit at Mary's greeting, she became the very first person to proclaim Mary 'the Mother of my Lord.'"
    },
    {
        "id": 132,
        "slug": "saint-catherine",
        "name": "Saint Catherine",
        "title": "Scholar & Martyr of Alexandria",
        "category": "Martyr",
        "rarity": "Legendary",
        "holo": "legendary",
        "era": "4th Century · Martyrs",
        "image": "images/catherine.jpg",
        "stats": {
            "courage": 10,
            "wisdom": 10,
            "leadership": 7,
            "compassion": 7,
            "miracles": 8
        },
        "ability": {
            "name": "Breaking Wheel",
            "desc": "Debated and converted 50 philosophers — the wheel built to kill her shattered at her touch",
            "type": "SCHOLAR_WISDOM"
        },
        "verse": "\"I will give you a mouth and wisdom which all your adversaries will not be able to contradict.\"",
        "reference": "Luke 21:15",
        "story": "A brilliant young scholar of Alexandria who confronted Emperor Maxentius and debated fifty of the empire's sharpest pagan philosophers—converting them all to Christ! When tied to a spiked torture wheel, the wheel miraculously shattered at her touch."
    },
    {
        "id": 133,
        "slug": "saint-ignatius-of-antioch",
        "name": "Saint Ignatius of Antioch",
        "title": "Bearer of God",
        "category": "Martyr",
        "rarity": "Legendary",
        "holo": "legendary",
        "era": "1st–2nd Century · Apostolic Fathers",
        "image": "images/ignatius.jpg",
        "stats": {
            "courage": 10,
            "wisdom": 10,
            "leadership": 9,
            "compassion": 8,
            "miracles": 5
        },
        "ability": {
            "name": "Wheat of God",
            "desc": "Begged that nothing prevent his martyrdom — 'I am the wheat of God, ground by the teeth of beasts'",
            "type": "MARTYR_STAND"
        },
        "verse": "\"Let me be food for the wild beasts, through whom I can reach God. I am God's wheat.\"",
        "reference": "Letter to the Romans",
        "story": "Disciple of Saint John and Bishop of Antioch marched in chains to Rome for the arena. Along the journey he wrote seven blazing letters strengthening churches in the Eucharist and unity, calling himself 'God's wheat, ground by the teeth of beasts to become pure bread of Christ.'"
    },
    {
        "id": 134,
        "slug": "pope-peter-the-seal",
        "name": "Pope Peter the Seal",
        "title": "Last Patriarch Martyred",
        "category": "Martyr",
        "rarity": "Epic",
        "holo": "foil",
        "era": "4th Century · Coptic Patriarch",
        "image": "images/peter_seal.jpg",
        "stats": {
            "courage": 10,
            "wisdom": 9,
            "leadership": 9,
            "compassion": 8,
            "miracles": 6
        },
        "ability": {
            "name": "Seal of Martyrs",
            "desc": "The last pope of Alexandria to be martyred — sealed the age of persecution with his blood",
            "type": "MARTYR_STAND"
        },
        "verse": "\"Be faithful until death, and I will give you the crown of life.\"",
        "reference": "Revelation 2:10",
        "story": "The 17th Pope of Alexandria, honored as the 'Seal of the Martyrs'—the final patriarch slain in the Great Persecution. Refusing to readmit unrepentant Arius after a vision of Christ in a torn tunic, he surrendered himself voluntarily to spare his flock from slaughter."
    },
    {
        "id": 135,
        "slug": "saint-basil-the-great",
        "name": "Saint Basil the Great",
        "title": "Pillar of the Church",
        "category": "Saint",
        "rarity": "Legendary",
        "holo": "legendary",
        "era": "4th Century · Church Fathers",
        "image": "images/basil.jpg",
        "stats": {
            "courage": 9,
            "wisdom": 10,
            "leadership": 10,
            "compassion": 10,
            "miracles": 6
        },
        "ability": {
            "name": "Liturgy of Basil",
            "desc": "Wrote the great liturgy, defended the Trinity, and built the first hospital — a titan of the faith",
            "type": "GENEROUS_GRACE"
        },
        "verse": "\"A good deed is never lost; he who sows courtesy reaps friendship.\"",
        "reference": "Moralia",
        "story": "Cappadocian theologian, bishop, and author of the Liturgy of Saint Basil prayed every Sunday in the Coptic Church. While fiercely defending the Trinity against emperors, he also built the 'Basiliad'—a vast city of mercy housing the first public hospital and shelter for the poor."
    },
    {
        "id": 136,
        "slug": "saint-ephrem-the-syrian",
        "name": "Saint Ephrem the Syrian",
        "title": "Harp of the Holy Spirit",
        "category": "Saint",
        "rarity": "Epic",
        "holo": "foil",
        "era": "4th Century · Church Fathers",
        "image": "images/ephrem.jpg",
        "stats": {
            "courage": 7,
            "wisdom": 10,
            "leadership": 6,
            "compassion": 9,
            "miracles": 5
        },
        "ability": {
            "name": "Sacred Poetry",
            "desc": "Composed thousands of hymns — the Harp of the Holy Spirit whose poetry still echoes in worship",
            "type": "SCHOLAR_WISDOM"
        },
        "verse": "\"Speaking to one another in psalms and hymns and spiritual songs.\"",
        "reference": "Ephesians 5:19",
        "story": "A humble deacon, poet, and theologian nicknamed the 'Harp of the Holy Spirit.' Writing hundreds of luminous hymns to teach Orthodox truth through beauty and song, he also organized famine relief for the starving of Edessa at the end of his life."
    },
    {
        "id": 137,
        "slug": "archangel-suriel",
        "name": "Archangel Suriel",
        "title": "Angel of the Trumpet",
        "category": "Archangel",
        "rarity": "Legendary",
        "holo": "celestial",
        "era": "Heavenly Host · Archangels",
        "image": "images/suriel.jpg",
        "stats": {
            "courage": 9,
            "wisdom": 9,
            "leadership": 8,
            "compassion": 9,
            "miracles": 10
        },
        "ability": {
            "name": "Trumpet Call",
            "desc": "Sounds the trumpet at the last day — the angel who escorts souls to their eternal rest",
            "type": "MIRACLE_SURGE"
        },
        "verse": "\"For the Lord Himself will descend from heaven with a shout, with the voice of an archangel.\"",
        "reference": "1 Thessalonians 4:16",
        "story": "The Fourth Archangel honored in the Coptic Orthodox Church, known as the 'Trumpeter' and 'He who rejoices in God.' Standing continually in praise before the throne, he comforts grieving souls and will sound the trumpet at the Resurrection."
    },
    {
        "id": 138,
        "slug": "saint-dimas",
        "name": "Saint Dimas",
        "title": "The Good Thief",
        "category": "Saint",
        "rarity": "Epic",
        "holo": "foil",
        "era": "New Testament · Passion",
        "image": "images/dismas.jpg",
        "stats": {
            "courage": 8,
            "wisdom": 6,
            "leadership": 2,
            "compassion": 7,
            "miracles": 6
        },
        "ability": {
            "name": "Paradise Today",
            "desc": "With his last breath confessed Christ as Lord — the first human to enter paradise after the Cross",
            "type": "SECOND_CHANCE"
        },
        "verse": "\"Today you will be with Me in Paradise.\"",
        "reference": "Luke 23:43",
        "story": "The repentant thief crucified beside Jesus who defended Christ's innocence and asked simply, 'Lord, remember me when You come into Your kingdom.' With a single humble prayer at the eleventh hour, he became the first human to enter Paradise with Christ."
    },
    {
        "id": 139,
        "slug": "judas-maccabeus",
        "name": "Judas Maccabeus",
        "title": "The Hammer of God",
        "category": "Leader",
        "rarity": "Legendary",
        "holo": "legendary",
        "era": "Old Testament · Intertestamental",
        "image": "images/maccabeus.jpg",
        "stats": {
            "courage": 10,
            "wisdom": 7,
            "leadership": 10,
            "compassion": 6,
            "miracles": 6
        },
        "ability": {
            "name": "Temple Rededication",
            "desc": "Defeated the mighty Seleucid Empire and rededicated the Temple — the Hammer who never surrendered",
            "type": "GIANT_SLAYER"
        },
        "verse": "\"It is not on the size of the army that victory depends, but strength comes from Heaven.\"",
        "reference": "1 Maccabees 3:19",
        "story": "Nicknamed 'The Hammer,' Judas Maccabeus led a tiny band of faithful fighters against the mighty Seleucid Empire when worship of God was outlawed. Trusting Heaven over numbers, he liberated Jerusalem and rededicated the desecrated Temple."
    },
    {
        "id": 140,
        "slug": "king-asa",
        "name": "King Asa",
        "title": "The Reformer King",
        "category": "King",
        "rarity": "Rare",
        "holo": "none",
        "era": "Old Testament · Kingdom of Judah",
        "image": "images/asa.jpg",
        "stats": {
            "courage": 8,
            "wisdom": 8,
            "leadership": 8,
            "compassion": 6,
            "miracles": 5
        },
        "ability": {
            "name": "Idol Smasher",
            "desc": "Smashed every idol in the land and restored true worship — even removed his own grandmother for idolatry",
            "type": "SHEPHERD_COMMAND"
        },
        "verse": "\"Lord, it is nothing for You to help, whether with many or with those who have no power.\"",
        "reference": "2 Chronicles 14:11",
        "story": "Early in his reign, King Asa tore down idols across Judah—even deposing his own grandmother for idolatry—and cried to God against an army of a million invaders: 'It is nothing for You to help, whether with many or with those who have no power!'"
    },
    {
        "id": 141,
        "slug": "king-jehoshaphat",
        "name": "King Jehoshaphat",
        "title": "The Worship Warrior",
        "category": "King",
        "rarity": "Epic",
        "holo": "foil",
        "era": "Old Testament · Kingdom of Judah",
        "image": "images/jehoshaphat.jpg",
        "stats": {
            "courage": 8,
            "wisdom": 8,
            "leadership": 9,
            "compassion": 7,
            "miracles": 8
        },
        "ability": {
            "name": "Praise Battle",
            "desc": "Sent worship singers ahead of the army — the enemy destroyed themselves as Israel sang",
            "type": "INTERCESSION"
        },
        "verse": "\"Believe in the Lord your God, and you shall be established; believe His prophets, and you shall prosper.\"",
        "reference": "2 Chronicles 20:20",
        "story": "When three hostile armies marched on Jerusalem, Jehoshaphat proclaimed a national fast and placed robed praise singers at the front of his soldiers. As Judah sang 'Praise the Lord, for His mercy endures forever,' God threw the enemy armies into confusion."
    },
    {
        "id": 142,
        "slug": "the-centurion",
        "name": "The Centurion",
        "title": "Man of Great Faith",
        "category": "Saint",
        "rarity": "Rare",
        "holo": "none",
        "era": "New Testament · Gospels",
        "image": "images/centurion.jpg",
        "stats": {
            "courage": 8,
            "wisdom": 9,
            "leadership": 8,
            "compassion": 9,
            "miracles": 6
        },
        "ability": {
            "name": "Word of Authority",
            "desc": "Understood Christ's authority like no one else — Jesus marveled at a Roman's faith",
            "type": "UNDERDOG_BLESSING"
        },
        "verse": "\"I have not found such great faith, not even in Israel!\"",
        "reference": "Matthew 8:10",
        "story": "A Roman officer in Capernaum who loved his sick servant deeply and helped build the local synagogue. Understanding spiritual authority immediately, he told Jesus 'Only speak a word, and my servant will be healed'—making Jesus marvel at his extraordinary faith."
    },
    {
        "id": 143,
        "slug": "the-canaanite-woman",
        "name": "The Canaanite Woman",
        "title": "Mother of Persistent Faith",
        "category": "Heroine",
        "rarity": "Rare",
        "holo": "none",
        "era": "New Testament · Gospels",
        "image": "images/canaanite_woman.jpg",
        "stats": {
            "courage": 9,
            "wisdom": 9,
            "leadership": 4,
            "compassion": 10,
            "miracles": 6
        },
        "ability": {
            "name": "Even the Crumbs",
            "desc": "Would not take no for an answer — her persistence moved Jesus to call her faith great",
            "type": "INTERCESSION"
        },
        "verse": "\"O woman, great is your faith! Let it be to you as you desire.\"",
        "reference": "Matthew 15:28",
        "story": "A Gentile mother desperate for her tormented daughter who refused to be silenced or discouraged. Her humble, witty persistence—asking for 'even the crumbs that fall from the master's table'—moved Christ to praise her great faith and heal her child instantly."
    },
    {
        "id": 144,
        "slug": "saint-abanoub",
        "name": "Saint Abanoub",
        "title": "The Child Confessor",
        "category": "Martyr",
        "rarity": "Rare",
        "holo": "foil",
        "era": "4th Century · Child Martyrs",
        "image": "images/abanoub.jpg",
        "stats": {
            "courage": 10,
            "wisdom": 6,
            "leadership": 4,
            "compassion": 7,
            "miracles": 8
        },
        "ability": {
            "name": "Young Confessor",
            "desc": "A twelve-year-old boy who refused to deny Christ — his blood became seed for the Coptic Church",
            "type": "MARTYR_STAND"
        },
        "verse": "\"Do not fear those who kill the body but cannot kill the soul.\"",
        "reference": "Matthew 10:28",
        "story": "A joyful twelve-year-old Egyptian boy from Nehisa who gave his inheritance to the poor after his parents passed away, then walked boldly to the governor to confess Christ. Strengthened by Archangel Michael through brutal trials, his childlike courage inspired crowds to believe."
    },
    {
        "id": 145,
        "slug": "anba-noufer",
        "name": "Anba Noufer",
        "title": "The Desert Hermit",
        "category": "Saint",
        "rarity": "Epic",
        "holo": "foil",
        "era": "4th Century · Desert Fathers",
        "image": "images/noufer.jpg",
        "stats": {
            "courage": 9,
            "wisdom": 9,
            "leadership": 4,
            "compassion": 8,
            "miracles": 10
        },
        "ability": {
            "name": "Desert Solitude",
            "desc": "Lived alone in the desert for 70 years — angels brought him communion and his hair became his garment",
            "type": "MIRACLE_SURGE"
        },
        "verse": "\"Be still, and know that I am God.\"",
        "reference": "Psalm 46:10",
        "story": "Known as Saint Onuphrius the Great, Anba Noufer spent seventy years in the deepest Egyptian desert clad only in his own long hair and a belt of leaves. God sustained him with a miraculous date palm, a desert spring, and weekly Holy Communion brought by angels."
    },
    {
        "id": 146,
        "slug": "didymus-the-blind",
        "name": "Didymus the Blind",
        "title": "Sightless Scholar",
        "category": "Saint",
        "rarity": "Rare",
        "holo": "none",
        "era": "4th Century · School of Alexandria",
        "image": "images/didymus.jpg",
        "stats": {
            "courage": 7,
            "wisdom": 10,
            "leadership": 8,
            "compassion": 7,
            "miracles": 4
        },
        "ability": {
            "name": "Inner Vision",
            "desc": "Blind from age four yet became the greatest theologian of his day — headed the School of Alexandria",
            "type": "SCHOLAR_WISDOM"
        },
        "verse": "\"We walk by faith, not by sight.\"",
        "reference": "2 Corinthians 5:7",
        "story": "Blinded at age four, Didymus carved wooden letters with his fingers to master Scripture, philosophy, and music by memory. Appointed by Saint Athanasius to head the famous Catechetical School of Alexandria, he mentored giants like Saint Jerome and Saint Rufinus."
    },
    {
        "id": 147,
        "slug": "saint-clement-of-alexandria",
        "name": "Saint Clement of Alexandria",
        "title": "Bridge of Faith & Philosophy",
        "category": "Saint",
        "rarity": "Epic",
        "holo": "foil",
        "era": "2nd–3rd Century · School of Alexandria",
        "image": "images/clement.jpg",
        "stats": {
            "courage": 7,
            "wisdom": 10,
            "leadership": 7,
            "compassion": 8,
            "miracles": 3
        },
        "ability": {
            "name": "Christian Philosophy",
            "desc": "Proved that faith and reason are allies — the teacher who showed Greek philosophers the way to Christ",
            "type": "SCHOLAR_WISDOM"
        },
        "verse": "\"The knowledge of God is the beginning of wisdom.\"",
        "reference": "Stromata",
        "story": "A brilliant Greek philosopher who found true wisdom in Christ and led the Catechetical School of Alexandria. Through his writings, he showed educated seekers across the Mediterranean that faith and reason harmonize in the Divine Logos."
    },
    {
        "id": 148,
        "slug": "shem",
        "name": "Shem",
        "title": "Father of the Semitic Peoples",
        "category": "Patriarch",
        "rarity": "Uncommon",
        "holo": "none",
        "era": "Old Testament · Primeval",
        "image": "images/shem.jpg",
        "stats": {
            "courage": 6,
            "wisdom": 8,
            "leadership": 7,
            "compassion": 8,
            "miracles": 4
        },
        "ability": {
            "name": "Respectful Son",
            "desc": "Walked backward to cover his father's shame — blessed by Noah with a special blessing",
            "type": "UNDERDOG_BLESSING"
        },
        "verse": "\"Blessed be the Lord, the God of Shem.\"",
        "reference": "Genesis 9:26",
        "story": "Noah's faithful son who honored his father with dignity and humility after the Flood. Receiving a special blessing—'Blessed be the Lord, the God of Shem'—he became the ancestor of Abraham, Israel, and the Messianic line."
    },
    {
        "id": 149,
        "slug": "jairus",
        "name": "Jairus",
        "title": "The Desperate Father",
        "category": "Saint",
        "rarity": "Rare",
        "holo": "none",
        "era": "New Testament · Gospels",
        "image": "images/jairus.jpg",
        "stats": {
            "courage": 8,
            "wisdom": 6,
            "leadership": 7,
            "compassion": 9,
            "miracles": 7
        },
        "ability": {
            "name": "Do Not Fear",
            "desc": "His daughter died but Jesus said 'only believe' — and the dead girl rose at Christ's command",
            "type": "INTERCESSION"
        },
        "verse": "\"Do not be afraid; only believe.\"",
        "reference": "Mark 5:36",
        "story": "A synagogue ruler who cast aside social status to fall at Jesus' feet begging for his dying twelve-year-old daughter. Even when messengers announced she had already died, Jairus clung to Christ's words—'Do not be afraid; only believe'—and watched her rise."
    },
    {
        "id": 150,
        "slug": "saint-john-the-short",
        "name": "Saint John the Short",
        "title": "Tree of Obedience",
        "category": "Saint",
        "rarity": "Epic",
        "holo": "foil",
        "era": "4th Century · Desert Fathers",
        "image": "images/john_short.jpg",
        "stats": {
            "courage": 7,
            "wisdom": 9,
            "leadership": 6,
            "compassion": 9,
            "miracles": 10
        },
        "ability": {
            "name": "Obedience Tree",
            "desc": "Watered a dry stick daily in obedience — it grew into a miraculous fruit-bearing tree",
            "type": "MIRACLE_SURGE"
        },
        "verse": "\"If you are willing and obedient, you shall eat the good of the land.\"",
        "reference": "Isaiah 1:19",
        "story": "A tiny, joyful monk of Scetis whose spiritual father tested him by planting a dry walking stick two miles from water and telling him to water it daily. After three years of humble obedience, the dead stick burst into a living, fruit-bearing 'Tree of Obedience.'"
    },
    {
        "id": 151,
        "slug": "the-maccabee-martyrs",
        "name": "The Maccabee Martyrs",
        "title": "Seven Brothers & Their Mother",
        "category": "Martyr",
        "rarity": "Legendary",
        "holo": "legendary",
        "era": "Old Testament · Deuterocanon",
        "image": "images/maccabee_martyrs.jpg",
        "stats": {
            "courage": 10,
            "wisdom": 8,
            "leadership": 7,
            "compassion": 8,
            "miracles": 5
        },
        "ability": {
            "name": "Family of Faith",
            "desc": "Seven brothers and their mother chose death over disobedience — each one stronger than the last",
            "type": "MARTYR_STAND"
        },
        "verse": "\"The King of the universe will raise us up to an everlasting renewal of life.\"",
        "reference": "2 Maccabees 7:9",
        "story": "Seven Jewish brothers and their heroic mother Saint Solomonia who refused King Antiochus' command to violate God's law. Encouraging each son one by one with unwavering hope in the Resurrection, the mother stood last of all—honored as early witnesses of eternal life."
    },
    {
        "id": 152,
        "slug": "saint-john-chrysostom",
        "name": "Saint John Chrysostom",
        "title": "The Golden Mouth",
        "category": "Saint",
        "rarity": "Legendary",
        "holo": "legendary",
        "era": "4th–5th Century · Church Fathers",
        "image": "images/chrysostom.jpg",
        "stats": {
            "courage": 10,
            "wisdom": 10,
            "leadership": 9,
            "compassion": 9,
            "miracles": 5
        },
        "ability": {
            "name": "Golden Tongue",
            "desc": "The greatest preacher in church history — his sermons moved empires and comforted the broken",
            "type": "SCHOLAR_WISDOM"
        },
        "verse": "\"No one can harm the man who does himself no wrong.\"",
        "reference": "Letter from Exile",
        "story": "Archbishop of Constantinople nicknamed 'Golden Mouth' for his electrifying preaching and fearless care for the poor. Exiled twice by empresses for condemning greed and hypocrisy, his Paschal Homily and Divine Liturgy remain treasures of the universal Church."
    },
    {
        "id": 153,
        "slug": "saint-reweis",
        "name": "Saint Reweis",
        "title": "The Simple Saint",
        "category": "Saint",
        "rarity": "Rare",
        "holo": "none",
        "era": "14th–15th Century · Coptic Saints",
        "image": "images/reweis.jpg",
        "stats": {
            "courage": 6,
            "wisdom": 6,
            "leadership": 3,
            "compassion": 9,
            "miracles": 10
        },
        "ability": {
            "name": "Childlike Wonder",
            "desc": "A simple man whose childlike faith worked mighty miracles — God's power perfected in weakness",
            "type": "MIRACLE_SURGE"
        },
        "verse": "\"My grace is sufficient for you, for My strength is made perfect in weakness.\"",
        "reference": "2 Corinthians 12:9",
        "story": "A humble salt-seller named Freig who carried his salt on a beloved camel named Reweis and gave away his earnings to the hungry. Embracing voluntary poverty, fasting, and deep prayer in Cairo, his childlike simplicity radiated miracles and healed wounded hearts."
    }
];
