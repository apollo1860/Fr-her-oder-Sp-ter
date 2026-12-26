// Songliste: Jahr|Interpret|Titel – eine Zeile pro Lied.
// Es zählt das Jahr, in dem diese Aufnahme zum ersten Mal erschienen ist
// (Single oder Album, je nachdem, was früher war).
const SONG_LISTS = {
  int: `
1954|Bill Haley & His Comets|Rock Around the Clock
1955|Little Richard|Tutti Frutti
1956|Elvis Presley|Hound Dog
1956|Johnny Cash|I Walk the Line
1957|Elvis Presley|Jailhouse Rock
1957|Jerry Lee Lewis|Great Balls of Fire
1958|Chuck Berry|Johnny B. Goode
1958|Ritchie Valens|La Bamba
1958|Domenico Modugno|Nel blu dipinto di blu
1959|Ray Charles|What'd I Say
1960|Chubby Checker|The Twist
1961|Ben E. King|Stand by Me
1961|Elvis Presley|Can't Help Falling in Love
1963|Johnny Cash|Ring of Fire
1963|The Beatles|She Loves You
1963|The Beatles|I Want to Hold Your Hand
1964|The Beatles|A Hard Day's Night
1964|The Animals|The House of the Rising Sun
1964|Roy Orbison|Oh, Pretty Woman
1965|The Rolling Stones|(I Can't Get No) Satisfaction
1965|The Beatles|Yesterday
1965|The Beatles|Help!
1966|The Beach Boys|Good Vibrations
1966|The Rolling Stones|Paint It, Black
1967|Aretha Franklin|Respect
1967|The Doors|Light My Fire
1967|Van Morrison|Brown Eyed Girl
1967|Procol Harum|A Whiter Shade of Pale
1967|Frankie Valli|Can't Take My Eyes Off You
1967|Louis Armstrong|What a Wonderful World
1968|The Beatles|Hey Jude
1968|Steppenwolf|Born to Be Wild
1969|Neil Diamond|Sweet Caroline
1969|Creedence Clearwater Revival|Bad Moon Rising
1969|Creedence Clearwater Revival|Fortunate Son
1969|Elvis Presley|Suspicious Minds
1969|The Beatles|Here Comes the Sun
1969|David Bowie|Space Oddity
1969|Led Zeppelin|Whole Lotta Love
1970|The Beatles|Let It Be
1970|Black Sabbath|Paranoid
1970|The Jackson 5|ABC
1970|Simon & Garfunkel|Cecilia
1971|John Lennon|Imagine
1971|Led Zeppelin|Stairway to Heaven
1971|John Denver|Take Me Home, Country Roads
1971|Bill Withers|Ain't No Sunshine
1971|T. Rex|Get It On
1972|Elton John|Rocket Man
1972|Deep Purple|Smoke on the Water
1972|Stevie Wonder|Superstition
1973|Dolly Parton|Jolene
1973|Bob Dylan|Knockin' on Heaven's Door
1974|ABBA|Waterloo
1974|Lynyrd Skynyrd|Sweet Home Alabama
1974|Carl Douglas|Kung Fu Fighting
1975|Queen|Bohemian Rhapsody
1975|ABBA|Mamma Mia
1975|Aerosmith|Walk This Way
1976|ABBA|Dancing Queen
1976|Boney M.|Daddy Cool
1976|Eagles|Hotel California
1977|Bee Gees|Stayin' Alive
1977|Queen|We Will Rock You
1977|Fleetwood Mac|Dreams
1977|David Bowie|Heroes
1977|Baccara|Yes Sir, I Can Boogie
1977|Ram Jam|Black Betty
1978|Boney M.|Rasputin
1978|Village People|Y.M.C.A.
1978|Gloria Gaynor|I Will Survive
1978|Toto|Hold the Line
1978|Earth, Wind & Fire|September
1979|ABBA|Gimme! Gimme! Gimme!
1979|AC/DC|Highway to Hell
1979|Pink Floyd|Another Brick in the Wall
1979|The Sugarhill Gang|Rapper's Delight
1979|The Buggles|Video Killed the Radio Star
1979|KISS|I Was Made for Lovin' You
1979|The Police|Message in a Bottle
1979|Michael Jackson|Don't Stop 'Til You Get Enough
1980|AC/DC|Back in Black
1980|Queen|Another One Bites the Dust
1980|Blondie|Call Me
1980|ABBA|The Winner Takes It All
1980|Lipps Inc.|Funkytown
1980|Motörhead|Ace of Spades
1981|Journey|Don't Stop Believin'
1981|Soft Cell|Tainted Love
1981|Phil Collins|In the Air Tonight
1981|Depeche Mode|Just Can't Get Enough
1981|The Rolling Stones|Start Me Up
1981|Kim Wilde|Kids in America
1981|Men at Work|Down Under
1982|Michael Jackson|Billie Jean
1982|Toto|Africa
1982|Survivor|Eye of the Tiger
1982|Culture Club|Do You Really Want to Hurt Me
1982|Marvin Gaye|Sexual Healing
1982|The Weather Girls|It's Raining Men
1983|Eurythmics|Sweet Dreams
1983|Cyndi Lauper|Girls Just Want to Have Fun
1983|The Police|Every Breath You Take
1983|Bonnie Tyler|Total Eclipse of the Heart
1983|David Bowie|Let's Dance
1983|Irene Cara|Flashdance... What a Feeling
1983|Billy Idol|Rebel Yell
1984|Wham!|Wake Me Up Before You Go-Go
1984|Wham!|Last Christmas
1984|Alphaville|Forever Young
1984|Alphaville|Big in Japan
1984|Bruce Springsteen|Born in the U.S.A.
1984|Bryan Adams|Summer of '69
1984|Prince|Purple Rain
1984|Ray Parker Jr.|Ghostbusters
1984|Queen|I Want to Break Free
1984|Modern Talking|You're My Heart, You're My Soul
1984|Tina Turner|What's Love Got to Do with It
1984|Laura Branigan|Self Control
1984|Madonna|Like a Virgin
1984|Tears for Fears|Shout
1985|a-ha|Take On Me
1985|Simple Minds|Don't You (Forget About Me)
1985|Modern Talking|Cheri, Cheri Lady
1985|Dire Straits|Money for Nothing
1985|Kate Bush|Running Up That Hill
1985|Huey Lewis & The News|The Power of Love
1986|Europe|The Final Countdown
1986|Bon Jovi|Livin' on a Prayer
1986|The Bangles|Walk Like an Egyptian
1986|Berlin|Take My Breath Away
1986|Kenny Loggins|Danger Zone
1986|Madonna|La Isla Bonita
1987|Rick Astley|Never Gonna Give You Up
1987|Guns N' Roses|Sweet Child O' Mine
1987|U2|With or Without You
1987|Whitney Houston|I Wanna Dance with Somebody
1987|George Michael|Faith
1987|Michael Jackson|Smooth Criminal
1987|Bill Medley|(I've Had) The Time of My Life
1987|Belinda Carlisle|Heaven Is a Place on Earth
1987|Pet Shop Boys|It's a Sin
1988|Bobby McFerrin|Don't Worry Be Happy
1988|Tracy Chapman|Fast Car
1988|The Proclaimers|I'm Gonna Be (500 Miles)
1988|The Beach Boys|Kokomo
1989|Madonna|Like a Prayer
1989|Technotronic|Pump Up the Jam
1989|Black Box|Ride on Time
1989|Kaoma|Lambada
1989|Alannah Myles|Black Velvet
1989|Tina Turner|The Best
1989|Billy Joel|We Didn't Start the Fire
1990|Depeche Mode|Enjoy the Silence
1990|Sinéad O'Connor|Nothing Compares 2 U
1990|MC Hammer|U Can't Touch This
1990|Vanilla Ice|Ice Ice Baby
1990|SNAP!|The Power
1990|Scorpions|Wind of Change
1990|AC/DC|Thunderstruck
1991|Nirvana|Smells Like Teen Spirit
1991|R.E.M.|Losing My Religion
1991|Metallica|Enter Sandman
1991|Metallica|Nothing Else Matters
1991|Right Said Fred|I'm Too Sexy
1991|Red Hot Chili Peppers|Under the Bridge
1991|Roxette|Joyride
1991|Michael Jackson|Black or White
1992|SNAP!|Rhythm Is a Dancer
1992|Whitney Houston|I Will Always Love You
1992|Dr. Alban|It's My Life
1992|Ace of Base|All That She Wants
1992|Rage Against the Machine|Killing in the Name
1992|House of Pain|Jump Around
1992|Radiohead|Creep
1992|4 Non Blondes|What's Up?
1993|Haddaway|What Is Love
1993|Culture Beat|Mr. Vain
1993|2 Unlimited|No Limit
1993|Meat Loaf|I'd Do Anything for Love
1993|Corona|The Rhythm of the Night
1994|The Cranberries|Zombie
1994|Mariah Carey|All I Want for Christmas Is You
1994|Rednex|Cotton Eye Joe
1994|Bon Jovi|Always
1994|Green Day|Basket Case
1995|Coolio|Gangsta's Paradise
1995|Oasis|Wonderwall
1995|Alanis Morissette|Ironic
1995|No Doubt|Don't Speak
1995|Shaggy|Boombastic
1995|Robert Miles|Children
1995|Faithless|Insomnia
1996|Spice Girls|Wannabe
1996|Fugees|Killing Me Softly With His Song
1996|Toni Braxton|Un-Break My Heart
1996|Mark Morrison|Return of the Mack
1996|The Prodigy|Firestarter
1996|Backstreet Boys|Quit Playing Games
1997|Aqua|Barbie Girl
1997|Chumbawamba|Tubthumping
1997|The Verve|Bitter Sweet Symphony
1997|Hanson|MMMBop
1997|Natalie Imbruglia|Torn
1997|Daft Punk|Around the World
1997|Robbie Williams|Angels
1997|Céline Dion|My Heart Will Go On
1997|Backstreet Boys|Everybody
1998|Cher|Believe
1998|Britney Spears|...Baby One More Time
1998|Goo Goo Dolls|Iris
1998|The Offspring|Pretty Fly
1998|Stardust|Music Sounds Better With You
1998|Vengaboys|We Like to Party
1998|Aerosmith|I Don't Want to Miss a Thing
1999|TLC|No Scrubs
1999|Lou Bega|Mambo No. 5
1999|Backstreet Boys|I Want It That Way
1999|Red Hot Chili Peppers|Californication
1999|blink-182|All the Small Things
1999|Ricky Martin|Livin' la Vida Loca
1999|Santana|Smooth
1999|Bloodhound Gang|The Bad Touch
1999|Dr. Dre|Still D.R.E.
1999|Darude|Sandstorm
2000|Linkin Park|In the End
2000|Eminem|The Real Slim Shady
2000|Bon Jovi|It's My Life
2000|Britney Spears|Oops!... I Did It Again
2000|*NSYNC|Bye Bye Bye
2000|Daft Punk|One More Time
2000|Coldplay|Yellow
2000|Wheatus|Teenage Dirtbag
2000|Baha Men|Who Let the Dogs Out
2000|Modjo|Lady (Hear Me Tonight)
2001|Kylie Minogue|Can't Get You Out of My Head
2001|Shakira|Whenever, Wherever
2001|Gorillaz|Clint Eastwood
2001|P!nk|Get the Party Started
2001|Nickelback|How You Remind Me
2001|System of a Down|Chop Suey!
2001|Sophie Ellis-Bextor|Murder on the Dancefloor
2001|Destiny's Child|Survivor
2002|Las Ketchup|Aserejé
2002|Avril Lavigne|Complicated
2002|Eminem|Lose Yourself
2002|Nelly|Hot in Herre
2002|t.A.T.u.|All the Things She Said
2002|Coldplay|The Scientist
2003|The White Stripes|Seven Nation Army
2003|OutKast|Hey Ya!
2003|Beyoncé|Crazy in Love
2003|50 Cent|In da Club
2003|Evanescence|Bring Me to Life
2003|Black Eyed Peas|Where Is the Love?
2003|Linkin Park|Numb
2003|Britney Spears|Toxic
2003|O-Zone|Dragostea Din Tei
2003|The Killers|Mr. Brightside
2004|USHER|Yeah!
2004|Green Day|Boulevard of Broken Dreams
2004|Eric Prydz|Call on Me
2004|Franz Ferdinand|Take Me Out
2004|Juanes|La camisa negra
2004|Kelly Clarkson|Since U Been Gone
2004|Daddy Yankee|Gasolina
2005|James Blunt|You're Beautiful
2005|Gorillaz|Feel Good Inc.
2005|The Pussycat Dolls|Don't Cha
2005|Kanye West|Gold Digger
2005|Madonna|Hung Up
2005|Coldplay|Fix You
2005|Bob Sinclar|Love Generation
2006|Shakira|Hips Don't Lie
2006|Gnarls Barkley|Crazy
2006|Amy Winehouse|Rehab
2006|Justin Timberlake|SexyBack
2006|Nelly Furtado|Maneater
2006|Snow Patrol|Chasing Cars
2007|Rihanna|Umbrella
2007|Timbaland|Apologize
2007|MIKA|Grace Kelly
2007|Avril Lavigne|Girlfriend
2007|Kanye West|Stronger
2007|Rihanna|Don't Stop the Music
2008|Lady Gaga|Poker Face
2008|Coldplay|Viva la Vida
2008|Katy Perry|I Kissed a Girl
2008|Kings of Leon|Sex on Fire
2008|Beyoncé|Single Ladies
2008|Jason Mraz|I'm Yours
2008|Taylor Swift|Love Story
2008|P!nk|So What
2009|Black Eyed Peas|I Gotta Feeling
2009|Lady Gaga|Bad Romance
2009|JAY-Z|Empire State of Mind
2009|Kesha|TiK ToK
2009|Owl City|Fireflies
2009|David Guetta|Sexy Bitch
2009|Miley Cyrus|Party in the U.S.A.
2009|Stromae|Alors on danse
2010|Adele|Rolling in the Deep
2010|Katy Perry|Firework
2010|Shakira|Waka Waka
2010|Bruno Mars|Just the Way You Are
2010|Eminem|Love the Way You Lie
2010|Yolanda Be Cool|We No Speak Americano
2010|Duck Sauce|Barbra Streisand
2010|Taio Cruz|Dynamite
2011|LMFAO|Party Rock Anthem
2011|Gotye|Somebody That I Used to Know
2011|Maroon 5|Moves Like Jagger
2011|Avicii|Levels
2011|Carly Rae Jepsen|Call Me Maybe
2011|Rihanna|We Found Love
2011|Lana Del Rey|Video Games
2011|Pitbull|Give Me Everything
2012|PSY|Gangnam Style
2012|Macklemore & Ryan Lewis|Thrift Shop
2012|Rihanna|Diamonds
2012|Swedish House Mafia|Don't You Worry Child
2012|Imagine Dragons|Radioactive
2012|The Lumineers|Ho Hey
2012|Loreen|Euphoria
2012|Icona Pop|I Love It
2012|Passenger|Let Her Go
2013|Miley Cyrus|Wrecking Ball
2013|Avicii|Wake Me Up
2013|Daft Punk|Get Lucky
2013|Pharrell Williams|Happy
2013|OneRepublic|Counting Stars
2013|Arctic Monkeys|Do I Wanna Know?
2013|Lorde|Royals
2013|Milky Chance|Stolen Dance
2013|Ylvis|The Fox
2014|Mark Ronson|Uptown Funk
2014|Taylor Swift|Shake It Off
2014|Sia|Chandelier
2014|Ed Sheeran|Thinking Out Loud
2014|Meghan Trainor|All About That Bass
2014|Clean Bandit|Rather Be
2014|Enrique Iglesias|Bailando
2015|Major Lazer|Lean On
2015|Adele|Hello
2015|Justin Bieber|Sorry
2015|Drake|Hotline Bling
2015|The Weeknd|Can't Feel My Face
2015|Twenty One Pilots|Stressed Out
2015|Alan Walker|Faded
2016|Justin Timberlake|CAN'T STOP THE FEELING!
2016|The Chainsmokers|Closer
2016|Drake|One Dance
2016|Rag'n'Bone Man|Human
2016|Bruno Mars|24K Magic
2016|The Weeknd|Starboy
2017|Ed Sheeran|Shape of You
2017|Luis Fonsi|Despacito
2017|Portugal. The Man|Feel It Still
2017|Imagine Dragons|Believer
2017|Dua Lipa|New Rules
2017|Camila Cabello|Havana
2017|Kendrick Lamar|HUMBLE.
2018|Ariana Grande|thank u, next
2018|Lady Gaga|Shallow
2018|Drake|God's Plan
2018|Childish Gambino|This Is America
2018|Calvin Harris|One Kiss
2018|Panic! At the Disco|High Hopes
2019|Billie Eilish|bad guy
2019|Tones And I|Dance Monkey
2019|The Weeknd|Blinding Lights
2019|Dua Lipa|Don't Start Now
2019|Harry Styles|Watermelon Sugar
2019|Shawn Mendes|Señorita
2020|Dua Lipa|Levitating
2020|Miley Cyrus|Midnight Sky
2020|Cardi B|WAP
2020|BTS|Dynamite
2020|Glass Animals|Heat Waves
2020|24kGoldn|Mood
2021|Måneskin|I WANNA BE YOUR SLAVE
2021|Olivia Rodrigo|good 4 u
2021|Lil Nas X|INDUSTRY BABY
2021|Ed Sheeran|Bad Habits
2021|Adele|Easy On Me
2021|The Kid LAROI|STAY
2022|Harry Styles|As It Was
2022|Taylor Swift|Anti-Hero
2022|Sam Smith|Unholy
2022|David Guetta|I'm Good (Blue)
2022|Lizzo|About Damn Time
2022|Rema|Calm Down
2023|Miley Cyrus|Flowers
2023|Dua Lipa|Dance the Night
2023|Doja Cat|Paint the Town Red
2023|Tate McRae|greedy
2023|Olivia Rodrigo|vampire
2023|Loreen|Tattoo
2024|Sabrina Carpenter|Espresso
2024|Billie Eilish|BIRDS OF A FEATHER
2024|Benson Boone|Beautiful Things
2024|Shaboozey|A Bar Song (Tipsy)
2024|Chappell Roan|Good Luck, Babe!
2024|ROSÉ|APT.
2025|Lady Gaga|Abracadabra
2025|Alex Warren|Ordinary
2025|HUNTR/X|Golden
2025|Sabrina Carpenter|Manchild
2025|Taylor Swift|The Fate of Ophelia`,

  de: `
1958|Peter Kraus|Sugar Baby
1959|Freddy Quinn|Die Gitarre und das Meer
1960|Trude Herr|Ich will keine Schokolade
1962|Conny Froboess|Zwei kleine Italiener
1962|Freddy Quinn|Junge, komm bald wieder
1963|Manuela|Schuld war nur der Bossa Nova
1964|Siw Malmkvist|Liebeskummer lohnt sich nicht
1965|Drafi Deutscher|Marmor, Stein und Eisen bricht
1965|Udo Jürgens|Siebzehn Jahr, blondes Haar
1966|Udo Jürgens|Merci, Chérie
1969|Michael Holm|Mendocino
1972|Jürgen Marcus|Eine neue Liebe ist wie ein neues Leben
1972|Rex Gildo|Fiesta Mexicana
1974|Udo Jürgens|Griechischer Wein
1974|Reinhard Mey|Über den Wolken
1974|Vicky Leandros|Theo, wir fahr'n nach Lodz
1975|Marianne Rosenberg|Er gehört zu mir
1976|Udo Jürgens|Aber bitte mit Sahne
1976|Jürgen Drews|Ein Bett im Kornfeld
1976|Costa Cordalis|Anita
1977|Howard Carpendale|Ti amo
1978|Karat|Über sieben Brücken mußt du gehn
1978|Westernhagen|Mit Pfefferminz bin ich dein Prinz
1979|Dschinghis Khan|Dschinghis Khan
1980|Roland Kaiser|Santa Maria
1980|Ideal|Blaue Augen
1981|Falco|Der Kommissar
1981|Spider Murphy Gang|Skandal im Sperrbezirk
1981|Gottlieb Wendehals|Polonäse Blankenese
1982|Udo Jürgens|Ich war noch niemals in New York
1982|Nena|Nur geträumt
1982|Trio|Da Da Da
1982|Peter Schilling|Major Tom
1982|Hubert Kah|Sternenhimmel
1982|Markus|Ich will Spaß
1982|Nicole|Ein bißchen Frieden
1983|Nena|99 Luftballons
1983|Udo Lindenberg|Sonderzug nach Pankow
1983|Wolfgang Petry|Wahnsinn
1984|Nena|Irgendwie, irgendwo, irgendwann
1984|Herbert Grönemeyer|Männer
1984|Klaus Lage|1000 und 1 Nacht
1985|Falco|Rock Me Amadeus
1985|Münchener Freiheit|Ohne dich
1985|Erste Allgemeine Verunsicherung|Ba-Ba-Banküberfall
1986|Rio Reiser|König von Deutschland
1988|Die Ärzte|Westerland
1988|Die Toten Hosen|Hier kommt Alex
1989|Westernhagen|Sexy
1990|Matthias Reim|Verdammt, ich lieb' dich
1991|Die Prinzen|Millionär
1992|Die Fantastischen Vier|Die da!?
1993|Die Ärzte|Schrei nach Liebe
1993|Die Prinzen|Alles nur geklaut
1993|Die Toten Hosen|Alles aus Liebe
1994|Lucilectric|Mädchen
1995|Pur|Abenteuerland
1995|Blümchen|Herz an Herz
1996|Fettes Brot|Jein
1996|Tic Tac Toe|Verpiss dich
1996|Die Toten Hosen|Zehn kleine Jägermeister
1997|Rammstein|Engel
1997|Rammstein|Du hast
1997|Tic Tac Toe|Warum?
1998|Die Ärzte|Männer sind Schweine
1998|Falco|Out of the Dark
1998|Oli.P|Flugzeuge im Bauch
1999|Echt|Du trägst keine Liebe in dir
1999|Stefan Raab|Maschen-Draht-Zaun
2000|DJ Ötzi|Anton aus Tirol
2001|Rammstein|Sonne
2001|Seeed|Dickes B
2001|Andrea Berg|Du hast mich tausendmal belogen
2001|Fettes Brot|Schwule Mädchen
2002|Herbert Grönemeyer|Mensch
2002|Sportfreunde Stiller|Ein Kompliment
2002|Wir sind Helden|Guten Tag
2003|Höhner|Viva Colonia
2003|Buddy|Ab in den Süden
2004|Juli|Perfekte Welle
2004|Silbermond|Symphonie
2004|Sido|Mein Block
2005|Tokio Hotel|Durch den Monsun
2005|Fettes Brot|Emanuela
2005|Seeed|Ding
2005|Wir sind Helden|Nur ein Wort
2006|Deichkind|Remmidemmi (Yippie Yippie Yeah)
2006|Silbermond|Das Beste
2006|Sportfreunde Stiller|'54, '74, '90, 2006
2006|MIA.|Tanz der Moleküle
2007|DJ Ötzi|Ein Stern
2007|Culcha Candela|Hamma!
2007|Ich + Ich|Vom selben Stern
2008|Peter Fox|Haus am See
2008|Peter Fox|Alles neu
2009|Silbermond|Irgendwas bleibt
2010|Unheilig|Geboren um zu leben
2010|Lena|Satellite
2011|Tim Bendzko|Nur noch kurz die Welt retten
2012|Die Toten Hosen|Tage wie diese
2012|Deichkind|Leider geil
2012|Sido|Bilder im Kopf
2012|Marteria|Lila Wolken
2013|Helene Fischer|Atemlos durch die Nacht
2013|Alligatoah|Willst du
2013|Adel Tawil|Lieder
2014|Andreas Bourani|Auf uns
2014|Mark Forster|Au revoir
2014|Cro|Traum
2014|Wanda|Bologna
2015|Namika|Lieblingsmensch
2015|Sarah Connor|Wie schön du bist
2015|K.I.Z|Hurra die Welt geht unter
2016|Max Giesinger|80 Millionen
2016|Mark Forster|Chöre
2016|AnnenMayKantereit|Pocahontas
2017|Bausa|Was du Liebe nennst
2017|Helene Fischer|Achterbahn
2019|Apache 207|Roller
2019|Capital Bra|Cherry Lady
2019|Juju|Vermissen
2022|Nina Chuba|Wildberry Lillet
2022|DJ Robin|Layla
2022|Domiziana|Ohne Benzin
2023|Udo Lindenberg|Komet
2023|Ski Aggu|Friesenjung`,
};

const SONGS = Object.entries(SONG_LISTS).flatMap(([list, text]) =>
  text.trim().split('\n').map((line) => {
    const [year, artist, title] = line.split('|');
    return { id: `${artist}|${title}`, year: Number(year), artist, title, list };
  }));
