"use strict";
/* ===== ENGLISH ZONE: contenido por grado =====
   Cada unidad: # grado|título en inglés|título en español
   w: palabra,español,dibujo,frase (la frase se usa para ordenar palabras)
   g: frase con ___ = correcta/otra/otra      r: lectura      q: pregunta = correcta/otra/otra
   El profesor puede pedir cambios aquí: basta con editar estas líneas. */
const UNIDADES=`
# 1|Hello! Colors|¡Hola! Los colores
w:red,rojo,🔴,The apple is red;blue,azul,🔵,The ball is blue;yellow,amarillo,🟡,The sun is yellow;green,verde,🟢,The tree is green;orange,naranja,🟠,The fish is orange;purple,morado,🟣,My bag is purple;white,blanco,⚪,The cat is white;black,negro,⚫,The dog is black
g:Hello! My name ___ Ana.=is/are/am;I ___ six years old.=am/is/are;The sun is ___.=yellow/blue/black;___ morning, teacher!=Good/Bad/Big;What ___ is it? It is red.=color/name/day
r:Hello! I am Leo. I have a red ball and a blue bike. My cat is black and white.
q:What is the boy's name?=Leo/Ana/Max;What color is the ball?=red/blue/green;What color is the bike?=blue/red/white
# 1|My family|Mi familia
w:mother,mamá,👩,This is my mother;father,papá,👨,My father is tall;baby,bebé,👶,The baby is happy;sister,hermana,👧,My sister is Ana;brother,hermano,👦,My brother is six;grandmother,abuela,👵,I love my grandmother;grandfather,abuelo,👴,My grandfather is funny;house,casa,🏠,This is my house
g:This ___ my mother.=is/are/am;I have ___ brothers.=two/a/an;She is my ___.=sister/brother/father;He is my ___.=father/mother/sister;I ___ my family.=love/loves/loving
r:This is my family. My mother is Rosa. My father is Juan. I have one baby brother. We are happy.
q:Who is Rosa?=the mother/the sister/the baby;How many brothers are there?=one/two/three;How is the family?=happy/sad/angry
# 1|Animals and numbers|Animales y números
w:dog,perro,🐶,I have one dog;cat,gato,🐱,I see two cats;bird,pájaro,🐦,The bird can fly;fish,pez,🐟,The fish can swim;cow,vaca,🐮,The cow is big;duck,pato,🦆,I see three ducks;rabbit,conejo,🐰,The rabbit can jump;horse,caballo,🐴,The horse can run
g:The bird ___ fly.=can/is/has;I see three ___.=ducks/duck/ducking;The cow is ___.=big/two/fly;Two and two is ___.=four/five/three;A fish can ___.=swim/run/fly
r:I am on a farm. I see one horse, two cows and five ducks. The rabbit is small. It can jump!
q:How many cows are there?=two/one/five;How is the rabbit?=small/big/blue;What can the rabbit do?=jump/fly/read
# 2|My school|Mi colegio
w:book,libro,📖,Open your book please;pencil,lápiz,✏️,This is my pencil;backpack,maleta,🎒,My backpack is new;teacher,profesora,👩‍🏫,The teacher is nice;scissors,tijeras,✂️,The scissors are red;ruler,regla,📏,I have a long ruler;crayon,crayola,🖍️,The crayon is green;bus,bus,🚌,The school bus is yellow
g:Open ___ book, please.=your/you/yours;This is ___ eraser.=an/a/two;There ___ ten desks.=are/is/am;The pencil is ___ the table.=on/at/of;Sit ___, please.=down/up/in
r:My classroom is big. There are twenty chairs and one board. My backpack is under the table. My teacher is Miss Luz.
q:How many boards are there?=one/twenty/ten;Where is the backpack?=under the table/on the chair/in the bus;Who is Miss Luz?=the teacher/the student/the driver
# 2|My body|Mi cuerpo
w:hand,mano,✋,Wash your hands now;eye,ojo,👁️,I have brown eyes;ear,oreja,👂,A rabbit has long ears;nose,nariz,👃,Touch your nose please;mouth,boca,👄,Open your mouth please;foot,pie,🦶,My foot is small;tooth,diente,🦷,I brush my teeth;hair,cabello,💇,Her hair is black
g:I have two ___.=hands/hand/handes;She ___ long hair.=has/have/is;I see with my ___.=eyes/ears/feet;I ___ my teeth every day.=brush/brushes/brushing;He has one ___.=nose/noses/eyes
r:Look at my monster! It has three eyes, one big nose and four hands. Its hair is green. It is funny!
q:How many eyes does it have?=three/four/one;What color is its hair?=green/red/black;How is the monster?=funny/sad/old
# 2|Yummy food|Comida deliciosa
w:apple,manzana,🍎,I eat an apple;banana,banano,🍌,The banana is yellow;bread,pan,🍞,I like bread and cheese;milk,leche,🥛,I drink milk every day;egg,huevo,🥚,She eats an egg;cheese,queso,🧀,The mouse likes cheese;carrot,zanahoria,🥕,The rabbit eats a carrot;water,agua,💧,Drink water every day
g:I ___ apples.=like/likes/liking;I don't ___ milk.=like/likes/am;Do you like cheese? Yes, I ___.=do/am/is;I want ___ egg.=an/a/two;She ___ bananas.=likes/like/liking
r:For breakfast, Tomás eats bread with cheese and drinks milk. He likes bananas, but he doesn't like eggs.
q:What does Tomás drink?=milk/water/juice;What fruit does he like?=bananas/apples/oranges;What doesn't he like?=eggs/bread/cheese
# 3|My house|Mi casa
w:kitchen,cocina,🍳,I cook in the kitchen;bedroom,habitación,🛏️,My bed is in the bedroom;bathroom,baño,🛁,She is in the bathroom;door,puerta,🚪,Close the door please;window,ventana,🪟,Open the window please;chair,silla,🪑,There is a chair here;lamp,lámpara,💡,The lamp is next to the bed;garden,jardín,🌷,We play in the garden
g:There ___ a lamp in my room.=is/are/am;There ___ two chairs.=are/is/be;The cat is ___ the bed.=under/under of/to;I sleep in the ___.=bedroom/kitchen/garden;___ is the dog? In the garden.=Where/What/Who
r:My house is small. There are two bedrooms, a kitchen and a bathroom. My favorite place is the garden because I play there with my dog.
q:How many bedrooms are there?=two/three/one;What is the favorite place?=the garden/the kitchen/the bedroom;Who plays in the garden?=the child and the dog/the teacher/the cat
# 3|Clothes and weather|Ropa y clima
w:shirt,camisa,👕,He is wearing a blue shirt;shoes,zapatos,👟,My shoes are new;hat,sombrero,🎩,She has a big hat;jacket,chaqueta,🧥,I need a warm jacket;umbrella,sombrilla,☂️,Take your umbrella today;sunny,soleado,☀️,It is sunny today;rainy,lluvioso,🌧️,It is rainy in April;cold,frío,🥶,It is cold in Bogotá
g:It is raining. Take your ___.=umbrella/hat/shirt;She is ___ a red dress.=wearing/wear/wears;It ___ sunny today.=is/are/has;My shoes ___ black.=are/is/am;What is the ___ like? It's cold.=weather/clothes/day
r:Today it is cold and rainy in Bogotá. Sara is wearing a jacket, a hat and black boots. She has a yellow umbrella.
q:How is the weather?=cold and rainy/hot and sunny/windy;What color is the umbrella?=yellow/black/red;Where is Sara?=in Bogotá/in Cali/in Leticia
# 3|My day|Mi día
w:wake up,despertarse,⏰,I wake up at six;breakfast,desayuno,🥣,I have breakfast with my mom;go to school,ir al colegio,🏫,We go to school by bus;lunch,almuerzo,🍲,We have lunch at noon;homework,tarea,📝,I do my homework at home;play,jugar,⚽,They play after school;shower,ducha,🚿,I take a shower every morning;sleep,dormir,😴,I sleep for nine hours
g:I ___ up at six o'clock.=wake/wakes/waking;She ___ breakfast at seven.=has/have/having;What ___ is it? It is five o'clock.=time/day/hour;We go ___ school by bus.=to/in/of;I do my homework in the ___.=afternoon/breakfast/shower
r:Nico wakes up at five thirty. He takes a shower and has breakfast. He goes to school at six fifteen. In the afternoon he does his homework and plays soccer.
q:What time does Nico wake up?=at 5:30/at 6:15/at 7:00;What does he do after the shower?=has breakfast/plays soccer/sleeps;When does he play soccer?=in the afternoon/in the morning/at night
# 4|Jobs in my community|Oficios de mi comunidad
w:doctor,doctora,👩‍⚕️,The doctor helps sick people;farmer,campesino,👩‍🌾,The farmer grows potatoes;firefighter,bombero,👨‍🚒,The firefighter is very brave;cook,cocinero,👨‍🍳,The cook works in a restaurant;police officer,policía,👮,The police officer helps people;driver,conductor,🚕,The driver stops the taxi;artist,artista,👩‍🎨,The artist paints a picture;pilot,piloto,👨‍✈️,The pilot flies a plane
g:A farmer ___ food.=grows/grow/growing;My mother is ___ artist.=an/a/the one;Where ___ he work?=does/do/is;Pilots ___ planes.=fly/flies/flying;She ___ in a hospital.=works/work/working
r:My aunt Clara is a farmer in Boyacá. She gets up at four in the morning. She grows potatoes and onions. On Saturdays she sells them at the market.
q:What is Clara's job?=farmer/cook/doctor;What does she grow?=potatoes and onions/apples/flowers;When does she go to the market?=on Saturdays/on Mondays/every day
# 4|Places in town|Lugares del barrio
w:park,parque,🏞️,We play in the park;hospital,hospital,🏥,The hospital is near my house;library,biblioteca,📚,I read in the library;store,tienda,🏪,The store is on the corner;church,iglesia,⛪,The church is very old;museum,museo,🏛️,We visit the museum today;street,calle,🛣️,Look before you cross the street;bank,banco,🏦,The bank opens at nine
g:The library is next ___ the park.=to/of/at;Turn ___ at the corner.=left/down/under;You can read books in the ___.=library/bank/street;Is there a hospital here? Yes, there ___.=is/are/does;Go straight and ___ the street.=cross/crosses/crossing
r:To go to the library, go straight for two blocks. Turn right at the store. The library is between the bank and the museum. It opens at eight.
q:Where do you turn right?=at the store/at the bank/at the park;What is the library between?=the bank and the museum/two parks/the store and the church;What time does it open?=at eight/at nine/at two
# 4|Wild animals of Colombia|Animales silvestres de Colombia
w:monkey,mono,🐒,The monkey lives in trees;butterfly,mariposa,🦋,The butterfly has beautiful colors;turtle,tortuga,🐢,The turtle is slow;snake,serpiente,🐍,The snake has no legs;parrot,loro,🦜,The parrot can talk;bear,oso,🐻,The bear likes to eat fruit;frog,rana,🐸,The frog lives near the river;whale,ballena,🐋,The whale is bigger than the bear
g:The whale is ___ than the dog.=bigger/big/biggest;Monkeys ___ in the forest.=live/lives/living;A snake doesn't ___ legs.=have/has/having;Frogs can ___ very high.=jump/jumps/jumping;The turtle is ___ than the rabbit.=slower/slow/slowest
r:The spectacled bear lives in the mountains of Colombia. It has white marks around its eyes. It eats plants and fruit. People must protect its forest.
q:Where does the bear live?=in the mountains/in the sea/in the desert;What does it eat?=plants and fruit/only fish/bread;What must people do?=protect the forest/cut the trees/feed it candy
# 5|My health|Mi salud
w:headache,dolor de cabeza,🤕,I have a headache today;fever,fiebre,🤒,The boy has a fever;cough,tos,😷,She has a bad cough;medicine,medicina,💊,Take your medicine after lunch;vegetables,verduras,🥦,You should eat more vegetables;exercise,ejercicio,🏃,Exercise is good for you;rest,descansar,🛌,You should rest at home;soap,jabón,🧼,Wash your hands with soap
g:She ___ a fever.=has/have/having;You should ___ water.=drink/drinks/drinking;You ___ eat too much candy.=shouldn't/don't can/not;What's the matter? My head ___.=hurts/hurt/hurting;I brush my teeth ___ times a day.=three/third/tree
r:Camilo has a cough and a fever. The doctor says he should rest, drink water and take his medicine. He shouldn't play outside today. Tomorrow he will feel better.
q:What is the matter with Camilo?=He has a cough and a fever/He has a headache/He broke his arm;What should he do?=rest/play outside/eat candy;What shouldn't he do today?=play outside/drink water/rest
# 5|Free time and sports|Tiempo libre y deportes
w:soccer,fútbol,⚽,We play soccer on Fridays;swimming,natación,🏊,Swimming is my favorite sport;bike,bicicleta,🚲,I ride my bike every Sunday;music,música,🎵,He listens to music at night;dance,bailar,💃,They dance at the party;draw,dibujar,🎨,I draw animals in my notebook;kite,cometa,🪁,We fly a kite in August;skate,patinar,⛸️,My sister can skate very well
g:I like ___ my bike.=riding/ride to/rides;He ___ soccer every Friday.=plays/play/playing;They are ___ now.=dancing/dance/dances;How ___ do you swim? Once a week.=often/many/much;I ___ watch TV. I read every night.=never/always not/ever
r:On Sundays Bogotá closes some streets to cars for the ciclovía. Valeria always rides her bike there with her father. Sometimes they stop and drink orange juice. They never get bored.
q:When is the ciclovía?=on Sundays/on Fridays/every night;Who goes with Valeria?=her father/her teacher/her cousin;What do they sometimes drink?=orange juice/coffee/milk
# 5|Our planet|Nuestro planeta
w:earth,tierra,🌎,We live on planet Earth;tree,árbol,🌳,We are planting a tree;river,río,🌊,The river is very clean;recycle,reciclar,♻️,We recycle paper and glass;trash,basura,🗑️,Put the trash in the bin;bottle,botella,🍾,Use the bottle again;plant,planta,🌱,A plant needs light and water;mountain,montaña,⛰️,The mountain is taller than the hill
g:We ___ recycle paper.=should/shoulds/are;Don't ___ trash in the river.=throw/throws/throwing;Plants ___ water and light.=need/needs/needing;Turn ___ the lights when you leave.=off/on/in;This river is ___ than that one.=cleaner/clean/cleanest
r:Our class has an eco club. On Mondays we collect paper and bottles. On Wednesdays we water the plants. Last month we planted ten trees near the school. The air is cleaner now.
q:What do they collect on Mondays?=paper and bottles/plants/food;How many trees did they plant?=ten/two/twenty;How is the air now?=cleaner/colder/dirtier
# 6|Me and the world|El mundo y yo
w:country,país,🗺️,Colombia is a beautiful country;flag,bandera,🚩,Our flag has three colors;language,idioma,🗣️,She speaks two languages at home;friend,amigo,🤝,My best friend lives in Cali;city,ciudad,🏙️,Bogotá is a very big city;birthday,cumpleaños,🎂,My birthday is in October;letter,carta,✉️,He wrote a letter to his friend;airplane,avión,✈️,The airplane leaves at ten
g:Where are you ___? I'm from Colombia.=from/of/in;She ___ speak French.=doesn't/don't/isn't;___ old are you?=How/What/Which;They ___ from Brazil.=are/is/be;My birthday is ___ May.=in/on/at
r:Hi, I'm Aiko. I'm twelve years old and I'm from Japan. I speak Japanese and English. I live in a small city with my parents and my grandmother. I'd like to have a friend in Colombia. Write to me soon!
q:How many languages does Aiko speak?=two/one/three;Who does she live with?=her parents and grandmother/her friends/her cousins;Why is she writing?=to make a friend/to buy a ticket/to find a job
# 6|Routines and technology|Rutinas y tecnología
w:phone,celular,📱,I leave my phone at home;computer,computador,💻,She uses the computer for homework;headphones,audífonos,🎧,These headphones are not mine;video game,videojuego,🎮,He plays a video game after dinner;camera,cámara,📷,The camera takes good pictures;message,mensaje,💬,I send a message to my mom;television,televisor,📺,We watch television on weekends;battery,batería,🔋,The battery is very low
g:I usually ___ my homework first.=do/does/doing;She ___ watching a video right now.=is/are/does;How ___ time do you spend online?=much/many/long;We don't ___ phones in class.=use/uses/using;He always ___ off his computer.=turns/turn/turning
r:Mateo uses his phone for two hours a day. He sends messages and listens to music. He never uses it at dinner because his family talks at the table. Right now he is studying, so the phone is in a drawer.
q:How long does Mateo use his phone?=two hours a day/two hours a week/all day;Why doesn't he use it at dinner?=His family talks/The battery is low/He is sleeping;What is he doing now?=studying/eating/playing
# 6|Last weekend|El fin de semana pasado
w:beach,playa,🏖️,We went to the beach;movie,película,🎬,I watched a movie with friends;party,fiesta,🎉,The party was really fun;visit,visitar,🧳,We visited my grandparents on Sunday;photo,foto,📸,She took a photo of the sunset;ticket,boleto,🎟️,He bought a ticket online;mountain trip,paseo a la montaña,🏔️,The mountain trip was long;tired,cansado,🥱,I was tired after the game
g:Yesterday I ___ a movie.=watched/watch/watching;We ___ to the beach last month.=went/go/goed;Did you ___ the party?=enjoy/enjoyed/enjoying;She ___ at home on Sunday.=was/were/is;They ___ buy tickets.=didn't/don't did/weren't
r:Last Saturday Laura visited Guatavita with her family. They walked around the lake and took many photos. At noon they ate trout and potatoes. It rained in the afternoon, but they had a great time.
q:When did Laura go?=last Saturday/last Sunday/yesterday;What did they eat?=trout and potatoes/chicken and rice/soup;What happened in the afternoon?=It rained/They swam/They got lost
# 7|Cooking and eating|Cocinar y comer
w:recipe,receta,📋,This recipe is easy to follow;knife,cuchillo,🔪,Be careful with the knife;corn,maíz,🌽,We need some corn for arepas;potato,papa,🥔,Peel the potato and cut it;salt,sal,🧂,There is too much salt;butter,mantequilla,🧈,Add a little butter first;bowl,tazón,🥣,Mix everything in a bowl;hungry,con hambre,😋,I am hungry after school
g:There isn't ___ milk.=any/some/many;How ___ eggs do we need?=many/much/any;First, ___ the potatoes.=wash/washes/washing;I'd like ___ water, please.=some/a/many;There are too ___ onions.=many/much/any
r:Ajiaco is a soup from Bogotá. It has chicken, corn and three kinds of potatoes. The cook adds a herb called guascas, which gives it a special flavor. People usually eat it with capers, cream and avocado.
q:Where is ajiaco from?=Bogotá/Cartagena/Pasto;How many kinds of potatoes does it have?=three/two/one;What gives it a special flavor?=guascas/sugar/cheese
# 7|Traveling|Viajes
w:train,tren,🚆,The train is faster than the bus;ship,barco,🚢,The ship is the slowest option;map,mapa,🗺️,Look at the map first;suitcase,maleta de viaje,🧳,My suitcase is heavier than yours;hotel,hotel,🏨,The hotel is near the station;passport,pasaporte,🛂,Do not forget your passport;bridge,puente,🌉,We crossed a very old bridge;desert,desierto,🏜️,The desert is hot and dry
g:The plane is ___ than the bus.=faster/fast/more fast;This is the ___ hotel in town.=cheapest/cheaper/most cheap;A ship is ___ comfortable than a canoe.=more/most/much;This beach is as beautiful ___ that one.=as/than/like;It is the ___ expensive ticket.=most/more/much
r:There are two ways to go from Bogotá to Santa Marta. The plane takes about an hour and a half, but the ticket is more expensive. The bus is cheaper, but the trip takes most of a day. Daniela has a small budget and plenty of time.
q:Which option is faster?=the plane/the bus/the train;Why is the bus attractive?=It is cheaper/It is faster/It is newer;What will Daniela probably choose?=the bus/the plane/a ship
# 7|Life stories|Historias de vida
w:writer,escritora,✍️,The writer published ten books;scientist,científico,🔬,The scientist worked all night;singer,cantante,🎤,The singer started very young;prize,premio,🏆,She won an important prize;born,nacido,👶,He was born in Aracataca;travel,viajar,🌍,They traveled around the world;painter,pintor,🖌️,The painter was born in Medellín;dream,sueño,💭,Her dream came true
g:He ___ born in 1927.=was/is/were;She ___ three novels.=wrote/write/writed;When ___ he win the prize?=did/was/does;They ___ living in Paris at that time.=were/was/did;He moved to Mexico ___ 1961.=in/on/at
r:Gabriel García Márquez was born in Aracataca in 1927. He studied law, but he preferred journalism. In 1967 he published One Hundred Years of Solitude. In 1982 he won the Nobel Prize in Literature. He died in Mexico City in 2014.
q:What did he study?=law/medicine/music;When did he win the Nobel Prize?=in 1982/in 1967/in 2014;Where did he die?=in Mexico City/in Aracataca/in Bogotá
# 8|Healthy habits|Hábitos saludables
w:habit,hábito,🔁,Reading is a good habit;stress,estrés,😣,Exercise can reduce stress;sugar,azúcar,🍬,You should eat less sugar;diet,alimentación,🥗,A balanced diet gives you energy;advice,consejo,🧭,Thank you for your advice;avoid,evitar,🚫,Try to avoid fast food;sleep well,dormir bien,😴,Teenagers need to sleep well;strong,fuerte,💪,Swimming makes your body strong
g:You ___ sleep at least eight hours.=should/shouldn't/must to;You ___ smoke. It's dangerous.=mustn't/must/don't have;If you are tired, ___ a break.=take/takes/taking;She has ___ a headache since Monday.=had/have/has;I feel ___ than yesterday.=better/good/best
r:Many teenagers go to bed late because they use their phones at night. Experts recommend turning off screens one hour before sleeping. A dark, quiet room also helps. When students rest well, they pay more attention in class and feel less stressed.
q:Why do many teenagers sleep late?=They use their phones/They do sports/They eat dinner;What do experts recommend?=turning off screens/studying in bed/drinking coffee;What is one benefit of resting well?=more attention in class/more homework/longer messages
# 8|Safe on the internet|Seguros en internet
w:password,contraseña,🔑,Never share your password;screen,pantalla,🖥️,The screen is broken;download,descargar,⬇️,I downloaded the file this morning;link,enlace,🔗,Do not open that strange link;stranger,desconocido,🕵️,Do not talk to a stranger online;privacy,privacidad,🔒,Privacy is important for everyone;fake,falso,🎭,That news story is fake;report,denunciar,🚨,You can report a rude comment
g:You should never ___ your password.=share/sharing/shares;I have ___ changed my password.=already/yet/ever;If someone bothers you, ___ an adult.=tell/tells/telling;The file was ___ yesterday.=downloaded/download/downloading;Have you ___ seen a fake profile?=ever/never/yet
r:Juliana received a message: "You won a new phone! Click here and write your password." She didn't recognize the sender, and there were many spelling mistakes. She didn't open the link. Instead, she showed the message to her teacher and reported it.
q:What did the message promise?=a new phone/a trip/money;What made the message look suspicious?=spelling mistakes and an unknown sender/a photo/its color;What did Juliana do?=She reported it/She clicked the link/She sent her password
# 8|The future of the planet|El futuro del planeta
w:climate change,cambio climático,🌡️,Climate change affects every country;solar energy,energía solar,☀️,Solar energy is clean and renewable;pollution,contaminación,🏭,Air pollution is a serious problem;forest,bosque,🌲,The forest will disappear without help;save,ahorrar,💧,We are going to save water;electric car,carro eléctrico,🔌,An electric car makes less noise;species,especie,🦥,Many species are in danger;reduce,reducir,📉,We must reduce plastic waste
g:In 2050 people ___ use more solar energy.=will/are/going;We are ___ to plant trees next week.=going/will/go;If we recycle, we ___ reduce trash.=will/would have/are;There will be ___ cars in the city.=fewer/less/little;The ice ___ melting quickly.=is/are/will
r:Some schools in Colombia are changing their habits. One school installed solar panels on its roof and is going to use them to light its classrooms. Students will also collect rainwater for the garden. They believe small actions will make a big difference.
q:What did the school install?=solar panels/new computers/a swimming pool;What will students collect?=rainwater/coins/old phones;What do the students believe?=Small actions matter/Nothing will change/Only adults can help
# 9|Jobs and my future|Oficios y mi futuro
w:engineer,ingeniera,👷‍♀️,The engineer designed a new bridge;skill,habilidad,🛠️,Teamwork is an essential skill;salary,salario,💵,The salary depends on your experience;interview,entrevista,🎙️,My interview is tomorrow morning;nurse,enfermero,🩺,The nurse works the night shift;career,carrera,🎓,She chose a career in design;boss,jefe,🧑‍💼,My boss is fair and patient;volunteer,voluntario,🙋,He works as a volunteer on weekends
g:I would like ___ a nurse.=to be/be/being;She is interested ___ design.=in/on/at;I'm good at ___ problems.=solving/solve/to solve;If I study hard, I ___ get a scholarship.=will/would/did;He has worked here ___ 2020.=since/for/from
r:Andrés is in ninth grade and he isn't sure about his future. He enjoys fixing computers and helping his neighbors. His counselor suggested a technical program that combines high school with training in electronics. If he joins, he will study on Saturdays too.
q:What does Andrés enjoy?=fixing computers/playing music/cooking;Who gave him a suggestion?=his counselor/his boss/his brother;What will happen if he joins?=He will study on Saturdays/He will leave school/He will move away
# 9|Festivals and culture|Fiestas y cultura
w:parade,desfile,🎊,The parade started at noon;costume,disfraz,🎭,Her costume was made by hand;mask,máscara,👺,The mask represents an old legend;drum,tambor,🥁,The drum is played with both hands;tradition,tradición,🕯️,This tradition is kept by families;crowd,multitud,👥,The crowd was singing in the street;flower,flor,🌸,Every flower is carefully chosen;legend,leyenda,📜,The legend was told by my grandfather
g:The costumes ___ made by hand.=are/is/be;The festival ___ celebrated every year.=is/are/has;The song was ___ by a famous group.=written/wrote/write;Thousands of people ___ the parade last year.=watched/watch/were watched;It is a place ___ people dance all night.=where/who/which
r:The Barranquilla Carnival is celebrated during the four days before Ash Wednesday. The streets are filled with music, masks and dancers. In 2003 it was recognized by UNESCO as a masterpiece of oral and intangible heritage. Many costumes are made by local families.
q:How long does the carnival last?=four days/one day/a month;Who recognized it in 2003?=UNESCO/FIFA/a local family;Who makes many of the costumes?=local families/tourists/a factory in another country
# 9|Experiences|Experiencias
w:adventure,aventura,🧗,It was the adventure of my life;afraid,asustado,😨,I was afraid of the dark;proud,orgulloso,😌,My parents are proud of me;mistake,error,❌,Everybody makes a mistake sometimes;improve,mejorar,📈,My English has improved a lot;try,intentar,🎯,Have you ever tried climbing;share,compartir,🍕,We shared our food with them;camp,acampar,🏕️,We have never camped in winter
g:Have you ever ___ a horse?=ridden/rode/ride;I ___ never been to Leticia.=have/has/am;She has lived here ___ ten years.=for/since/from;We haven't finished ___.=yet/already/ever;I ___ him yesterday.=saw/have seen/seen
r:I have always been shy, so speaking in public was difficult for me. Last year my teacher invited me to join the debate club. I have participated in five debates since then. I have made mistakes, but I have also learned to breathe, listen and answer calmly.
q:Why was public speaking difficult?=The writer is shy/The writer was sick/The club was closed;How many debates has the writer joined?=five/one/ten;What has the writer learned?=to answer calmly/to speak faster/to avoid people
# 10|Media and opinions|Medios y opiniones
w:headline,titular,📰,The headline does not tell the whole story;source,fuente,🔎,Always check the source first;opinion,opinión,💬,Everyone has the right to an opinion;journalist,periodista,🎥,The journalist interviewed three witnesses;advertisement,anuncio,📢,The advertisement makes false promises;audience,audiencia,👀,The audience was mostly young people;evidence,evidencia,🧾,There is no evidence for that claim;influence,influencia,🧲,Social media has a strong influence
g:In my opinion, this article ___ biased.=is/are/be;She said that she ___ the news every day.=read/reads it/reading;The man ___ wrote the story is a journalist.=who/which/where;I agree ___ your point of view.=with/to/of;___ the video is popular, it isn't true.=Although/Because/So
r:A video claiming that a fruit cures every illness was shared thousands of times. It named no doctors and showed no studies. A student magazine investigated the claim and found that the same video was used to sell an expensive juice. The writers advise readers to ask who benefits from a message.
q:What was missing from the video?=evidence/music/people;Why was the video probably made?=to sell a juice/to teach science/to help doctors;What should readers ask?=who benefits from the message/how long the video is/where to buy the juice
# 10|Science and innovation|Ciencia e innovación
w:discovery,descubrimiento,💡,The discovery changed modern medicine;experiment,experimento,🧪,The experiment was repeated three times;robot,robot,🤖,The robot that cleans is expensive;space,espacio,🚀,The mission explored deep space;data,datos,📊,The data was collected last year;device,dispositivo,⌚,This device measures your heart rate;invent,inventar,⚙️,They invented a cheaper water filter;vaccine,vacuna,💉,The vaccine has saved many lives
g:The device ___ measures heart rate is small.=that/who/where;The results were ___ in a journal.=published/publish/publishing;Scientists have been ___ this for years.=studying/studied/study;It was invented ___ two students.=by/from/for;The samples must ___ kept cold.=be/are/been
r:A group of high school students designed a low-cost water filter that uses sand, gravel and charcoal. It was tested with water from a nearby stream. The water became clearer, but the students warned that it still had to be boiled before drinking. They are now looking for ways to remove bacteria.
q:What materials does the filter use?=sand, gravel and charcoal/plastic and glass/metal and paper;What warning did the students give?=The water must still be boiled/The filter is expensive/The stream is empty;What are they working on now?=removing bacteria/making it bigger/selling juice
# 10|Citizens and peace|Ciudadanía y paz
w:agreement,acuerdo,🤝,Both sides reached an agreement;respect,respeto,🫶,Respect begins with listening;rights,derechos,⚖️,Children have rights in every country;vote,votar,🗳️,Students vote for their representative;community,comunidad,🏘️,The community painted the park together;solve,resolver,🧩,We can solve this problem by talking;equality,igualdad,🟰,Equality benefits the whole society;leader,líder,📣,A good leader listens to others
g:If we listen, we ___ understand each other.=will/would have/are;People ___ respect each other live better.=who/which/where;We must ___ responsibility for our actions.=take/taking/took;Unless we talk, the problem ___ continue.=will/won't to/is;She suggested ___ a meeting.=organizing/organize to/organized
r:Two groups of students argued about who could use the soccer field. Instead of punishing them, the school asked them to write a schedule together. At first they disagreed, but after two meetings they signed an agreement. Now mixed teams play on Fridays.
q:What was the conflict about?=the soccer field/a phone/a test;What did the school ask them to do?=write a schedule together/leave the school/buy a ball;What happened in the end?=Mixed teams play on Fridays/The field was closed/One group won
# 11|University and work|Universidad y trabajo
w:scholarship,beca,🎓,She applied for a full scholarship;deadline,fecha límite,📅,The deadline is next Friday;résumé,hoja de vida,📄,Keep your résumé short and clear;application,solicitud,🖊️,Your application must include two references;goal,meta,🥅,My goal is to study abroad;challenge,reto,🧗,Every challenge teaches you something new;achieve,lograr,🏅,You can achieve it with discipline;strength,fortaleza,💪,Patience is my greatest strength
g:If I ___ a scholarship, I would study abroad.=got/get/will get;I look forward to ___ from you.=hearing/hear/heard;By next year I will ___ graduated.=have/has/be;Could you tell me when the deadline ___?=is/does/be;I'm used to ___ in a team.=working/work/worked
r:Dear Ms. Torres, I am writing to apply for the summer internship at your museum. I am in eleventh grade and I have guided school visits for two years. Although I have no formal work experience, I am organized and I speak English at an intermediate level. I would be available from June. Sincerely, Paula Ríos.
q:Why is Paula writing?=to apply for an internship/to complain about a visit/to buy tickets;What experience does she have?=guiding school visits/teaching English/working in a store;What weakness does she admit?=no formal work experience/poor organization/no English
# 11|Global issues|Problemas globales
w:poverty,pobreza,🪙,Poverty limits access to education;inequality,desigualdad,📉,Inequality is growing in many cities;migration,migración,🧳,Migration has shaped many cultures;hunger,hambre,🍽️,Hunger could be reduced with better policies;sustainable,sostenible,🌿,We need a more sustainable economy;policy,política pública,🏛️,The policy was approved last month;improvement,mejora,📈,There has been some improvement;awareness,conciencia,📣,The campaign raised awareness among students
g:If everyone wasted less food, hunger ___ decrease.=would/will have/is;He asked me what I ___ about migration.=thought/think/thinking;Despite ___ efforts, the problem continues.=many/although/of;The report, ___ was published in May, is useful.=which/that/who;More should ___ done to protect rivers.=be/is/been
r:Around the world, a large share of food is never eaten. Some is lost on farms or during transport, and some is thrown away at home. Critics argue that individual action is not enough: without better roads and storage, farmers will keep losing crops. Others reply that households can act today by planning their shopping.
q:What is the text mainly about?=food waste/road safety/farm animals;What do critics think is needed?=better roads and storage/more supermarkets/higher prices;What can households do?=plan their shopping/build roads/move to farms
# 11|Money and entrepreneurship|Dinero y emprendimiento
w:budget,presupuesto,🧮,We made a budget for the project;customer,cliente,🛍️,The customer is asking for a refund;profit,ganancia,💰,The profit was lower than expected;loan,préstamo,🏦,They paid the loan in two years;brand,marca,🏷️,The brand is known for quality;risk,riesgo,🎲,Every new business involves some risk;invest,invertir,🌱,She decided to invest her savings;product,producto,📦,The product was launched in March
g:If they had planned better, they ___ have saved money.=would/will/did;The company ___ founded by two sisters.=was/were/has;We can't afford ___ a bigger place.=to rent/renting/rent;The more you save, the ___ you can invest.=more/most/much;Neither the price ___ the design convinced them.=nor/or/and
r:Two sisters from Nariño started selling wool bags at school. Their first bags took so long to make that they earned almost nothing. Rather than raising the price immediately, they asked customers what they valued most. The answer was the story behind each design, so they added a small card explaining it. Sales doubled within a year.
q:What was the problem at first?=The bags took too long to make/Nobody liked the bags/The wool was expensive;What did they do before changing the price?=They asked their customers/They closed the business/They hired workers;What can be inferred?=Customers value more than the object itself/Low prices always win/Stories are useless`;
const leerUni=txt=>txt.trim().split(/\n(?=# )/).map(b=>{const l=b.split("\n"),[g,en,es]=l[0].slice(2).split("|"),de=k=>l.find(x=>x.startsWith(k+":")).slice(2),pr=k=>de(k).split(/;(?=\S)/).map(x=>{const i=x.lastIndexOf("=");return{s:x.slice(0,i),o:x.slice(i+1).split("/")}});
  return{g,en,es,w:de("w").split(";").map(x=>{const[a,b,e,...s]=x.split(",");return{en:a,es:b,e,s:s.join(",")}}),q:pr("g"),r:de("r"),rq:pr("q")}});
const UNI=leerUni(UNIDADES).map(u=>({...u,g:+u.g}));
UNI.forEach((u,i)=>{u.n=UNI.slice(0,i).filter(x=>x.g===u.g).length+1;u.id=`g${u.g}u${u.n}`});
const MISIONES=[["a","🎧","Listen","Escucha y elige"],["b","🧠","Memory","Encuentra las parejas"],["c","🔤","Spell it","Escribe la palabra"],["d","🧩","Build it","Ordena la frase"],["e","📖","Read & complete","Lee y completa"]];
const demoMis=d=>[{id:"tdemo1",u:d.asig.find(a=>a.s==="ing")?.u||"u4",g:["502"],f:"2026-12-01",ti:"Classroom objects",w:[["desk","escritorio","My desk is next to the window"],["board","tablero","The teacher writes on the board"],["notebook","cuaderno","I need a new notebook"],["pencil","lápiz","This pencil is yellow"],["eraser","borrador","Can I use your eraser"],["glue","pegante","The glue is in my backpack"]].map(([en,es,s])=>({en,es,s}))}];
/* Puntos ficticios para la demostración */
const semJuegos=d=>{let s=77;const az=()=>(s=(s*16807)%2147483647)/2147483647,o=[],hoy=Date.now(),D=864e5;
  for(const u of d.usuarios.filter(u=>u.rol==="student")){const gr=d.grupos.find(g=>g.id===u.g[0])?.grado,f=u.id==="u1"?.45:az()<.2?0:az();if(!gr)continue;
    for(const x of UNI.filter(x=>x.g===gr))for(const[k]of MISIONES)if(az()<f*(x.n===3?1:.6))o.push({u:u.id,t:3,m:x.id+"-"+k,p:Math.min(10,Math.round(4+az()*7)),n:1+Math.floor(az()*3),s:Math.round(60+az()*240),f:new Date(hoy-az()*20*D-D).toISOString()});
    for(let i=1;i<12;i++)if(az()<f*.5){const dd=new Date(hoy-i*D);if(dd.getDay()%6)o.push({u:u.id,t:3,m:"d"+dd.toISOString().slice(0,10),p:2+Math.floor(az()*4),n:1,s:40,f:dd.toISOString()})}}
  return o.map(x=>({id:[x.u,x.t,x.m].join("|"),...x}))};
