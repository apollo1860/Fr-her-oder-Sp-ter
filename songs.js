// Songliste: Jahr|Interpret|Titel – eine Zeile pro Lied.
// Es zählt das Jahr, in dem diese Aufnahme zum ersten Mal erschienen ist
// (Single oder Album, je nachdem, was früher war).
const SONG_LISTS = {
  int: `
1954|Bill Haley & His Comets|Rock Around the Clock
1954|The Chordettes|Mr. Sandman
1955|Little Richard|Tutti Frutti
1955|Chuck Berry|Maybellene
1955|The Platters|The Great Pretender
1956|Elvis Presley|Hound Dog
1956|Johnny Cash|I Walk the Line
1956|Elvis Presley|Heartbreak Hotel
1956|Elvis Presley|Love Me Tender
1956|Elvis Presley|Blue Suede Shoes
1956|Little Richard|Long Tall Sally
1956|Gene Vincent|Be-Bop-A-Lula
1956|Fats Domino|Blueberry Hill
1956|Harry Belafonte|Day-O (The Banana Boat Song)
1957|Elvis Presley|Jailhouse Rock
1957|Jerry Lee Lewis|Great Balls of Fire
1957|Buddy Holly|Peggy Sue
1957|Paul Anka|Diana
1957|The Everly Brothers|Wake Up Little Susie
1958|Chuck Berry|Johnny B. Goode
1958|Ritchie Valens|La Bamba
1958|Domenico Modugno|Nel blu dipinto di blu
1958|The Everly Brothers|All I Have to Do Is Dream
1958|Peggy Lee|Fever
1958|The Champs|Tequila
1958|Eddie Cochran|Summertime Blues
1958|Connie Francis|Stupid Cupid
1959|Ray Charles|What'd I Say
1959|Bobby Darin|Dream Lover
1959|Bobby Darin|Mack the Knife
1959|Rocco Granata|Marina
1960|Chubby Checker|The Twist
1960|Elvis Presley|It's Now or Never
1960|Roy Orbison|Only the Lonely
1960|The Drifters|Save the Last Dance for Me
1960|The Shadows|Apache
1960|Etta James|At Last
1961|Ben E. King|Stand by Me
1961|Elvis Presley|Can't Help Falling in Love
1961|Ray Charles|Hit the Road Jack
1961|The Marvelettes|Please Mr. Postman
1961|The Tokens|The Lion Sleeps Tonight
1961|Del Shannon|Runaway
1961|Dion|Runaround Sue
1962|The Beatles|Love Me Do
1962|Booker T. & the M.G.'s|Green Onions
1962|Little Eva|The Locomotion
1962|Chris Montez|Let's Dance
1962|The Contours|Do You Love Me
1963|Johnny Cash|Ring of Fire
1963|The Beatles|She Loves You
1963|The Beatles|I Want to Hold Your Hand
1963|The Kingsmen|Louie Louie
1963|The Ronettes|Be My Baby
1963|The Beach Boys|Surfin' U.S.A.
1963|The Beatles|Twist and Shout
1964|The Beatles|A Hard Day's Night
1964|The Animals|The House of the Rising Sun
1964|Roy Orbison|Oh, Pretty Woman
1964|The Kinks|You Really Got Me
1964|The Supremes|Baby Love
1964|The Beatles|Can't Buy Me Love
1964|Martha Reeves & The Vandellas|Dancing in the Street
1964|The Drifters|Under the Boardwalk
1964|Manfred Mann|Do Wah Diddy Diddy
1964|The Temptations|My Girl
1964|Stan Getz|The Girl from Ipanema
1965|The Rolling Stones|(I Can't Get No) Satisfaction
1965|The Beatles|Yesterday
1965|The Beatles|Help!
1965|The Who|My Generation
1965|Bob Dylan|Like a Rolling Stone
1965|The Byrds|Mr. Tambourine Man
1965|Sonny & Cher|I Got You Babe
1965|The Righteous Brothers|Unchained Melody
1965|Nina Simone|Feeling Good
1965|James Brown|I Got You (I Feel Good)
1965|Wilson Pickett|In the Midnight Hour
1965|Tom Jones|It's Not Unusual
1965|The Beatles|Ticket to Ride
1965|The Mamas & The Papas|California Dreamin'
1966|The Beach Boys|Good Vibrations
1966|The Rolling Stones|Paint It, Black
1966|The Beatles|Yellow Submarine
1966|The Beatles|Eleanor Rigby
1966|Percy Sledge|When a Man Loves a Woman
1966|The Troggs|Wild Thing
1966|The Monkees|I'm a Believer
1966|The Kinks|Sunny Afternoon
1966|Frank Sinatra|Strangers in the Night
1966|Four Tops|Reach Out I'll Be There
1966|The Supremes|You Can't Hurry Love
1966|Bobby Hebb|Sunny
1966|Jimi Hendrix|Hey Joe
1966|The Spencer Davis Group|Gimme Some Lovin'
1967|Aretha Franklin|Respect
1967|The Doors|Light My Fire
1967|Van Morrison|Brown Eyed Girl
1967|Procol Harum|A Whiter Shade of Pale
1967|Frankie Valli|Can't Take My Eyes Off You
1967|Louis Armstrong|What a Wonderful World
1967|Jimi Hendrix|Purple Haze
1967|The Beatles|All You Need Is Love
1967|The Beatles|Penny Lane
1967|The Turtles|Happy Together
1967|The Monkees|Daydream Believer
1967|Scott McKenzie|San Francisco
1967|Bee Gees|Massachusetts
1967|The Rolling Stones|Ruby Tuesday
1967|Frank Sinatra|Somethin' Stupid
1967|Sam & Dave|Soul Man
1967|Marvin Gaye|Ain't No Mountain High Enough
1967|The Moody Blues|Nights in White Satin
1968|The Beatles|Hey Jude
1968|Steppenwolf|Born to Be Wild
1968|The Rolling Stones|Jumpin' Jack Flash
1968|The Rolling Stones|Sympathy for the Devil
1968|Marvin Gaye|I Heard It Through the Grapevine
1968|Otis Redding|(Sittin' On) The Dock of the Bay
1968|Simon & Garfunkel|Mrs. Robinson
1968|Mary Hopkin|Those Were the Days
1968|Jimi Hendrix|All Along the Watchtower
1968|The Beatles|Ob-La-Di, Ob-La-Da
1968|Canned Heat|On the Road Again
1968|The Foundations|Build Me Up Buttercup
1968|Tom Jones|Delilah
1969|Neil Diamond|Sweet Caroline
1969|Creedence Clearwater Revival|Bad Moon Rising
1969|Creedence Clearwater Revival|Fortunate Son
1969|Elvis Presley|Suspicious Minds
1969|The Beatles|Here Comes the Sun
1969|David Bowie|Space Oddity
1969|Led Zeppelin|Whole Lotta Love
1969|Creedence Clearwater Revival|Proud Mary
1969|The Beatles|Come Together
1969|The Archies|Sugar, Sugar
1969|Frank Sinatra|My Way
1969|The Rolling Stones|Honky Tonk Women
1969|The Who|Pinball Wizard
1969|Simon & Garfunkel|The Boxer
1969|The Jackson 5|I Want You Back
1969|Shocking Blue|Venus
1969|George Baker Selection|Little Green Bag
1969|Norman Greenbaum|Spirit in the Sky
1970|The Beatles|Let It Be
1970|Black Sabbath|Paranoid
1970|The Jackson 5|ABC
1970|Simon & Garfunkel|Cecilia
1970|Mungo Jerry|In the Summertime
1970|Simon & Garfunkel|Bridge Over Troubled Water
1970|Elton John|Your Song
1970|Free|All Right Now
1970|Creedence Clearwater Revival|Lookin' Out My Back Door
1970|Creedence Clearwater Revival|Have You Ever Seen the Rain
1970|Led Zeppelin|Immigrant Song
1970|Santana|Black Magic Woman
1970|Santana|Oye Como Va
1970|Deep Purple|Child in Time
1970|Cat Stevens|Father and Son
1970|Cat Stevens|Wild World
1970|The Kinks|Lola
1970|Black Sabbath|Iron Man
1970|Derek & The Dominos|Layla
1970|Carpenters|(They Long to Be) Close to You
1971|John Lennon|Imagine
1971|Led Zeppelin|Stairway to Heaven
1971|John Denver|Take Me Home, Country Roads
1971|Bill Withers|Ain't No Sunshine
1971|T. Rex|Get It On
1971|Rod Stewart|Maggie May
1971|The Doors|Riders on the Storm
1971|The Rolling Stones|Brown Sugar
1971|Janis Joplin|Me and Bobby McGee
1971|Janis Joplin|Mercedes Benz
1971|Marvin Gaye|What's Going On
1971|The Who|Baba O'Riley
1971|Don McLean|American Pie
1971|Al Green|Let's Stay Together
1971|Elton John|Tiny Dancer
1971|David Bowie|Life on Mars?
1972|Elton John|Rocket Man
1972|Deep Purple|Smoke on the Water
1972|Stevie Wonder|Superstition
1972|Daniel Boone|Beautiful Sunday
1972|Neil Young|Heart of Gold
1972|Bill Withers|Lean on Me
1972|David Bowie|Starman
1972|Alice Cooper|School's Out
1972|Elton John|Crocodile Rock
1972|Johnny Nash|I Can See Clearly Now
1972|Albert Hammond|It Never Rains in Southern California
1972|The Temptations|Papa Was a Rollin' Stone
1972|Carly Simon|You're So Vain
1972|Lou Reed|Walk on the Wild Side
1973|Dolly Parton|Jolene
1973|Bob Dylan|Knockin' on Heaven's Door
1973|Pink Floyd|Money
1973|Elton John|Goodbye Yellow Brick Road
1973|The Rolling Stones|Angie
1973|Sweet|Ballroom Blitz
1973|Suzi Quatro|Can the Can
1973|Slade|Cum On Feel the Noize
1973|Aerosmith|Dream On
1973|ZZ Top|La Grange
1973|Roberta Flack|Killing Me Softly With His Song
1973|Lynyrd Skynyrd|Free Bird
1973|Golden Earring|Radar Love
1973|Kool & The Gang|Jungle Boogie
1974|ABBA|Waterloo
1974|Lynyrd Skynyrd|Sweet Home Alabama
1974|Carl Douglas|Kung Fu Fighting
1974|The Rubettes|Sugar Baby Love
1974|Bachman-Turner Overdrive|You Ain't Seen Nothing Yet
1974|Eric Clapton|I Shot the Sheriff
1974|George McCrae|Rock Your Baby
1974|Queen|Killer Queen
1974|ABBA|Honey, Honey
1974|Gloria Gaynor|Never Can Say Goodbye
1974|Barry White|You're the First, the Last, My Everything
1974|Terry Jacks|Seasons in the Sun
1975|Queen|Bohemian Rhapsody
1975|ABBA|Mamma Mia
1975|Aerosmith|Walk This Way
1975|ABBA|SOS
1975|Hot Chocolate|You Sexy Thing
1975|KC & The Sunshine Band|That's the Way (I Like It)
1975|Bruce Springsteen|Born to Run
1975|Pink Floyd|Wish You Were Here
1975|Rod Stewart|Sailing
1975|Led Zeppelin|Kashmir
1975|Donna Summer|Love to Love You Baby
1975|KISS|Rock and Roll All Nite
1975|10cc|I'm Not in Love
1975|Electric Light Orchestra|Evil Woman
1975|AC/DC|T.N.T.
1976|ABBA|Dancing Queen
1976|Boney M.|Daddy Cool
1976|Eagles|Hotel California
1976|ABBA|Money, Money, Money
1976|ABBA|Fernando
1976|ABBA|Knowing Me, Knowing You
1976|Queen|Somebody to Love
1976|Smokie|Living Next Door to Alice
1976|Boston|More Than a Feeling
1976|Blue Öyster Cult|(Don't Fear) The Reaper
1976|Wild Cherry|Play That Funky Music
1976|Stevie Wonder|Isn't She Lovely
1976|Stevie Wonder|Sir Duke
1976|Chicago|If You Leave Me Now
1976|Thin Lizzy|The Boys Are Back in Town
1976|Ramones|Blitzkrieg Bop
1976|Boney M.|Sunny
1976|Kansas|Carry On Wayward Son
1977|Bee Gees|Stayin' Alive
1977|Queen|We Will Rock You
1977|Fleetwood Mac|Dreams
1977|David Bowie|Heroes
1977|Baccara|Yes Sir, I Can Boogie
1977|Ram Jam|Black Betty
1977|Queen|We Are the Champions
1977|Fleetwood Mac|The Chain
1977|Donna Summer|I Feel Love
1977|Bee Gees|How Deep Is Your Love
1977|Bee Gees|Night Fever
1977|Boney M.|Ma Baker
1977|Eric Clapton|Cocaine
1977|Eric Clapton|Wonderful Tonight
1977|Meat Loaf|Paradise by the Dashboard Light
1977|Billy Joel|Just the Way You Are
1977|Sex Pistols|God Save the Queen
1977|Iggy Pop|The Passenger
1977|Smokie|Lay Back in the Arms of Someone
1977|ABBA|Take a Chance on Me
1977|Bob Marley & The Wailers|Jamming
1977|Bob Marley & The Wailers|Three Little Birds
1977|Status Quo|Rockin' All Over the World
1977|Talking Heads|Psycho Killer
1977|Santa Esmeralda|Don't Let Me Be Misunderstood
1977|Electric Light Orchestra|Mr. Blue Sky
1977|Kansas|Dust in the Wind
1977|Bonnie Tyler|It's a Heartache
1977|Umberto Tozzi|Ti amo
1978|Boney M.|Rasputin
1978|Village People|Y.M.C.A.
1978|Gloria Gaynor|I Will Survive
1978|Toto|Hold the Line
1978|Earth, Wind & Fire|September
1978|Boney M.|Rivers of Babylon
1978|The Police|Roxanne
1978|Dire Straits|Sultans of Swing
1978|Blondie|Heart of Glass
1978|Blondie|One Way or Another
1978|Chic|Le Freak
1978|Queen|Don't Stop Me Now
1978|Queen|Bicycle Race
1978|John Travolta|You're the One That I Want
1978|John Travolta|Summer Nights
1978|Rod Stewart|Da Ya Think I'm Sexy?
1978|Gerry Rafferty|Baker Street
1978|The Rolling Stones|Miss You
1978|Kate Bush|Wuthering Heights
1978|Village People|Macho Man
1978|Sylvester|You Make Me Feel (Mighty Real)
1978|Barry Manilow|Copacabana
1979|ABBA|Gimme! Gimme! Gimme!
1979|AC/DC|Highway to Hell
1979|Pink Floyd|Another Brick in the Wall
1979|The Buggles|Video Killed the Radio Star
1979|KISS|I Was Made for Lovin' You
1979|The Police|Message in a Bottle
1979|Michael Jackson|Don't Stop 'Til You Get Enough
1979|Donna Summer|Hot Stuff
1979|Donna Summer|Bad Girls
1979|Sister Sledge|We Are Family
1979|Supertramp|The Logical Song
1979|Supertramp|Breakfast in America
1979|The Knack|My Sharona
1979|The Clash|London Calling
1979|Queen|Crazy Little Thing Called Love
1979|ABBA|Chiquitita
1979|ABBA|Voulez-Vous
1979|ABBA|I Have a Dream
1979|The Police|Walking on the Moon
1979|Village People|In the Navy
1979|Cliff Richard|We Don't Talk Anymore
1979|Anita Ward|Ring My Bell
1979|Gary Numan|Cars
1979|Michael Jackson|Rock with You
1979|Pink Floyd|Comfortably Numb
1979|Chic|Good Times
1979|Earth, Wind & Fire|Boogie Wonderland
1979|The Cure|Boys Don't Cry
1979|Bee Gees|Tragedy
1979|Electric Light Orchestra|Don't Bring Me Down
1979|Patrick Hernandez|Born to Be Alive
1979|Ottawan|D.I.S.C.O.
1979|Lipps, Inc.|Funkytown
1979|Umberto Tozzi|Gloria
1980|AC/DC|Back in Black
1980|Queen|Another One Bites the Dust
1980|Blondie|Call Me
1980|ABBA|The Winner Takes It All
1980|Motörhead|Ace of Spades
1980|Joy Division|Love Will Tear Us Apart
1980|Kool & The Gang|Celebration
1980|Diana Ross|Upside Down
1980|ABBA|Super Trouper
1980|ABBA|Lay All Your Love on Me
1980|Visage|Fade to Grey
1980|The Police|Don't Stand So Close to Me
1980|AC/DC|Hells Bells
1980|AC/DC|You Shook Me All Night Long
1980|Ozzy Osbourne|Crazy Train
1980|Dolly Parton|9 to 5
1980|Irene Cara|Fame
1980|Bob Marley & The Wailers|Could You Be Loved
1980|Bob Marley & The Wailers|Redemption Song
1980|Barbra Streisand|Woman in Love
1980|John Lennon|Woman
1980|Judas Priest|Breaking the Law
1980|David Bowie|Ashes to Ashes
1980|Orchestral Manoeuvres in the Dark|Enola Gay
1981|Journey|Don't Stop Believin'
1981|Soft Cell|Tainted Love
1981|Phil Collins|In the Air Tonight
1981|Depeche Mode|Just Can't Get Enough
1981|The Rolling Stones|Start Me Up
1981|Kim Wilde|Kids in America
1981|Men at Work|Down Under
1981|Kim Carnes|Bette Davis Eyes
1981|Queen|Under Pressure
1981|Rick Springfield|Jessie's Girl
1981|Rick James|Super Freak
1981|The Human League|Don't You Want Me
1981|The Police|Every Little Thing She Does Is Magic
1981|Foreigner|Urgent
1981|Joan Jett & The Blackhearts|I Love Rock 'N Roll
1981|Olivia Newton-John|Physical
1981|Daryl Hall & John Oates|I Can't Go for That
1981|Ricchi e Poveri|Sarà perché ti amo
1981|Ottawan|Hands Up
1982|Michael Jackson|Billie Jean
1982|Toto|Africa
1982|Survivor|Eye of the Tiger
1982|Culture Club|Do You Really Want to Hurt Me
1982|Marvin Gaye|Sexual Healing
1982|The Weather Girls|It's Raining Men
1982|Michael Jackson|Beat It
1982|Michael Jackson|Thriller
1982|Dexys Midnight Runners|Come On Eileen
1982|The Clash|Should I Stay or Should I Go
1982|The Clash|Rock the Casbah
1982|Iron Maiden|The Number of the Beast
1982|Iron Maiden|Run to the Hills
1982|Prince|1999
1982|Duran Duran|Hungry Like the Wolf
1982|Madness|Our House
1982|Phil Collins|You Can't Hurry Love
1982|Al Bano & Romina Power|Felicità
1982|F.R. David|Words
1982|Daryl Hall & John Oates|Maneater
1982|Billy Idol|White Wedding
1983|Eurythmics|Sweet Dreams
1983|Cyndi Lauper|Girls Just Want to Have Fun
1983|The Police|Every Breath You Take
1983|Bonnie Tyler|Total Eclipse of the Heart
1983|David Bowie|Let's Dance
1983|Irene Cara|Flashdance... What a Feeling
1983|Billy Idol|Rebel Yell
1983|Michael Sembello|Maniac
1983|Spandau Ballet|True
1983|Spandau Ballet|Gold
1983|New Order|Blue Monday
1983|Cyndi Lauper|Time After Time
1983|Lionel Richie|All Night Long
1983|Gazebo|I Like Chopin
1983|U2|Sunday Bloody Sunday
1983|Elton John|I'm Still Standing
1983|Genesis|Mama
1983|UB40|Red Red Wine
1983|Madonna|Holiday
1983|ZZ Top|Gimme All Your Lovin'
1983|ZZ Top|Sharp Dressed Man
1983|Billy Joel|Uptown Girl
1983|Depeche Mode|Everything Counts
1983|Mike Oldfield|Moonlight Shadow
1983|Kajagoogoo|Too Shy
1983|Yes|Owner of a Lonely Heart
1983|Frankie Goes to Hollywood|Relax
1983|Culture Club|Karma Chameleon
1983|Righeira|Vamos a la playa
1983|Toto Cutugno|L'italiano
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
1984|George Michael|Careless Whisper
1984|Stevie Wonder|I Just Called to Say I Love You
1984|Queen|Radio Ga Ga
1984|Depeche Mode|People Are People
1984|Frankie Goes to Hollywood|The Power of Love
1984|Talk Talk|Such a Shame
1984|Talk Talk|It's My Life
1984|Bronski Beat|Smalltown Boy
1984|Foreigner|I Want to Know What Love Is
1984|Prince|When Doves Cry
1984|Bruce Springsteen|Dancing in the Dark
1984|Bruce Springsteen|I'm on Fire
1984|Madonna|Material Girl
1984|Limahl|Never Ending Story
1984|Murray Head|One Night in Bangkok
1984|U2|Pride (In the Name of Love)
1984|Kenny Loggins|Footloose
1984|Scorpions|Rock You Like a Hurricane
1984|Scorpions|Still Loving You
1984|Sade|Smooth Operator
1984|Band Aid|Do They Know It's Christmas?
1984|Harold Faltermeyer|Axel F
1984|Jennifer Rush|The Power of Love
1985|a-ha|Take On Me
1985|Simple Minds|Don't You (Forget About Me)
1985|Modern Talking|Cheri, Cheri Lady
1985|Dire Straits|Money for Nothing
1985|Kate Bush|Running Up That Hill
1985|Huey Lewis & The News|The Power of Love
1985|Wham!|I'm Your Man
1985|Madonna|Into the Groove
1985|Sandra|(I'll Never Be) Maria Magdalena
1985|Tears for Fears|Everybody Wants to Rule the World
1985|Whitney Houston|How Will I Know
1985|Dire Straits|Walk of Life
1985|Dire Straits|Brothers in Arms
1985|Baltimora|Tarzan Boy
1985|Eurythmics|There Must Be an Angel
1985|Talking Heads|Road to Nowhere
1985|The Cure|Close to Me
1985|Survivor|Burning Heart
1985|Starship|We Built This City
1985|Elton John|Nikita
1985|U.S.A. for Africa|We Are the World
1985|Modern Talking|You Can Win If You Want
1985|Duran Duran|A View to a Kill
1985|Robert Palmer|Addicted to Love
1986|Europe|The Final Countdown
1986|Bon Jovi|Livin' on a Prayer
1986|The Bangles|Walk Like an Egyptian
1986|Berlin|Take My Breath Away
1986|Kenny Loggins|Danger Zone
1986|Madonna|La Isla Bonita
1986|Madonna|Papa Don't Preach
1986|Bon Jovi|You Give Love a Bad Name
1986|Peter Gabriel|Sledgehammer
1986|Modern Talking|Brother Louie
1986|The Smiths|There Is a Light That Never Goes Out
1986|Queen|Who Wants to Live Forever
1986|Queen|A Kind of Magic
1986|Genesis|Invisible Touch
1986|Genesis|Land of Confusion
1986|Chris de Burgh|The Lady in Red
1986|Samantha Fox|Touch Me
1986|Paul Simon|You Can Call Me Al
1986|Bananarama|Venus
1986|Desireless|Voyage Voyage
1986|Metallica|Master of Puppets
1986|Cyndi Lauper|True Colors
1986|Prince|Kiss
1986|Status Quo|In the Army Now
1986|The Communards|Don't Leave Me This Way
1986|Cutting Crew|(I Just) Died in Your Arms
1986|Crowded House|Don't Dream It's Over
1986|John Farnham|You're the Voice
1987|Rick Astley|Never Gonna Give You Up
1987|Guns N' Roses|Sweet Child O' Mine
1987|U2|With or Without You
1987|Whitney Houston|I Wanna Dance with Somebody
1987|George Michael|Faith
1987|Michael Jackson|Smooth Criminal
1987|Bill Medley|(I've Had) The Time of My Life
1987|Belinda Carlisle|Heaven Is a Place on Earth
1987|Pet Shop Boys|It's a Sin
1987|Michael Jackson|Bad
1987|Michael Jackson|Man in the Mirror
1987|Michael Jackson|Dirty Diana
1987|U2|I Still Haven't Found What I'm Looking For
1987|U2|Where the Streets Have No Name
1987|Guns N' Roses|Welcome to the Jungle
1987|Guns N' Roses|Paradise City
1987|Fleetwood Mac|Everywhere
1987|Fleetwood Mac|Little Lies
1987|Starship|Nothing's Gonna Stop Us Now
1987|Whitesnake|Is This Love
1987|INXS|Need You Tonight
1987|Kylie Minogue|I Should Be So Lucky
1987|Depeche Mode|Never Let Me Down Again
1987|Pet Shop Boys|Always on My Mind
1987|Gipsy Kings|Bamboleo
1987|Los Lobos|La Bamba
1987|Johnny Hates Jazz|Shattered Dreams
1987|Bee Gees|You Win Again
1987|The Pogues|Fairytale of New York
1987|Def Leppard|Pour Some Sugar on Me
1987|Patrick Swayze|She's Like the Wind
1987|T'Pau|China in Your Hand
1987|George Harrison|Got My Mind Set on You
1987|Eric Carmen|Hungry Eyes
1987|Midnight Oil|Beds Are Burning
1987|Heart|Alone
1988|Bobby McFerrin|Don't Worry Be Happy
1988|Tracy Chapman|Fast Car
1988|The Proclaimers|I'm Gonna Be (500 Miles)
1988|The Beach Boys|Kokomo
1988|Womack & Womack|Teardrops
1988|Enya|Orinoco Flow
1988|Robin Beck|First Time
1988|Metallica|One
1988|Bon Jovi|Bad Medicine
1988|Roxette|The Look
1988|Roxette|Listen to Your Heart
1988|Milli Vanilli|Girl You Know It's True
1988|Yazz|The Only Way Is Up
1988|Neneh Cherry|Buffalo Stance
1988|Fairground Attraction|Perfect
1988|The Bangles|Eternal Flame
1988|Pixies|Where Is My Mind?
1989|Madonna|Like a Prayer
1989|Technotronic|Pump Up the Jam
1989|Black Box|Ride on Time
1989|Kaoma|Lambada
1989|Alannah Myles|Black Velvet
1989|Tina Turner|The Best
1989|Billy Joel|We Didn't Start the Fire
1989|Tom Petty|Free Fallin'
1989|Phil Collins|Another Day in Paradise
1989|Lenny Kravitz|Let Love Rule
1989|Depeche Mode|Personal Jesus
1989|The Cure|Lullaby
1989|The Cure|Lovesong
1989|Soul II Soul|Back to Life
1989|Aerosmith|Janie's Got a Gun
1989|Chris Rea|The Road to Hell
1989|Cher|If I Could Turn Back Time
1989|Queen|I Want It All
1989|Alice Cooper|Poison
1989|Chris Isaak|Wicked Game
1990|Depeche Mode|Enjoy the Silence
1990|Sinéad O'Connor|Nothing Compares 2 U
1990|SNAP!|The Power
1990|Scorpions|Wind of Change
1990|AC/DC|Thunderstruck
1990|Madonna|Vogue
1990|George Michael|Freedom! '90
1990|Deee-Lite|Groove Is in the Heart
1990|Mariah Carey|Vision of Love
1990|Jon Bon Jovi|Blaze of Glory
1990|Enigma|Sadeness
1990|Londonbeat|I've Been Thinking About You
1990|Nick Kamen|I Promised Myself
1990|Gary Moore|Still Got the Blues
1990|C+C Music Factory|Gonna Make You Sweat
1990|Cher|The Shoop Shoop Song
1990|Extreme|More Than Words
1991|Nirvana|Smells Like Teen Spirit
1991|R.E.M.|Losing My Religion
1991|Metallica|Enter Sandman
1991|Metallica|Nothing Else Matters
1991|Right Said Fred|I'm Too Sexy
1991|Red Hot Chili Peppers|Under the Bridge
1991|Roxette|Joyride
1991|Michael Jackson|Black or White
1991|Nirvana|Come as You Are
1991|Nirvana|Lithium
1991|Pearl Jam|Alive
1991|Pearl Jam|Even Flow
1991|Bryan Adams|(Everything I Do) I Do It for You
1991|Crystal Waters|Gypsy Woman
1991|Massive Attack|Unfinished Sympathy
1991|Red Hot Chili Peppers|Give It Away
1991|Guns N' Roses|Don't Cry
1991|Guns N' Roses|November Rain
1991|Marc Cohn|Walking in Memphis
1991|Queen|The Show Must Go On
1991|Queen|Innuendo
1991|Genesis|I Can't Dance
1991|U2|One
1991|U2|Mysterious Ways
1991|R.E.M.|Shiny Happy People
1991|Michael Jackson|Heal the World
1991|Lenny Kravitz|It Ain't Over 'Til It's Over
1991|Metallica|The Unforgiven
1991|Simply Red|Stars
1991|Army of Lovers|Crucified
1991|Mr. Big|To Be with You
1992|SNAP!|Rhythm Is a Dancer
1992|Whitney Houston|I Will Always Love You
1992|Dr. Alban|It's My Life
1992|Ace of Base|All That She Wants
1992|Rage Against the Machine|Killing in the Name
1992|Radiohead|Creep
1992|4 Non Blondes|What's Up?
1992|R.E.M.|Everybody Hurts
1992|R.E.M.|Man on the Moon
1992|Boyz II Men|End of the Road
1992|Billy Ray Cyrus|Achy Breaky Heart
1992|Inner Circle|Sweat (A La La La La Long)
1992|Ace of Base|Happy Nation
1992|Bon Jovi|Keep the Faith
1992|Charles & Eddie|Would I Lie to You?
1992|Captain Hollywood Project|More and More
1992|Stereo MC's|Connected
1992|The Cure|Friday I'm in Love
1992|Dr. Alban|Sing Hallelujah
1993|Haddaway|What Is Love
1993|Culture Beat|Mr. Vain
1993|2 Unlimited|No Limit
1993|Meat Loaf|I'd Do Anything for Love
1993|Corona|The Rhythm of the Night
1993|UB40|(I Can't Help) Falling in Love With You
1993|Ace of Base|The Sign
1993|Aerosmith|Cryin'
1993|Aerosmith|Crazy
1993|Mariah Carey|Hero
1993|Bryan Adams|Please Forgive Me
1993|Depeche Mode|I Feel You
1993|Lenny Kravitz|Are You Gonna Go My Way
1993|Nirvana|Heart-Shaped Box
1993|Pet Shop Boys|Go West
1993|Take That|Pray
1993|The Smashing Pumpkins|Today
1993|Urban Cookie Collective|The Key, the Secret
1993|The Cranberries|Linger
1993|Enigma|Return to Innocence
1993|Beck|Loser
1993|Crash Test Dummies|Mmm Mmm Mmm Mmm
1993|Whigfield|Saturday Night
1993|Real McCoy|Another Night
1993|Haddaway|Life
1994|The Cranberries|Zombie
1994|Mariah Carey|All I Want for Christmas Is You
1994|Rednex|Cotton Eye Joe
1994|Bon Jovi|Always
1994|Green Day|Basket Case
1994|Oasis|Live Forever
1994|Blur|Girls & Boys
1994|Blur|Parklife
1994|Soundgarden|Black Hole Sun
1994|Ini Kamoze|Here Comes the Hotstepper
1994|Seal|Kiss from a Rose
1994|Weezer|Buddy Holly
1994|Portishead|Glory Box
1994|The Offspring|Self Esteem
1994|Green Day|When I Come Around
1994|Youssou N'Dour|7 Seconds
1994|Wet Wet Wet|Love Is All Around
1994|TLC|Waterfalls
1994|Nine Inch Nails|Closer
1994|All-4-One|I Swear
1994|The Kelly Family|An Angel
1994|E-Rotic|Max Don't Have Sex With Your Ex
1994|Bruce Springsteen|Streets of Philadelphia
1994|Ice MC|Think About the Way
1994|Ice MC|It's a Rainy Day
1994|DJ BoBo|Everybody
1994|Mo-Do|Eins, zwei, Polizei
1994|Magic Affair|Omen III
1994|Scooter|Hyper Hyper
1994|DJ BoBo|There Is a Party
1995|Oasis|Wonderwall
1995|Alanis Morissette|Ironic
1995|No Doubt|Don't Speak
1995|Shaggy|Boombastic
1995|Robert Miles|Children
1995|Faithless|Insomnia
1995|Take That|Back for Good
1995|Michael Jackson|You Are Not Alone
1995|Michael Jackson|Earth Song
1995|Michael Jackson|They Don't Care About Us
1995|Radiohead|High and Dry
1995|Oasis|Don't Look Back in Anger
1995|Alanis Morissette|You Oughta Know
1995|Alanis Morissette|Hand in My Pocket
1995|Pulp|Common People
1995|The Smashing Pumpkins|1979
1995|The Outhere Brothers|Boom Boom Boom
1995|Scatman John|Scatman's World
1995|Ace of Base|Beautiful Life
1995|Björk|It's Oh So Quiet
1995|Garbage|Stupid Girl
1995|Mariah Carey|Fantasy
1995|La Bouche|Be My Lover
1995|The Rembrandts|I'll Be There for You
1995|Fool's Garden|Lemon Tree
1995|Joan Osborne|One of Us
1996|Spice Girls|Wannabe
1996|Toni Braxton|Un-Break My Heart
1996|Mark Morrison|Return of the Mack
1996|The Prodigy|Firestarter
1996|Backstreet Boys|Quit Playing Games
1996|Blackstreet|No Diggity
1996|The Prodigy|Breathe
1996|Mr. President|Coco Jamboo
1996|The Cardigans|Lovefool
1996|Jamiroquai|Virtual Insanity
1996|Jamiroquai|Cosmic Girl
1996|Spice Girls|Say You'll Be There
1996|George Michael|Fastlove
1996|Rage Against the Machine|Bulls on Parade
1996|Sublime|Santeria
1996|Gala|Freed from Desire
1996|Céline Dion|It's All Coming Back to Me Now
1996|Metallica|Until It Sleeps
1996|Marilyn Manson|The Beautiful People
1996|Skunk Anansie|Hedonism
1996|Savage Garden|I Want You
1997|Aqua|Barbie Girl
1997|Chumbawamba|Tubthumping
1997|The Verve|Bitter Sweet Symphony
1997|Hanson|MMMBop
1997|Natalie Imbruglia|Torn
1997|Daft Punk|Around the World
1997|Robbie Williams|Angels
1997|Céline Dion|My Heart Will Go On
1997|Backstreet Boys|Everybody
1997|Backstreet Boys|As Long As You Love Me
1997|Foo Fighters|Everlong
1997|Radiohead|Karma Police
1997|Radiohead|No Surprises
1997|Blur|Song 2
1997|Spice Girls|Spice Up Your Life
1997|Savage Garden|Truly Madly Deeply
1997|Smash Mouth|Walkin' on the Sun
1997|Depeche Mode|It's No Good
1997|Aqua|Doctor Jones
1997|Meredith Brooks|Bitch
1997|Green Day|Good Riddance
1997|Sash!|Ecuador
1997|The Verve|The Drugs Don't Work
1997|Third Eye Blind|Semi-Charmed Life
1997|All Saints|Never Ever
1997|Eagle-Eye Cherry|Save Tonight
1997|Shania Twain|You're Still the One
1997|Shania Twain|Man! I Feel Like a Woman!
1997|White Town|Your Woman
1997|Bellini|Samba de Janeiro
1998|Cher|Believe
1998|Britney Spears|...Baby One More Time
1998|Goo Goo Dolls|Iris
1998|The Offspring|Pretty Fly
1998|Stardust|Music Sounds Better With You
1998|Vengaboys|We Like to Party
1998|Aerosmith|I Don't Want to Miss a Thing
1998|Madonna|Ray of Light
1998|Madonna|Frozen
1998|Lenny Kravitz|Fly Away
1998|Robbie Williams|Millennium
1998|Brandy|The Boy Is Mine
1998|Semisonic|Closing Time
1998|New Radicals|You Get What You Give
1998|Massive Attack|Teardrop
1998|Emilia|Big Big World
1998|Ace of Base|Cruel Summer
1998|Placebo|Every You Every Me
1998|Everlast|What It's Like
1998|Korn|Freak on a Leash
1998|The Cardigans|My Favourite Game
1998|Fatboy Slim|The Rockafeller Skank
1998|Fatboy Slim|Praise You
1998|Eiffel 65|Blue (Da Ba Dee)
1998|Liquido|Narcotic
1998|Des'ree|Life
1998|Vengaboys|Boom, Boom, Boom, Boom!!
1998|Scooter|How Much Is the Fish?
1999|TLC|No Scrubs
1999|Lou Bega|Mambo No. 5
1999|Backstreet Boys|I Want It That Way
1999|Red Hot Chili Peppers|Californication
1999|blink-182|All the Small Things
1999|Ricky Martin|Livin' la Vida Loca
1999|Santana|Smooth
1999|Bloodhound Gang|The Bad Touch
1999|Darude|Sandstorm
1999|Britney Spears|Sometimes
1999|Jennifer Lopez|If You Had My Love
1999|Christina Aguilera|Genie in a Bottle
1999|Moby|Porcelain
1999|Limp Bizkit|Nookie
1999|Red Hot Chili Peppers|Scar Tissue
1999|Red Hot Chili Peppers|Otherside
1999|blink-182|What's My Age Again?
1999|Destiny's Child|Say My Name
1999|Smash Mouth|All Star
1999|Foo Fighters|Learn to Fly
1999|Rage Against the Machine|Guerrilla Radio
1999|Sting|Desert Rose
1999|Tom Jones|Sexbomb
1999|Mr. Oizo|Flat Beat
1999|Macy Gray|I Try
1999|Travis|Why Does It Always Rain on Me?
1999|The Chemical Brothers|Hey Boy Hey Girl
1999|HIM|Join Me in Death
1999|Bomfunk MC's|Freestyler
1999|Crazy Town|Butterfly
1999|Texas|Summer Son
1999|Ronan Keating|When You Say Nothing at All
1999|Zombie Nation|Kernkraft 400
1999|Vengaboys|We're Going to Ibiza!
2000|Linkin Park|In the End
2000|Bon Jovi|It's My Life
2000|Britney Spears|Oops!... I Did It Again
2000|*NSYNC|Bye Bye Bye
2000|Daft Punk|One More Time
2000|Coldplay|Yellow
2000|Wheatus|Teenage Dirtbag
2000|Baha Men|Who Let the Dogs Out
2000|Modjo|Lady (Hear Me Tonight)
2000|Madonna|Music
2000|U2|Beautiful Day
2000|Linkin Park|One Step Closer
2000|Linkin Park|Crawling
2000|Anastacia|I'm Outta Love
2000|Reamonn|Supergirl
2000|ATC|Around the World (La La La La La)
2000|Papa Roach|Last Resort
2000|Limp Bizkit|Rollin'
2000|Robbie Williams|Rock DJ
2000|Robbie Williams|Supreme
2000|Spiller|Groovejet
2000|Destiny's Child|Independent Women
2000|Kylie Minogue|Spinning Around
2000|Shaggy|It Wasn't Me
2000|LeAnn Rimes|Can't Fight the Moonlight
2000|3 Doors Down|Kryptonite
2000|Backstreet Boys|Shape of My Heart
2000|Safri Duo|Played-A-Live
2000|Nelly Furtado|I'm Like a Bird
2000|Enya|Only Time
2000|Britney Spears|Stronger
2001|Kylie Minogue|Can't Get You Out of My Head
2001|Shakira|Whenever, Wherever
2001|Gorillaz|Clint Eastwood
2001|P!nk|Get the Party Started
2001|Nickelback|How You Remind Me
2001|System of a Down|Chop Suey!
2001|Sophie Ellis-Bextor|Murder on the Dancefloor
2001|Destiny's Child|Survivor
2001|Britney Spears|I'm a Slave 4 U
2001|Daft Punk|Harder, Better, Faster, Stronger
2001|The Strokes|Last Nite
2001|Michael Jackson|You Rock My World
2001|Alicia Keys|Fallin'
2001|Enrique Iglesias|Hero
2001|Mary J. Blige|Family Affair
2001|Blue|All Rise
2001|Destiny's Child|Bootylicious
2001|System of a Down|Toxicity
2001|Sum 41|Fat Lip
2001|Jimmy Eat World|The Middle
2001|Christina Aguilera|Lady Marmalade
2001|Train|Drops of Jupiter
2001|Basement Jaxx|Where's Your Head At
2001|The Calling|Wherever You Will Go
2001|P!nk|Just Like a Pill
2001|No Angels|Daylight in Your Eyes
2001|Hermes House Band|Country Roads
2002|Las Ketchup|Aserejé
2002|Avril Lavigne|Complicated
2002|t.A.T.u.|All the Things She Said
2002|Coldplay|The Scientist
2002|Avril Lavigne|Sk8er Boi
2002|Christina Aguilera|Dirrty
2002|Christina Aguilera|Beautiful
2002|Justin Timberlake|Cry Me a River
2002|Justin Timberlake|Rock Your Body
2002|Coldplay|Clocks
2002|Red Hot Chili Peppers|By the Way
2002|Red Hot Chili Peppers|Can't Stop
2002|Robbie Williams|Feel
2002|Johnny Cash|Hurt
2002|Vanessa Carlton|A Thousand Miles
2002|Queens of the Stone Age|No One Knows
2002|Norah Jones|Don't Know Why
2002|Foo Fighters|All My Life
2002|Maroon 5|This Love
2002|Maroon 5|She Will Be Loved
2002|Sean Paul|Get Busy
2002|Scooter|Nessaja
2002|Atomic Kitten|The Tide Is High
2002|Benny Benassi|Satisfaction
2002|Junior Senior|Move Your Feet
2002|Kate Ryan|Désenchantée
2002|DJ BoBo|Chihuahua
2003|The White Stripes|Seven Nation Army
2003|Beyoncé|Crazy in Love
2003|Evanescence|Bring Me to Life
2003|Black Eyed Peas|Where Is the Love?
2003|Linkin Park|Numb
2003|Britney Spears|Toxic
2003|O-Zone|Dragostea Din Tei
2003|The Killers|Mr. Brightside
2003|Dido|White Flag
2003|Black Eyed Peas|Shut Up
2003|Kelis|Milkshake
2003|Muse|Time Is Running Out
2003|Beyoncé|Baby Boy
2003|Britney Spears|Everytime
2003|blink-182|I Miss You
2003|Evanescence|My Immortal
2003|Jet|Are You Gonna Be My Girl
2003|Alicia Keys|If I Ain't Got You
2003|The Rasmus|In the Shadows
2003|Linkin Park|Faint
2003|Hoobastank|The Reason
2003|Kylie Minogue|Slow
2003|Snow Patrol|Run
2003|Scooter|Maria (I Like It Loud)
2004|USHER|Yeah!
2004|Green Day|Boulevard of Broken Dreams
2004|Eric Prydz|Call on Me
2004|Franz Ferdinand|Take Me Out
2004|Juanes|La camisa negra
2004|Kelly Clarkson|Since U Been Gone
2004|Daddy Yankee|Gasolina
2004|Keane|Somewhere Only We Know
2004|Gwen Stefani|Hollaback Girl
2004|Gwen Stefani|What You Waiting For?
2004|Destiny's Child|Lose My Breath
2004|Natasha Bedingfield|Unwritten
2004|Natasha Bedingfield|These Words
2004|Anastacia|Left Outside Alone
2004|Green Day|American Idiot
2004|Green Day|Wake Me Up When September Ends
2004|Modest Mouse|Float On
2004|Arcade Fire|Wake Up
2004|My Chemical Romance|Helena
2004|U2|Vertigo
2004|Nightwish|Nemo
2004|Akon|Lonely
2004|The Killers|Somebody Told Me
2004|KT Tunstall|Suddenly I See
2004|Scooter|One (Always Hardcore)
2005|James Blunt|You're Beautiful
2005|Gorillaz|Feel Good Inc.
2005|The Pussycat Dolls|Don't Cha
2005|Madonna|Hung Up
2005|Coldplay|Fix You
2005|Bob Sinclar|Love Generation
2005|Rihanna|Pon de Replay
2005|Mariah Carey|We Belong Together
2005|Black Eyed Peas|My Humps
2005|Black Eyed Peas|Pump It
2005|Arctic Monkeys|I Bet You Look Good on the Dancefloor
2005|Fall Out Boy|Sugar, We're Goin Down
2005|Panic! At the Disco|I Write Sins Not Tragedies
2005|The Fray|How to Save a Life
2005|Foo Fighters|Best of You
2005|Depeche Mode|Precious
2005|Sugababes|Push the Button
2005|Crazy Frog|Axel F
2005|Robbie Williams|Tripping
2005|Nickelback|Photograph
2005|Nickelback|Rockstar
2005|Daniel Powter|Bad Day
2005|Coldplay|Speed of Sound
2005|System of a Down|B.Y.O.B.
2005|Gorillaz|DARE
2005|Jack Johnson|Better Together
2005|Mattafix|Big City Life
2005|The Pussycat Dolls|Buttons
2005|Cascada|Everytime We Touch
2005|Thirty Seconds to Mars|The Kill
2005|Sean Paul|Temperature
2006|Shakira|Hips Don't Lie
2006|Gnarls Barkley|Crazy
2006|Amy Winehouse|Rehab
2006|Justin Timberlake|SexyBack
2006|Nelly Furtado|Maneater
2006|Snow Patrol|Chasing Cars
2006|Amy Winehouse|Back to Black
2006|Amy Winehouse|You Know I'm No Good
2006|Red Hot Chili Peppers|Snow (Hey Oh)
2006|Red Hot Chili Peppers|Dani California
2006|My Chemical Romance|Welcome to the Black Parade
2006|Muse|Supermassive Black Hole
2006|Muse|Starlight
2006|Take That|Patience
2006|Beyoncé|Irreplaceable
2006|Nelly Furtado|Say It Right
2006|Nelly Furtado|All Good Things
2006|Justin Timberlake|What Goes Around... Comes Around
2006|P!nk|Who Knew
2006|Fergie|Big Girls Don't Cry
2006|Rihanna|SOS
2006|Lily Allen|Smile
2006|The Killers|When You Were Young
2006|Christina Aguilera|Hurt
2006|Christina Aguilera|Candyman
2006|Akon|Smack That
2006|Razorlight|America
2006|The Kooks|Naive
2006|Peter Bjorn and John|Young Folks
2006|Bob Sinclar|World, Hold On
2006|Lordi|Hard Rock Hallelujah
2006|Billy Talent|Red Flag
2006|Sunrise Avenue|Fairytale Gone Bad
2007|Rihanna|Umbrella
2007|Timbaland|Apologize
2007|MIKA|Grace Kelly
2007|Avril Lavigne|Girlfriend
2007|Rihanna|Don't Stop the Music
2007|Foo Fighters|The Pretender
2007|MGMT|Kids
2007|MGMT|Electric Feel
2007|Linkin Park|What I've Done
2007|Timbaland|The Way I Are
2007|Leona Lewis|Bleeding Love
2007|Paramore|Misery Business
2007|Fall Out Boy|Thnks fr th Mmrs
2007|Justice|D.A.N.C.E.
2007|Arctic Monkeys|Fluorescent Adolescent
2007|Arctic Monkeys|505
2007|Kate Nash|Foundations
2007|Mark Ronson|Valerie
2007|Britney Spears|Gimme More
2007|Amy Macdonald|This Is the Life
2007|Alicia Keys|No One
2007|Sean Kingston|Beautiful Girls
2007|Kaiser Chiefs|Ruby
2007|Colbie Caillat|Bubbly
2007|Basshunter|Now You're Gone
2008|Lady Gaga|Poker Face
2008|Coldplay|Viva la Vida
2008|Katy Perry|I Kissed a Girl
2008|Kings of Leon|Sex on Fire
2008|Beyoncé|Single Ladies
2008|Jason Mraz|I'm Yours
2008|Taylor Swift|Love Story
2008|P!nk|So What
2008|Lady Gaga|Just Dance
2008|Lady Gaga|Paparazzi
2008|Katy Perry|Hot N Cold
2008|Rihanna|Disturbia
2008|Duffy|Mercy
2008|Kings of Leon|Use Somebody
2008|Beyoncé|Halo
2008|Beyoncé|If I Were a Boy
2008|Britney Spears|Womanizer
2008|The Killers|Human
2008|Adele|Chasing Pavements
2008|Estelle|American Boy
2008|Taylor Swift|You Belong With Me
2008|Empire of the Sun|We Are the People
2008|The Ting Tings|That's Not My Name
2008|Gabriella Cilmi|Sweet About Me
2008|The Script|The Man Who Can't Be Moved
2008|Florence + The Machine|Dog Days Are Over
2008|James Morrison|Broken Strings
2008|P!nk|Sober
2008|Guru Josh Project|Infinity 2008
2008|Milow|Ayo Technology
2009|Black Eyed Peas|I Gotta Feeling
2009|Lady Gaga|Bad Romance
2009|Kesha|TiK ToK
2009|Owl City|Fireflies
2009|David Guetta|Sexy Bitch
2009|Miley Cyrus|Party in the U.S.A.
2009|Stromae|Alors on danse
2009|Lady Gaga|Telephone
2009|Lady Gaga|Alejandro
2009|Black Eyed Peas|Boom Boom Pow
2009|Black Eyed Peas|Meet Me Halfway
2009|David Guetta|When Love Takes Over
2009|David Guetta|Memories
2009|Muse|Uprising
2009|Train|Hey, Soul Sister
2009|Gossip|Heavy Cross
2009|Mando Diao|Dance with Somebody
2009|Jason Derulo|Whatcha Say
2009|Phoenix|1901
2009|Rihanna|Rude Boy
2009|Mumford & Sons|Little Lion Man
2009|Edward Maya|Stereo Love
2009|Shakira|She Wolf
2009|Michael Bublé|Haven't Met You Yet
2009|La Roux|Bulletproof
2009|Editors|Papillon
2009|Green Day|21 Guns
2009|OneRepublic|Secrets
2009|Cascada|Evacuate the Dancefloor
2010|Adele|Rolling in the Deep
2010|Katy Perry|Firework
2010|Shakira|Waka Waka
2010|Bruno Mars|Just the Way You Are
2010|Yolanda Be Cool|We No Speak Americano
2010|Duck Sauce|Barbra Streisand
2010|Taio Cruz|Dynamite
2010|Katy Perry|California Gurls
2010|Katy Perry|Teenage Dream
2010|Rihanna|Only Girl (In the World)
2010|Rihanna|S&M
2010|Bruno Mars|Grenade
2010|Bruno Mars|The Lazy Song
2010|Bruno Mars|Marry You
2010|Justin Bieber|Baby
2010|Robyn|Dancing On My Own
2010|Aloe Blacc|I Need a Dollar
2010|Far East Movement|Like a G6
2010|USHER|DJ Got Us Fallin' In Love
2010|Hurts|Wonderful Life
2010|Foster the People|Pumped Up Kicks
2010|Alexandra Stan|Mr. Saxobeat
2010|Martin Solveig|Hello
2010|Enrique Iglesias|I Like It
2010|Kesha|We R Who We R
2010|Travie McCoy|Billionaire
2010|Don Omar|Danza Kuduro
2010|Christina Perri|Jar of Hearts
2011|LMFAO|Party Rock Anthem
2011|Gotye|Somebody That I Used to Know
2011|Maroon 5|Moves Like Jagger
2011|Avicii|Levels
2011|Carly Rae Jepsen|Call Me Maybe
2011|Rihanna|We Found Love
2011|Lana Del Rey|Video Games
2011|Pitbull|Give Me Everything
2011|Adele|Someone Like You
2011|Adele|Set Fire to the Rain
2011|Coldplay|Paradise
2011|Jennifer Lopez|On the Floor
2011|Lady Gaga|Born This Way
2011|Lady Gaga|The Edge of Glory
2011|Britney Spears|Till the World Ends
2011|Beyoncé|Run the World (Girls)
2011|Beyoncé|Love On Top
2011|David Guetta|Titanium
2011|Michel Teló|Ai Se Eu Te Pego
2011|M83|Midnight City
2011|Ed Sheeran|Lego House
2011|LMFAO|Sexy and I Know It
2011|fun.|We Are Young
2011|Of Monsters and Men|Little Talks
2011|Calvin Harris|Feel So Close
2011|Jessie J|Price Tag
2011|Christina Perri|A Thousand Years
2011|Lykke Li|I Follow Rivers
2011|Kelly Clarkson|Stronger (What Doesn't Kill You)
2011|The Black Keys|Lonely Boy
2011|One Direction|What Makes You Beautiful
2012|PSY|Gangnam Style
2012|Rihanna|Diamonds
2012|Swedish House Mafia|Don't You Worry Child
2012|Imagine Dragons|Radioactive
2012|The Lumineers|Ho Hey
2012|Loreen|Euphoria
2012|Icona Pop|I Love It
2012|Passenger|Let Her Go
2012|Bruno Mars|Locked Out of Heaven
2012|Bruno Mars|When I Was Your Man
2012|Alicia Keys|Girl on Fire
2012|will.i.am|Scream & Shout
2012|Justin Bieber|Beauty and a Beat
2012|Nicki Minaj|Starships
2012|Adele|Skyfall
2012|P!nk|Try
2012|P!nk|Just Give Me a Reason
2012|Mumford & Sons|I Will Wait
2012|The Script|Hall of Fame
2012|Lana Del Rey|Summertime Sadness
2012|Maroon 5|Payphone
2012|Maroon 5|One More Night
2012|Train|Drive By
2012|Rihanna|Stay
2012|Emeli Sandé|Next to Me
2012|Disclosure|Latch
2012|Baauer|Harlem Shake
2012|Tom Odell|Another Love
2012|The Neighbourhood|Sweater Weather
2012|Carly Rae Jepsen|Good Time
2013|Miley Cyrus|Wrecking Ball
2013|Avicii|Wake Me Up
2013|Daft Punk|Get Lucky
2013|Pharrell Williams|Happy
2013|OneRepublic|Counting Stars
2013|Arctic Monkeys|Do I Wanna Know?
2013|Lorde|Royals
2013|Milky Chance|Stolen Dance
2013|Ylvis|The Fox
2013|Katy Perry|Roar
2013|Katy Perry|Dark Horse
2013|John Legend|All of Me
2013|Robin Thicke|Blurred Lines
2013|Justin Timberlake|Mirrors
2013|Ellie Goulding|Burn
2013|Bastille|Pompeii
2013|Hozier|Take Me to Church
2013|Avicii|Hey Brother
2013|American Authors|Best Day of My Life
2013|Lady Gaga|Applause
2013|One Direction|Story of My Life
2013|Naughty Boy|La La La
2013|Vance Joy|Riptide
2013|Martin Garrix|Animals
2013|Jason Derulo|Talk Dirty
2013|Miley Cyrus|We Can't Stop
2013|Arctic Monkeys|Why'd You Only Call Me When You're High?
2013|George Ezra|Budapest
2013|Stromae|Papaoutai
2013|MAGIC!|Rude
2013|Pitbull|Timber
2013|DVBBS|Tsunami
2014|Mark Ronson|Uptown Funk
2014|Taylor Swift|Shake It Off
2014|Sia|Chandelier
2014|Ed Sheeran|Thinking Out Loud
2014|Meghan Trainor|All About That Bass
2014|Clean Bandit|Rather Be
2014|Enrique Iglesias|Bailando
2014|Taylor Swift|Blank Space
2014|Taylor Swift|Style
2014|Sam Smith|Stay With Me
2014|Ariana Grande|Problem
2014|Maroon 5|Sugar
2014|WALK THE MOON|Shut Up and Dance
2014|Ed Sheeran|Sing
2014|Ed Sheeran|Photograph
2014|Coldplay|A Sky Full of Stars
2014|Calvin Harris|Summer
2014|Ella Henderson|Ghost
2014|Avicii|The Nights
2014|OneRepublic|Love Runs Out
2014|Kiesza|Hideaway
2014|Jessie J|Bang Bang
2014|Charli xcx|Boom Clap
2014|Kygo|Firestone
2014|Lost Frequencies|Are You With Me
2014|Conchita Wurst|Rise Like a Phoenix
2015|Major Lazer|Lean On
2015|Adele|Hello
2015|Justin Bieber|Sorry
2015|The Weeknd|Can't Feel My Face
2015|Twenty One Pilots|Stressed Out
2015|Alan Walker|Faded
2015|Justin Bieber|What Do You Mean?
2015|Justin Bieber|Love Yourself
2015|Ellie Goulding|Love Me Like You Do
2015|Felix Jaehn|Ain't Nobody
2015|Coldplay|Adventure of a Lifetime
2015|Coldplay|Hymn for the Weekend
2015|Shawn Mendes|Stitches
2015|Alvaro Soler|El Mismo Sol
2015|Rihanna|FourFiveSeconds
2015|Fifth Harmony|Worth It
2015|Carly Rae Jepsen|I Really Like You
2015|The Weeknd|The Hills
2015|Robin Schulz|Sugar
2015|Twenty One Pilots|Ride
2015|DNCE|Cake by the Ocean
2015|Zara Larsson|Lush Life
2015|Tame Impala|The Less I Know the Better
2015|Lukas Graham|7 Years
2016|Justin Timberlake|CAN'T STOP THE FEELING!
2016|The Chainsmokers|Closer
2016|Rag'n'Bone Man|Human
2016|Bruno Mars|24K Magic
2016|The Weeknd|Starboy
2016|Rihanna|Work
2016|Rihanna|Love on the Brain
2016|Calvin Harris|This Is What You Came For
2016|Major Lazer|Cold Water
2016|DJ Snake|Let Me Love You
2016|Ariana Grande|Into You
2016|Ariana Grande|Side to Side
2016|Shawn Mendes|Treat You Better
2016|Twenty One Pilots|Heathens
2016|Charlie Puth|We Don't Talk Anymore
2016|Kungs|This Girl
2016|Clean Bandit|Rockabye
2016|Alvaro Soler|Sofia
2016|The Weeknd|I Feel It Coming
2016|The Chainsmokers|Don't Let Me Down
2016|James Arthur|Say You Won't Let Go
2016|Sia|The Greatest
2016|ZAYN|PILLOWTALK
2016|Fifth Harmony|Work from Home
2016|Martin Garrix|In the Name of Love
2017|Ed Sheeran|Shape of You
2017|Luis Fonsi|Despacito
2017|Portugal. The Man|Feel It Still
2017|Imagine Dragons|Believer
2017|Dua Lipa|New Rules
2017|Camila Cabello|Havana
2017|Ed Sheeran|Castle on the Hill
2017|Ed Sheeran|Perfect
2017|Ed Sheeran|Galway Girl
2017|Imagine Dragons|Thunder
2017|P!nk|What About Us
2017|Clean Bandit|Symphony
2017|Jason Derulo|Swalla
2017|J Balvin|Mi Gente
2017|Sam Smith|Too Good at Goodbyes
2017|Harry Styles|Sign of the Times
2017|Taylor Swift|Look What You Made Me Do
2017|Coldplay|Something Just Like This
2017|Kygo|It Ain't Me
2017|Lorde|Green Light
2017|Charlie Puth|Attention
2017|Bebe Rexha|Meant to Be
2017|Shawn Mendes|There's Nothing Holdin' Me Back
2017|Katy Perry|Chained to the Rhythm
2017|Miley Cyrus|Malibu
2017|Rita Ora|Anywhere
2018|Ariana Grande|thank u, next
2018|Lady Gaga|Shallow
2018|Calvin Harris|One Kiss
2018|Panic! At the Disco|High Hopes
2018|Ariana Grande|no tears left to cry
2018|Dynoro|In My Mind
2018|Billie Eilish|lovely
2018|Marshmello|Happier
2018|5 Seconds of Summer|Youngblood
2018|Halsey|Without Me
2018|Post Malone|Better Now
2018|Post Malone|Sunflower
2018|Imagine Dragons|Natural
2018|David Guetta|Flames
2018|Lewis Capaldi|Someone You Loved
2018|George Ezra|Shotgun
2018|Mark Ronson|Nothing Breaks Like a Heart
2018|Ava Max|Sweet but Psycho
2018|Alvaro Soler|La Cintura
2019|Billie Eilish|bad guy
2019|Tones And I|Dance Monkey
2019|The Weeknd|Blinding Lights
2019|Dua Lipa|Don't Start Now
2019|Harry Styles|Watermelon Sugar
2019|Shawn Mendes|Señorita
2019|Ariana Grande|7 rings
2019|Lewis Capaldi|Before You Go
2019|Billie Eilish|everything i wanted
2019|Jonas Brothers|Sucker
2019|Regard|Ride It
2019|Master KG|Jerusalema
2019|Post Malone|Circles
2019|Taylor Swift|Lover
2019|Taylor Swift|Cruel Summer
2019|Mabel|Don't Call Me Up
2019|MEDUZA|Piece of Your Heart
2019|Sam Smith|Dancing with a Stranger
2019|Daddy Yankee|Con Calma
2019|Doja Cat|Say So
2019|Harry Styles|Adore You
2019|Topic|Breaking Me
2019|Selena Gomez|Lose You to Love Me
2019|Maroon 5|Memories
2019|Avicii|SOS
2020|Dua Lipa|Levitating
2020|Miley Cyrus|Midnight Sky
2020|BTS|Dynamite
2020|Glass Animals|Heat Waves
2020|Dua Lipa|Physical
2020|Dua Lipa|Break My Heart
2020|The Weeknd|Save Your Tears
2020|Lady Gaga|Rain On Me
2020|Ava Max|Kings & Queens
2020|Joel Corry|Head & Heart
2020|Taylor Swift|cardigan
2020|Taylor Swift|willow
2020|Billie Eilish|Therefore I Am
2020|Justin Bieber|Holy
2020|Ariana Grande|positions
2020|Jawsh 685|Savage Love
2020|BLACKPINK|How You Like That
2020|Purple Disco Machine|Hypnotized
2020|Tate McRae|you broke me first
2020|AC/DC|Shot in the Dark
2020|Tiësto|The Business
2020|Zoe Wees|Control
2021|Måneskin|I WANNA BE YOUR SLAVE
2021|Olivia Rodrigo|good 4 u
2021|Ed Sheeran|Bad Habits
2021|Adele|Easy On Me
2021|The Kid LAROI|STAY
2021|Olivia Rodrigo|drivers license
2021|Lil Nas X|MONTERO (Call Me By Your Name)
2021|Lil Nas X|THATS WHAT I WANT
2021|Ed Sheeran|Shivers
2021|Bruno Mars|Leave the Door Open
2021|GAYLE|abcdefu
2021|Doja Cat|Kiss Me More
2021|Doja Cat|Woman
2021|Justin Bieber|Peaches
2021|BTS|Butter
2021|Billie Eilish|Happier Than Ever
2021|Farruko|Pepas
2021|Coldplay|My Universe
2021|Imagine Dragons|Enemy
2021|ACRAZE|Do It To It
2021|Måneskin|ZITTI E BUONI
2021|ABBA|Don't Shut Me Down
2021|Becky Hill|Remember
2021|Lost Frequencies|Where Are You Now
2022|Harry Styles|As It Was
2022|Taylor Swift|Anti-Hero
2022|Sam Smith|Unholy
2022|David Guetta|I'm Good (Blue)
2022|Lizzo|About Damn Time
2022|Rema|Calm Down
2022|Beyoncé|BREAK MY SOUL
2022|Beyoncé|CUFF IT
2022|Harry Styles|Late Night Talking
2022|Meghan Trainor|Made You Look
2022|OneRepublic|I Ain't Worried
2022|Taylor Swift|Karma
2022|Steve Lacy|Bad Habit
2022|Rosa Linn|SNAP
2022|Lewis Capaldi|Forget Me
2022|SZA|Kill Bill
2022|RAYE|Escapism.
2022|ROSALÍA|DESPECHÁ
2022|Bad Bunny|Tití Me Preguntó
2022|Imagine Dragons|Bones
2022|Sam Ryder|SPACE MAN
2022|KALUSH|Stefania
2022|James Hype|Ferrari
2022|KAMRAD|I Believe
2023|Miley Cyrus|Flowers
2023|Dua Lipa|Dance the Night
2023|Tate McRae|greedy
2023|Olivia Rodrigo|vampire
2023|Loreen|Tattoo
2023|Olivia Rodrigo|get him back!
2023|Dua Lipa|Houdini
2023|Billie Eilish|What Was I Made For?
2023|Kylie Minogue|Padam Padam
2023|FIFTY FIFTY|Cupid
2023|David Kushner|Daylight
2023|Jung Kook|Seven
2023|Teddy Swims|Lose Control
2023|The Rolling Stones|Angry
2023|The Beatles|Now and Then
2023|Calvin Harris|Miracle
2023|Peggy Gou|(It Goes Like) Nanana
2023|cassö|Prada
2023|Ed Sheeran|Eyes Closed
2023|Kenya Grace|Strangers
2023|Käärijä|Cha Cha Cha
2023|Tyla|Water
2023|Depeche Mode|Ghosts Again
2024|Sabrina Carpenter|Espresso
2024|Billie Eilish|BIRDS OF A FEATHER
2024|Benson Boone|Beautiful Things
2024|Shaboozey|A Bar Song (Tipsy)
2024|Chappell Roan|Good Luck, Babe!
2024|ROSÉ|APT.
2024|Sabrina Carpenter|Please Please Please
2024|Sabrina Carpenter|Taste
2024|Hozier|Too Sweet
2024|Lady Gaga|Die With A Smile
2024|Taylor Swift|Fortnight
2024|Billie Eilish|LUNCH
2024|Beyoncé|TEXAS HOLD 'EM
2024|Dua Lipa|Training Season
2024|Ariana Grande|we can't be friends
2024|Charli xcx|360
2024|Artemas|i like the way you kiss me
2024|Gracie Abrams|That's So True
2024|Lola Young|Messy
2024|Linkin Park|The Emptiness Machine
2024|Post Malone|I Had Some Help
2024|Nemo|The Code
2024|Baby Lasagna|Rim Tim Tagi Dim
2024|Myles Smith|Stargazing
2024|KAROL G|Si Antes Te Hubiera Conocido
2024|FloyyMenor|Gata Only
2025|Lady Gaga|Abracadabra
2025|Alex Warren|Ordinary
2025|HUNTR/X|Golden
2025|Sabrina Carpenter|Manchild
2025|Taylor Swift|The Fate of Ophelia
2025|Ed Sheeran|Azizam
2025|Ed Sheeran|Sapphire
2025|Bad Bunny|DtMF
2025|Benson Boone|Mystical Magical
2025|Olivia Dean|Man I Need
2025|sombr|undressed
2025|JENNIE|like JENNIE
2025|Justin Bieber|DAISIES
2025|Tate McRae|Sports car
2025|RAYE|WHERE IS MY HUSBAND!
2025|JJ|Wasted Love
2025|Disco Lines|No Broke Boys`,

  de: `
1956|Freddy Quinn|Heimweh
1958|Peter Kraus|Sugar Baby
1959|Freddy Quinn|Die Gitarre und das Meer
1959|Dalida|Am Tag, als der Regen kam
1960|Trude Herr|Ich will keine Schokolade
1961|Nana Mouskouri|Weiße Rosen aus Athen
1961|Bill Ramsey|Zuckerpuppe
1962|Conny Froboess|Zwei kleine Italiener
1962|Freddy Quinn|Junge, komm bald wieder
1962|Mina|Heißer Sand
1962|Bill Ramsey|Ohne Krimi geht die Mimi nie ins Bett
1963|Manuela|Schuld war nur der Bossa Nova
1963|Gitte Hænning|Ich will 'nen Cowboy als Mann
1963|Paul Kuhn|Es gibt kein Bier auf Hawaii
1964|Siw Malmkvist|Liebeskummer lohnt sich nicht
1965|Drafi Deutscher|Marmor, Stein und Eisen bricht
1965|Udo Jürgens|Siebzehn Jahr, blondes Haar
1965|Peggy March|Mit 17 hat man noch Träume
1966|Udo Jürgens|Merci, Chérie
1966|Roy Black|Ganz in Weiß
1967|Heintje|Mama
1968|Alexandra|Mein Freund, der Baum
1968|Hildegard Knef|Für mich soll's rote Rosen regnen
1969|Michael Holm|Mendocino
1970|Peter Maffay|Du
1970|Katja Ebstein|Wunder gibt es immer wieder
1970|Wencke Myhre|Er hat ein knallrotes Gummiboot
1971|Tony Marshall|Schöne Maid
1971|Roy Black|Schön ist es auf der Welt zu sein
1972|Jürgen Marcus|Eine neue Liebe ist wie ein neues Leben
1972|Rex Gildo|Fiesta Mexicana
1972|Juliane Werding|Am Tag, als Conny Kramer starb
1972|Christian Anders|Es fährt ein Zug nach Nirgendwo
1972|Roberto Blanco|Ein bißchen Spaß muß sein
1972|Heino|Blau blüht der Enzian
1973|Jürgen Marcus|Ein Festival der Liebe
1973|Cindy & Bert|Immer wieder sonntags
1973|Udo Lindenberg|Alles klar auf der Andrea Doria
1973|Bläck Fööss|In unserem Veedel
1974|Udo Jürgens|Griechischer Wein
1974|Reinhard Mey|Über den Wolken
1974|Vicky Leandros|Theo, wir fahr'n nach Lodz
1974|Chris Roberts|Du kannst nicht immer siebzehn sein
1974|Kraftwerk|Autobahn
1974|Nina Hagen|Du hast den Farbfilm vergessen
1974|Michael Holm|Tränen lügen nicht
1974|Udo Jürgens|Ein ehrenwertes Haus
1974|Gunter Gabriel|Hey Boss, ich brauch mehr Geld
1975|Marianne Rosenberg|Er gehört zu mir
1975|Vicky Leandros|Ich liebe das Leben
1975|Mike Krüger|Mein Gott, Walther
1975|Marianne Rosenberg|Ich bin wie du
1976|Udo Jürgens|Aber bitte mit Sahne
1976|Jürgen Drews|Ein Bett im Kornfeld
1976|Costa Cordalis|Anita
1976|Marianne Rosenberg|Marleen
1976|Peter Alexander|Die kleine Kneipe
1976|Puhdys|Alt wie ein Baum
1976|Wolfgang Ambros|Schifoan
1976|Peter Maffay|Und es war Sommer
1977|Howard Carpendale|Ti amo
1977|Udo Jürgens|Mit 66 Jahren
1977|Tony Holiday|Tanze Samba mit mir
1977|Truck Stop|Ich möcht' so gern Dave Dudley hör'n
1978|Karat|Über sieben Brücken mußt du gehn
1978|Westernhagen|Mit Pfefferminz bin ich dein Prinz
1978|Kraftwerk|Das Model
1978|Kraftwerk|Die Roboter
1978|Nina Hagen|TV-Glotzer
1978|Vader Abraham|Das Lied der Schlümpfe
1979|Dschinghis Khan|Dschinghis Khan
1979|Peter Maffay|So bist du
1979|Dschinghis Khan|Moskau
1980|Roland Kaiser|Santa Maria
1980|Ideal|Blaue Augen
1980|Peter Maffay|Über sieben Brücken mußt du gehn
1980|Extrabreit|Hurra, hurra, die Schule brennt
1980|Truck Stop|Der wilde, wilde Westen
1980|Fehlfarben|Ein Jahr (Es geht voran)
1980|Bots|Sieben Tage lang
1980|Mike Krüger|Der Nippel
1980|Grauzone|Eisbär
1981|Falco|Der Kommissar
1981|Spider Murphy Gang|Skandal im Sperrbezirk
1981|Gottlieb Wendehals|Polonäse Blankenese
1981|BAP|Verdamp lang her
1981|Kraftwerk|Computer Liebe
1981|Ideal|Eiszeit
1981|DAF|Der Mussolini
1981|Roland Kaiser|Dich zu lieben
1981|Rainhard Fendrich|Strada del Sole
1982|Udo Jürgens|Ich war noch niemals in New York
1982|Nena|Nur geträumt
1982|Trio|Da Da Da
1982|Peter Schilling|Major Tom
1982|Hubert Kah|Sternenhimmel
1982|Markus|Ich will Spaß
1982|Nicole|Ein bißchen Frieden
1982|Hans Hartz|Die weißen Tauben sind müde
1982|Rainhard Fendrich|Es lebe der Sport
1982|Frl. Menke|Hohe Berge
1982|Spider Murphy Gang|Ich schau dich an (Peep Peep)
1982|UKW|Sommersprossen
1983|Nena|99 Luftballons
1983|Udo Lindenberg|Sonderzug nach Pankow
1983|Wolfgang Petry|Wahnsinn
1983|Nena|Leuchtturm
1983|DÖF|Codo
1983|Peter Schilling|Die Wüste lebt
1983|Nino de Angelo|Jenseits von Eden
1983|Geier Sturzflug|Bruttosozialprodukt
1984|Nena|Irgendwie, irgendwo, irgendwann
1984|Herbert Grönemeyer|Männer
1984|Klaus Lage|1000 und 1 Nacht
1984|Herbert Grönemeyer|Bochum
1984|Herbert Grönemeyer|Flugzeuge im Bauch
1984|Herbert Grönemeyer|Alkohol
1984|STS|Fürstenfeld
1984|Die Ärzte|Zu spät
1984|Nena|Fragezeichen
1985|Falco|Rock Me Amadeus
1985|Münchener Freiheit|Ohne dich
1985|EAV|Ba-Ba-Banküberfall
1985|Falco|Jeanny
1985|Falco|Vienna Calling
1985|Erste Allgemeine Verunsicherung|Märchenprinz
1985|Klaus & Klaus|An der Nordseeküste
1985|Heinz Rudolf Kunze|Dein ist mein ganzes Herz
1986|Rio Reiser|König von Deutschland
1986|Rio Reiser|Junimond
1986|Rio Reiser|Alles Lüge
1986|Herbert Grönemeyer|Kinder an die Macht
1986|Udo Lindenberg|Horizont
1986|Die Flippers|Die rote Sonne von Barbados
1987|Erste Allgemeine Verunsicherung|Küss die Hand, schöne Frau
1987|Münchener Freiheit|So lang' man Träume noch leben kann
1987|Westernhagen|Freiheit
1988|Die Ärzte|Westerland
1988|Die Toten Hosen|Hier kommt Alex
1988|Rainhard Fendrich|Macho Macho
1988|Herbert Grönemeyer|Was soll das
1988|Roland Kaiser|Ich glaub es geht schon wieder los
1989|Westernhagen|Sexy
1989|Rainhard Fendrich|I Am from Austria
1989|Nena|Wunder gescheh'n
1989|Frank Zander|Hier kommt Kurt
1990|Matthias Reim|Verdammt, ich lieb' dich
1990|Pur|Lena
1990|Torfrock|Beinhart
1991|Die Prinzen|Millionär
1991|Die Prinzen|Gabi und Klaus
1991|Hape Kerkeling|Das ganze Leben ist ein Quiz
1991|Matthias Reim|Ich hab' mich so auf dich gefreut
1992|Die Prinzen|Küssen verboten
1992|Hubert von Goisern|Koa Hiatamadl
1992|Wolfgang Petry|Verlieben, verloren, vergessen, verzeih'n
1993|Die Ärzte|Schrei nach Liebe
1993|Die Prinzen|Alles nur geklaut
1993|Die Toten Hosen|Alles aus Liebe
1993|Die Ärzte|Mach die Augen zu
1993|Herbert Grönemeyer|Land unter
1993|Helge Schneider|Katzeklo
1994|Lucilectric|Mädchen
1994|Selig|Ohne Dich
1994|K2|Der Berg ruft
1995|Pur|Abenteuerland
1995|Blümchen|Herz an Herz
1995|Die Ärzte|Schunder-Song
1995|Rammstein|Du riechst so gut
1995|Die Doofen|Mief
1995|Andrea Berg|Die Gefühle haben Schweigepflicht
1996|Die Toten Hosen|Zehn kleine Jägermeister
1996|Blümchen|Boomerang
1996|Die Toten Hosen|Bonnie & Clyde
1997|Rammstein|Engel
1997|Rammstein|Du hast
1997|Wolfgang Petry|Weiß der Geier
1997|Puhdys|Hey, wir woll'n die Eisbär'n sehn!
1997|Blümchen|Nur geträumt
1998|Die Ärzte|Männer sind Schweine
1998|Falco|Out of the Dark
1998|Oli.P|Flugzeuge im Bauch
1998|Joachim Witt|Die Flut
1998|Guildo Horn|Guildo hat euch lieb
1998|Xavier Naidoo|20.000 Meilen
1998|Echt|Wir haben's getan
1999|Echt|Du trägst keine Liebe in dir
1999|Stefan Raab|Maschen-Draht-Zaun
1999|Echt|Weinst du
1999|Xavier Naidoo|Sie sieht mich nicht
1999|Die 3. Generation|Leb!
1999|Mickie Krause|Zehn nackte Friseusen
2000|DJ Ötzi|Anton aus Tirol
2000|Stefan Raab|Wadde hadde dudde da?
2000|Die Ärzte|Wie es geht
2000|Die Ärzte|Manchmal haben Frauen...
2000|Ayman|Mein Stern
2000|Laith Al-Deen|Bilder von dir
2000|DJ Ötzi|Hey Baby
2000|Olaf Henning|Cowboy und Indianer
2000|Brings|Superjeilezick
2001|Rammstein|Sonne
2001|Seeed|Dickes B
2001|Andrea Berg|Du hast mich tausendmal belogen
2001|Rammstein|Mutter
2001|Rammstein|Ich will
2001|Die Prinzen|Deutschland
2001|Stefan Raab|Wir kiffen!
2001|Seeed|Dancehall Caballeros
2002|Herbert Grönemeyer|Mensch
2002|Sportfreunde Stiller|Ein Kompliment
2002|Wir sind Helden|Guten Tag
2002|Herbert Grönemeyer|Der Weg
2002|Ben|Engel
2002|Stefan Raab|Gebt das Hanf frei!
2003|Höhner|Viva Colonia
2003|Buddy|Ab in den Süden
2003|Die Ärzte|Unrockbar
2003|Yvonne Catterfeld|Für dich
2003|Wir sind Helden|Denkmal
2003|Wir sind Helden|Müssen nur wollen
2003|Wolfsheim|Kein Zurück
2003|Xavier Naidoo|Ich kenne nichts
2003|Christina Stürmer|Ich lebe
2003|DJ Ötzi|Burger Dance
2003|Die Ärzte|Deine Schuld
2004|Juli|Perfekte Welle
2004|Silbermond|Symphonie
2004|Söhne Mannheims|Und wenn ein Lied
2004|Juli|Geile Zeit
2004|Silbermond|Durch die Nacht
2004|Rammstein|Amerika
2004|Rammstein|Mein Teil
2004|Rosenstolz|Liebe ist alles
2004|Annett Louisan|Das Spiel
2004|Oomph!|Augen auf!
2004|MIA.|Hungriges Herz
2004|De Randfichten|Lebt denn dr alte Holzmichl noch
2005|Tokio Hotel|Durch den Monsun
2005|Seeed|Ding
2005|Wir sind Helden|Nur ein Wort
2005|Xavier Naidoo|Dieser Weg
2005|Rammstein|Benzin
2005|Tokio Hotel|Schrei
2005|Seeed|Aufstehn!
2006|Silbermond|Das Beste
2006|Sportfreunde Stiller|'54, '74, '90, 2006
2006|MIA.|Tanz der Moleküle
2006|Rosenstolz|Ich bin ich (Wir sind wir)
2006|Herbert Grönemeyer|Zeit, dass sich was dreht
2006|Clueso|Chicago
2006|Juli|Dieses Leben
2006|Jan Delay|Klar
2006|Revolverheld|Freunde bleiben
2007|DJ Ötzi|Ein Stern
2007|Culcha Candela|Hamma!
2007|Ich + Ich|Vom selben Stern
2007|Die Ärzte|Junge
2007|2raumwohnung|36Grad
2007|Ich + Ich|So soll es bleiben
2007|Ich + Ich|Stark
2007|Herbert Grönemeyer|Stück vom Himmel
2007|Höhner|Wenn nicht jetzt, wann dann?
2007|Alex C.|Du hast den schönsten Arsch der Welt
2007|Markus Becker|Das rote Pferd
2007|Michael Wendler|Sie liebt den DJ
2007|Die Ärzte|Lasse redn
2007|LaFee|Heul doch
2008|Peter Fox|Haus am See
2008|Peter Fox|Alles neu
2008|Peter Fox|Schwarz zu blau
2008|Peter Fox|Stadtaffe
2008|Polarkreis 18|Allein allein
2008|Clueso|Gewinner
2008|Rosenstolz|Gib mir Sonne
2008|Tim Toupet|So ein schöner Tag
2008|Alex C.|Doktorspiele
2008|Axel Fischer|Amsterdam
2008|Helene Fischer|Die Hölle morgen früh
2008|Alexander Marcus|Papaya
2008|Udo Lindenberg|Mein Ding
2009|Silbermond|Irgendwas bleibt
2009|Ich + Ich|Pflaster
2009|Silbermond|Krieger des Lichts
2009|Jan Delay|Oh Jonny
2009|Rammstein|Pussy
2009|Culcha Candela|Monsta
2009|Die Atzen|Das geht ab
2009|Helene Fischer|Ich will immer wieder... dieses Fieber spür'n
2009|Die Flippers|Wir sagen danke schön
2009|Höhner|Schenk mir dein Herz
2009|Cassandra Steen|Stadt
2010|Unheilig|Geboren um zu leben
2010|Lena|Satellite
2010|Philipp Poisel|Wie soll ein Mensch das ertragen
2010|Juli|Elektrisches Gefühl
2010|Die Atzen|Disco Pogo
2010|Culcha Candela|Berlin City Girl
2010|Mickie Krause|Schatzi schenk mir ein Foto
2010|Andreas Gabalier|I sing a Liad für di
2010|Revolverheld|Halt dich an mir fest
2011|Tim Bendzko|Nur noch kurz die Welt retten
2011|Frida Gold|Wovon sollen wir träumen
2011|Jupiter Jones|Still
2011|Andreas Bourani|Nur in meinem Kopf
2011|Tim Bendzko|Wenn Worte meine Sprache wären
2011|Herbert Grönemeyer|Schiffsverkehr
2011|Culcha Candela|Von Allein
2011|Kasalla|Pirate
2011|Glasperlenspiel|Echt
2012|Die Toten Hosen|Tage wie diese
2012|Kraftklub|Songs für Liam
2012|Mark Forster|Auf dem Weg
2012|Silbermond|Himmel auf
2012|Die Toten Hosen|Altes Fieber
2012|Seeed|Augenbling
2012|Cat Ballou|Et jitt kei Wood
2012|Pulcino Pio|Das kleine Küken piept
2012|Santiano|Santiano
2012|Mickie Krause|Nur noch Schuhe an
2012|Unheilig|So wie du warst
2013|Helene Fischer|Atemlos durch die Nacht
2013|Adel Tawil|Lieder
2013|Sportfreunde Stiller|Applaus, Applaus
2013|Revolverheld|Ich lass für dich das Licht an
2013|Bosse|Schönste Zeit
2013|Christina Stürmer|Millionen Lichter
2013|Brings|Kölsche Jung
2013|Beatrice Egli|Mein Herz
2013|voXXclub|Rock mi
2013|Mia Julia|Oh Baby
2013|Peter Wackel|Scheiß drauf!
2013|Helene Fischer|Fehlerfrei
2013|Sportfreunde Stiller|New York, Rio, Rosenheim
2014|Andreas Bourani|Auf uns
2014|Mark Forster|Au revoir
2014|Wanda|Bologna
2014|Jan Delay|St. Pauli
2014|Mark Forster|Flash mich
2014|Kraftklub|Schüsse in die Luft
2014|Roland Kaiser|Warum hast du nicht nein gesagt
2014|Querbeat|Nie mehr Fastelovend
2014|Stefan Stürmer|Scheiß auf Schickimicki
2014|Kasalla|Stadt met K
2014|Philipp Dittberner|Wolke 4
2014|Andreas Bourani|Auf anderen Wegen
2014|Andreas Bourani|Hey
2015|Namika|Lieblingsmensch
2015|Sarah Connor|Wie schön du bist
2015|Joris|Herz über Kopf
2015|AnnenMayKantereit|Oft gefragt
2015|Johannes Oerding|Alles brennt
2015|Glasperlenspiel|Geiles Leben
2015|Silbermond|Leichtes Gepäck
2015|Mark Forster|Bauch und Kopf
2015|Andreas Gabalier|Hulapalu
2015|Seiler und Speer|Ham kummst
2015|Stereoact|Die immer lacht
2015|Peter Wackel|Die Nacht von Freitag auf Montag
2015|Mia Julia|Mallorca (Da bin ich daheim)
2015|Wolkenfrei|Wolke 7
2016|Max Giesinger|80 Millionen
2016|Mark Forster|Chöre
2016|AnnenMayKantereit|Pocahontas
2016|Udo Lindenberg|Durch die schweren Zeiten
2016|Wincent Weiss|Musik sein
2016|Tim Bendzko|Keine Maschine
2016|Clueso|Neuanfang
2016|Lorenz Büffel|Johnny Däpp
2016|Max Giesinger|Wenn sie tanzt
2016|Vanessa Mai|Ich sterb für dich
2016|Maite Kelly|Sieben Leben für dich
2016|Kerstin Ott|Scheissmelodie
2016|Mark Forster|Wir sind groß
2017|Helene Fischer|Achterbahn
2017|Wincent Weiss|Feuerwerk
2017|Mark Forster|Sowieso
2017|Adel Tawil|Ist da jemand
2017|Helene Fischer|Herzbeben
2017|Bilderbuch|Bungalow
2017|Tobee|Helikopter 117
2017|Helene Fischer|Nur mit dir
2017|Ingo ohne Flamingo|Saufen - Morgens, mittags, abends
2017|Ben Zucker|Na und?!
2017|Michael Wendler|Egal
2017|LEA|Leiser
2018|Namika|Je ne parle pas français
2018|AnnenMayKantereit|Marie
2018|Max Giesinger|Legenden
2018|Kerstin Ott|Regenbogenfarben
2018|Almklausi|Mama Laudaaa
2018|FiNCH|Abfahrt
2018|LEA|Immer wenn wir uns sehn
2018|Mark Forster|Einmal
2019|Rammstein|Deutschland
2019|Rammstein|Ausländer
2019|Seeed|Ticket
2019|Johannes Oerding|An guten Tagen
2019|Tim Bendzko|Hoch
2019|Mickie Krause|Eine Woche wach
2019|LOTTE|Auf das, was da noch kommt
2020|LEA|Treppenhaus
2020|Mark Forster|Übermorgen
2021|Danger Dan|Das ist alles von der Kunstfreiheit gedeckt
2021|Helene Fischer|Vamos a Marte
2021|Ikke Hüftgold|Bumsbar
2021|Montez|Auf & ab
2022|DJ Robin|Layla
2022|Domiziana|Ohne Benzin
2022|Rammstein|Zeit
2022|Peter Fox|Zukunft Pink
2022|Kraftklub|Ein Song reicht
2022|Julian Sommer|Dicht im Flieger
2022|Mia Julia|Der Zug hat keine Bremse
2022|Tream|Lebenslang
2022|Die Zipfelbuben|Olivia
2022|AYLIVA|Sie weiß
2023|Udo Lindenberg|Komet
2023|Peter Fox|Vergessen wie
2023|Herbert Grönemeyer|Deine Hand
2023|Berq|Rote Flaggen
2023|AYLIVA|Hässlich
2024|Oimara|Wackelkontakt
2024|Isi Glück|Oberteil
2024|Zartmann|Tau mich auf
2024|AYLIVA|Wunder
2025|Abor & Tynna|Baller`,

  rap: `
1979|The Sugarhill Gang|Rapper's Delight
1982|Grandmaster Flash|The Message
1986|Beastie Boys|Fight for Your Right
1986|Run-D.M.C.|Walk This Way
1988|N.W.A.|Straight Outta Compton
1990|MC Hammer|U Can't Touch This
1990|Vanilla Ice|Ice Ice Baby
1991|Naughty by Nature|O.P.P.
1992|House of Pain|Jump Around
1992|Dr. Dre|Nuthin' But a "G" Thang
1992|Sir Mix-A-Lot|Baby Got Back
1992|Kris Kross|Jump
1992|Ice Cube|It Was a Good Day
1992|Die Fantastischen Vier|Die da!?
1993|Wu-Tang Clan|C.R.E.A.M.
1993|Snoop Dogg|Gin and Juice
1993|Cypress Hill|Insane in the Brain
1993|Die Fantastischen Vier|Tag am Meer
1994|Warren G|Regulate
1994|The Notorious B.I.G.|Juicy
1995|Coolio|Gangsta's Paradise
1995|2Pac|California Love
1995|Die Fantastischen Vier|Sie ist weg
1995|Fettes Brot|Nordisch by Nature
1996|Fugees|Killing Me Softly With His Song
1996|Fugees|Ready or Not
1996|Fettes Brot|Jein
1997|The Notorious B.I.G.|Hypnotize
1997|Will Smith|Men in Black
1997|Will Smith|Gettin' Jiggy Wit It
1997|Freundeskreis|A-N-N-A
1997|Sabrina Setlur|Du liebst mich nicht
1997|Thomas D|Rückenwind
1997|Diddy|I'll Be Missing You
1998|Beastie Boys|Intergalactic
1998|JAY-Z|Hard Knock Life
1998|Pras|Ghetto Supastar
1998|Lauryn Hill|Doo Wop (That Thing)
1998|Beginner|Liebes Lied
1998|Die Firma|Die Eine
1998|Fettes Brot|Können diese Augen lügen
1998|Beginner|Hammerhart
1998|Beginner|Füchse
1998|2Pac|Changes
1998|DMX|Ruff Ryders' Anthem
1999|Dr. Dre|Still D.R.E.
1999|Eminem|My Name Is
1999|Dr. Dre|The Next Episode
1999|Die Fantastischen Vier|MfG
1999|Freundeskreis|Mit dir
1999|Freundeskreis|Esperanto
1999|Afrob|Reimemonster
2000|Eminem|The Real Slim Shady
2000|Eminem|Stan
2000|OutKast|Ms. Jackson
2000|Deichkind|Bon Voyage
2001|Missy Elliott|Get Ur Freak On
2001|Afroman|Because I Got High
2001|Fettes Brot|Schwule Mädchen
2001|Samy Deluxe|Weck mich auf
2001|Ja Rule|Always on Time
2001|Busta Rhymes|Break Ya Neck
2002|Eminem|Lose Yourself
2002|Nelly|Hot in Herre
2002|Eminem|Without Me
2002|Nelly|Dilemma
2002|Kool Savas|Der beste Tag meines Lebens
2002|Massive Töne|Cruisen
2002|Eminem|'Till I Collapse
2002|Snoop Dogg|Beautiful
2003|OutKast|Hey Ya!
2003|50 Cent|In da Club
2003|50 Cent|P.I.M.P.
2003|OutKast|Roses
2003|JAY-Z|99 Problems
2003|Eko Fresh|Ich bin jung und brauche das Geld
2003|Lumidee|Never Leave You
2004|Eminem|Just Lose It
2004|Snoop Dogg|Drop It Like It's Hot
2004|Sido|Mein Block
2004|Sido|Fuffies im Club
2004|Die Fantastischen Vier|Troy
2004|Eminem|Mockingbird
2005|Kanye West|Gold Digger
2005|50 Cent|Candy Shop
2005|Fettes Brot|Emanuela
2005|Fettes Brot|An Tagen wie diesen
2005|Fler|NDW 2005
2005|Chamillionaire|Ridin'
2006|Deichkind|Remmidemmi (Yippie Yippie Yeah)
2006|Bushido|Sonnenbank Flavour
2006|Bushido|Von der Skyline zum Bordstein zurück
2006|Sido|Straßenjunge
2007|Kanye West|Stronger
2007|Soulja Boy|Crank That
2007|Flo Rida|Low
2007|M.I.A.|Paper Planes
2007|Die Fantastischen Vier|Einfach sein
2007|Azad|Prison Break Anthem
2007|Die Fantastischen Vier|Ernten was wir säen
2008|Kid Cudi|Day 'n' Nite
2008|Kanye West|Heartless
2008|Fettes Brot|Bettina, zieh dir bitte etwas an
2008|Deichkind|Arbeit nervt
2008|Sido|Halt dein Maul
2008|Bushido|Für immer jung
2008|T.I.|Live Your Life
2008|Lil Wayne|Lollipop
2009|JAY-Z|Empire State of Mind
2009|Flo Rida|Right Round
2009|Sido|Hey du!
2010|Eminem|Love the Way You Lie
2010|B.o.B|Airplanes
2010|Kanye West|Runaway
2010|Wiz Khalifa|Black and Yellow
2010|Eminem|Not Afraid
2010|Die Fantastischen Vier|Gebt uns ruhig die Schuld
2010|Sido|Der Himmel soll warten
2010|Bushido|Alles wird gut
2010|Bushido|Zeiten ändern dich
2010|Marteria|Verstrahlt
2010|Kanye West|POWER
2011|Flo Rida|Good Feeling
2011|Casper|So perfekt
2011|Cro|Easy
2011|K.I.Z|Urlaub fürs Gehirn
2011|Casper|Auf und davon
2011|Kool Savas|Aura
2011|Macklemore|Can't Hold Us
2011|Snoop Dogg|Young, Wild & Free
2011|Gym Class Heroes|Stereo Hearts
2012|Macklemore & Ryan Lewis|Thrift Shop
2012|Flo Rida|Whistle
2012|Kendrick Lamar|Swimming Pools (Drank)
2012|Deichkind|Leider geil
2012|Sido|Bilder im Kopf
2012|Marteria|Lila Wolken
2012|Cro|Du
2012|XAVAS|Schau nicht mehr zurück
2012|Max Herre|Wolke 7
2012|Haftbefehl|Chabos wissen wer der Babo ist
2012|Cro|Einmal um die Welt
2012|Deichkind|Bück dich hoch
2013|Eminem|The Monster
2013|Eminem|Rap God
2013|Drake|Hold On, We're Going Home
2013|Alligatoah|Willst du
2013|Sido|Einer dieser Steine
2013|Casper|Hinterland
2013|Cro|Whatever
2013|Sido|Liebe
2013|K.I.Z|Ein Affe und ein Pferd
2013|Casper|Im Ascheregen
2014|Iggy Azalea|Fancy
2014|Nicki Minaj|Anaconda
2014|Fetty Wap|Trap Queen
2014|Cro|Traum
2014|Marteria|Kids (2 Finger an den Kopf)
2014|Haftbefehl|Lass die Affen aus'm Zoo
2014|Cro|Bad Chick
2014|Kontra K|Wölfe
2014|Marteria|OMG!
2014|J. Cole|No Role Modelz
2015|Drake|Hotline Bling
2015|Wiz Khalifa|See You Again
2015|Kendrick Lamar|Alright
2015|G-Eazy|Me, Myself & I
2015|K.I.Z|Hurra die Welt geht unter
2015|Sido|Astronaut
2015|Deichkind|So'ne Musik
2015|Alligatoah|Du bist schön
2015|Kontra K|Erfolg ist kein Glück
2015|KC Rebell|Bist du real
2015|K.I.Z|Boom Boom Boom
2015|Die Orsons|Schwung in die Kiste
2016|Drake|One Dance
2016|Beginner|Ahnma
2016|Bonez MC|Palmen aus Plastik
2016|Bonez MC|Ohne mein Team
2016|Bonez MC|Mörder
2016|Bonez MC|An ihnen vorbei
2016|257ers|Holz
2016|Miami Yacine|Kokaina
2016|257ers|Holland
2016|Travis Scott|goosebumps
2016|Migos|Bad and Boujee
2017|Kendrick Lamar|HUMBLE.
2017|Post Malone|rockstar
2017|Lil Uzi Vert|XO Tour Llif3
2017|French Montana|Unforgettable
2017|Bausa|Was du Liebe nennst
2017|Cro|Unendlichkeit
2017|SXTN|Von Party zu Party
2017|SXTN|Bongzimmer
2017|Nimo|Heute mit mir
2017|RAF Camora|Andere Liga
2017|RAF Camora|Primo
2017|Kay One|Senorita
2017|Trettmann|Knöcheltief
2018|Drake|God's Plan
2018|Childish Gambino|This Is America
2018|Travis Scott|SICKO MODE
2018|Drake|In My Feelings
2018|Cardi B|I Like It
2018|Juice WRLD|Lucid Dreams
2018|Olexesh|Magisch
2018|Capital Bra|One Night Stand
2018|Capital Bra|Neymar
2018|Bonez MC|500 PS
2018|Mero|Baller los
2018|Bonez MC|Kokain
2018|Summer Cem|Tamam Tamam
2018|RIN|Dior 2001
2018|Summer Cem|Casanova
2018|Die Fantastischen Vier|Zusammen
2018|KitschKrieg|Standard
2018|Bonez MC|Nummer unterdrückt
2018|Samra|Cataleya
2018|Bonez MC|Risiko
2018|Capital Bra|Berlin lebt
2018|Capital Bra|5 Songs in einer Nacht
2018|Luciano|Meer
2018|Capital Bra|Benzema
2018|Loredana|Sonnenbrille
2018|Loredana|Bonnie & Clyde
2018|XXXTENTACION|SAD!
2019|Roddy Ricch|The Box
2019|Arizona Zervas|ROXANNE
2019|Apache 207|Roller
2019|Capital Bra|Cherry Lady
2019|Juju|Vermissen
2019|Sido|Tausend Tattoos
2019|Shirin David|Gib ihm
2019|Samra|Wieder Lila
2019|KUMMER|9010
2019|Capital Bra|Tilidin
2019|Apache 207|200 km/h
2019|Kontra K|Letzte Träne
2019|Apache 207|Kein Problem
2019|Mero|Wolke 10
2019|Sido|Leben vor dem Tod
2019|Shindy|Affalterbach
2019|Apache 207|Wieso tust du dir das an?
2019|Capital Bra|Prinzessa
2019|Mero|Olabilir
2019|Lil Tecca|Ransom
2020|Cardi B|WAP
2020|24kGoldn|Mood
2020|Megan Thee Stallion|Savage
2020|Apache 207|Bläulich
2020|Apache 207|Fame
2020|Pashanim|Airwaves
2020|Juju|Kein Wort
2020|Bonez MC|Roadrunner
2020|Shirin David|90-60-111
2020|Bonez MC|Big Body Benz
2020|Pop Smoke|What You Know Bout Love
2021|Lil Nas X|INDUSTRY BABY
2021|KUMMER|Der letzte Song (Alles wird gut)
2021|Shirin David|Ich darf das
2021|Pashanim|Sommergewitter
2021|RAF Camora|Blaues Licht
2021|Shirin David|Lieben wir
2021|Apache 207|Angst
2021|Apache 207|Vodka
2021|Katja Krasavice|Highway
2022|Metro Boomin|Creepin'
2022|Nina Chuba|Wildberry Lillet
2022|Luciano|Bamba
2022|Miksu / Macloud|Nachts wach
2022|Miksu / Macloud|Sehnsucht
2022|Ski Aggu|Party Sahne
2022|t-low|We Made It
2022|Central Cee|Doja
2023|Doja Cat|Paint the Town Red
2023|Jack Harlow|Lovin On Me
2023|Ski Aggu|Friesenjung
2023|Nina Chuba|Mangos mit Chili
2023|Shirin David|Lächel doch mal
2023|Pashanim|Ms. Jackson
2023|Apache 207|Breaking Your Heart
2023|Apache 207|Neunzig
2023|Ski Aggu|Mietfrei
2023|Travis Scott|FE!N
2023|Dave|Sprinter
2024|Kendrick Lamar|Not Like Us
2024|Kendrick Lamar|luther
2024|Tommy Richman|MILLION DOLLAR BABY
2024|Eminem|Houdini
2024|Shirin David|Bauch Beine Po
2025|Doechii|Anxiety`,
};

const SONGS = Object.entries(SONG_LISTS).flatMap(([list, text]) =>
  text.trim().split('\n').map((line) => {
    const [year, artist, title] = line.split('|');
    return { id: `${artist}|${title}`, year: Number(year), artist, title, list };
  }));
