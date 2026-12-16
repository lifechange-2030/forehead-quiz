// 기본 덱 7개의 단어 목록 (한 단어는 "한글/English" 형식)
window.DECKS = [
  {
    id: 'animals', name: '동물', en: 'Animals', emoji: '🐶', color: '#ff8a3d',
    words: [
      '강아지/Dog', '고양이/Cat', '토끼/Rabbit', '사자/Lion', '호랑이/Tiger', '코끼리/Elephant', '기린/Giraffe',
      '원숭이/Monkey', '판다/Panda', '펭귄/Penguin', '돌고래/Dolphin', '고래/Whale', '상어/Shark', '문어/Octopus',
      '오징어/Squid', '거북이/Turtle', '악어/Crocodile', '뱀/Snake', '개구리/Frog', '나비/Butterfly', '벌/Bee',
      '개미/Ant', '거미/Spider', '달팽이/Snail', '무당벌레/Ladybug', '잠자리/Dragonfly', '부엉이/Owl', '독수리/Eagle',
      '앵무새/Parrot', '닭/Chicken', '오리/Duck', '백조/Swan', '공작/Peacock', '홍학/Flamingo', '타조/Ostrich',
      '캥거루/Kangaroo', '코알라/Koala', '하마/Hippo', '코뿔소/Rhino', '얼룩말/Zebra', '말/Horse', '소/Cow',
      '돼지/Pig', '양/Sheep', '염소/Goat', '낙타/Camel', '곰/Bear', '북극곰/Polar Bear', '여우/Fox', '늑대/Wolf',
      '너구리/Raccoon', '다람쥐/Squirrel', '햄스터/Hamster', '고슴도치/Hedgehog', '박쥐/Bat', '두더지/Mole',
      '수달/Otter', '물개/Seal', '해파리/Jellyfish', '불가사리/Starfish', '게/Crab', '새우/Shrimp', '금붕어/Goldfish',
      '카멜레온/Chameleon', '공룡/Dinosaur', '나무늘보/Sloth', '고릴라/Gorilla', '치타/Cheetah', '사슴/Deer', '비버/Beaver'
    ]
  },
  {
    id: 'food', name: '음식', en: 'Food', emoji: '🍓', color: '#ff5d8f',
    words: [
      '사과/Apple', '바나나/Banana', '딸기/Strawberry', '수박/Watermelon', '포도/Grapes', '귤/Tangerine', '복숭아/Peach',
      '파인애플/Pineapple', '망고/Mango', '레몬/Lemon', '체리/Cherry', '키위/Kiwi', '당근/Carrot', '감자/Potato',
      '고구마/Sweet Potato', '옥수수/Corn', '오이/Cucumber', '토마토/Tomato', '브로콜리/Broccoli', '양파/Onion',
      '버섯/Mushroom', '김치/Kimchi', '김밥/Gimbap', '떡볶이/Tteokbokki', '비빔밥/Bibimbap', '불고기/Bulgogi',
      '라면/Ramyeon', '짜장면/Jjajangmyeon', '만두/Dumplings', '떡/Rice Cake', '김/Seaweed', '미역국/Seaweed Soup',
      '치킨/Fried Chicken', '피자/Pizza', '햄버거/Hamburger', '핫도그/Hot Dog', '스파게티/Spaghetti',
      '감자튀김/French Fries', '샌드위치/Sandwich', '초밥/Sushi', '카레/Curry', '돈가스/Pork Cutlet', '계란/Egg',
      '소시지/Sausage', '빵/Bread', '케이크/Cake', '쿠키/Cookie', '도넛/Donut', '아이스크림/Ice Cream',
      '초콜릿/Chocolate', '사탕/Candy', '젤리/Jelly', '팝콘/Popcorn', '솜사탕/Cotton Candy', '붕어빵/Fish-shaped Bun',
      '호떡/Sweet Pancake', '팥빙수/Bingsu', '와플/Waffle', '우유/Milk', '주스/Juice', '치즈/Cheese', '요거트/Yogurt',
      '시리얼/Cereal', '밥/Rice', '국수/Noodles', '수프/Soup', '샐러드/Salad', '마카롱/Macaron', '꿀/Honey', '땅콩/Peanut'
    ]
  },
  {
    id: 'jobs', name: '직업', en: 'Jobs', emoji: '👩‍🚒', color: '#3d8bff',
    words: [
      '의사/Doctor', '간호사/Nurse', '선생님/Teacher', '경찰관/Police Officer', '소방관/Firefighter', '요리사/Chef',
      '제빵사/Baker', '농부/Farmer', '어부/Fisherman', '우주비행사/Astronaut', '비행기 조종사/Pilot',
      '승무원/Flight Attendant', '버스 기사/Bus Driver', '택배 기사/Delivery Driver', '우체부/Mail Carrier',
      '가수/Singer', '댄서/Dancer', '배우/Actor', '화가/Painter', '사진작가/Photographer', '작가/Writer',
      '과학자/Scientist', '발명가/Inventor', '수의사/Vet', '치과의사/Dentist', '약사/Pharmacist', '미용사/Hairdresser',
      '축구 선수/Soccer Player', '야구 선수/Baseball Player', '수영 선수/Swimmer', '마술사/Magician', '광대/Clown',
      '유튜버/YouTuber', '아나운서/News Anchor', '기자/Reporter', '판사/Judge', '군인/Soldier', '건축가/Architect',
      '목수/Carpenter', '정원사/Gardener', '사육사/Zookeeper', '탐정/Detective', '로봇 공학자/Robot Engineer',
      '프로그래머/Programmer', '디자이너/Designer', '피아니스트/Pianist', '지휘자/Conductor', '사서/Librarian',
      '계산원/Cashier', '환경미화원/Street Cleaner', '구조대원/Lifeguard', '등산가/Mountain Climber',
      '고고학자/Archaeologist', '바리스타/Barista', '경호원/Bodyguard', '왕/King', '공주/Princess', '해적/Pirate',
      '닌자/Ninja', '마법사/Wizard'
    ]
  },
  {
    id: 'actions', name: '동작 흉내', en: 'Act It Out', emoji: '🤸', color: '#1fbf75',
    words: [
      '줄넘기하기/Jump Rope', '양치질하기/Brush Teeth', '세수하기/Wash Your Face', '머리 감기/Wash Your Hair',
      '수영하기/Swim', '자전거 타기/Ride a Bike', '공 차기/Kick a Ball', '농구 슛/Shoot a Basket',
      '피아노 치기/Play the Piano', '기타 치기/Play the Guitar', '드럼 치기/Play the Drums',
      '바이올린 켜기/Play the Violin', '요리하기/Cook', '설거지하기/Wash the Dishes', '빨래 널기/Hang the Laundry',
      '청소기 돌리기/Vacuum', '잠자기/Sleep', '코 골기/Snore', '하품하기/Yawn', '재채기하기/Sneeze', '울기/Cry',
      '웃기/Laugh', '화내기/Get Angry', '깜짝 놀라기/Be Surprised', '사진 찍기/Take a Photo', '전화하기/Make a Call',
      '책 읽기/Read a Book', '글씨 쓰기/Write', '그림 그리기/Draw', '춤추기/Dance', '노래 부르기/Sing',
      '낚시하기/Go Fishing', '스키 타기/Ski', '스케이트 타기/Ice Skate', '볼링하기/Bowl', '태권도/Taekwondo',
      '권투/Boxing', '줄다리기/Tug of War', '숨바꼭질/Hide and Seek', '운전하기/Drive a Car',
      '비행기처럼 날기/Fly Like a Plane', '로봇처럼 걷기/Walk Like a Robot', '좀비처럼 걷기/Walk Like a Zombie',
      '펭귄처럼 걷기/Walk Like a Penguin', '토끼처럼 뛰기/Hop Like a Bunny', '원숭이 흉내/Act Like a Monkey',
      '고릴라 가슴 치기/Beat Your Chest Like a Gorilla', '풍선 불기/Blow Up a Balloon',
      '아이스크림 먹기/Eat Ice Cream', '국수 후루룩/Slurp Noodles', '우산 쓰기/Open an Umbrella',
      '문 두드리기/Knock on a Door', '손 씻기/Wash Your Hands', '신발 끈 묶기/Tie Your Shoes', '활 쏘기/Shoot an Arrow',
      '마술 부리기/Do a Magic Trick', '요가하기/Do Yoga', '팔굽혀펴기/Do Push-ups', '박수 치기/Clap',
      '손 흔들기/Wave', '엄마 흉내/Act Like Mom', '아빠 흉내/Act Like Dad'
    ]
  },
  {
    id: 'characters', name: '캐릭터', en: 'Characters', emoji: '🦸', color: '#9b5cff',
    words: [
      '뽀로로/Pororo', '크롱/Crong', '루피/Loopy', '타요/Tayo', '핑크퐁/Pinkfong', '아기상어/Baby Shark',
      '하츄핑/Hachuping', '신비/Shinbi', '브레드/Bread', '짱구/Shin-chan', '도라에몽/Doraemon', '피카츄/Pikachu',
      '이브이/Eevee', '잠만보/Snorlax', '푸린/Jigglypuff', '커비/Kirby', '마리오/Mario', '루이지/Luigi', '요시/Yoshi',
      '소닉/Sonic', '헬로키티/Hello Kitty', '쿠로미/Kuromi', '마이멜로디/My Melody', '시나모롤/Cinnamoroll',
      '폼폼푸린/Pompompurin', '스누피/Snoopy', '미키 마우스/Mickey Mouse', '미니 마우스/Minnie Mouse',
      '도널드 덕/Donald Duck', '곰돌이 푸/Winnie the Pooh', '엘사/Elsa', '안나/Anna', '올라프/Olaf', '모아나/Moana',
      '라푼젤/Rapunzel', '신데렐라/Cinderella', '백설공주/Snow White', '인어공주/The Little Mermaid', '스티치/Stitch',
      '니모/Nemo', '도리/Dory', '우디/Woody', '버즈/Buzz Lightyear', '슈렉/Shrek', '미니언즈/Minions',
      '스폰지밥/SpongeBob', '뚱이/Patrick', '해리 포터/Harry Potter', '스파이더맨/Spider-Man', '아이언맨/Iron Man',
      '헐크/Hulk', '배트맨/Batman', '슈퍼맨/Superman', '원더우먼/Wonder Woman', '토토로/Totoro', '라이언/Ryan',
      '춘식이/Choonsik', '펭수/Pengsoo', '둘리/Dooly', '산타클로스/Santa Claus', '피노키오/Pinocchio',
      '피터팬/Peter Pan', '팅커벨/Tinker Bell', '앨리스/Alice', '루미/Rumi', '진우/Jinu', '더피/Derpy'
    ]
  },
  {
    id: 'songs', name: '동요', en: 'Kids Songs', emoji: '🎵', color: '#ffc21a',
    words: [
      '곰 세 마리/Three Bears', '산토끼/Mountain Rabbit', '나비야/Butterfly', '학교 종/School Bell',
      '반짝반짝 작은 별/Twinkle Twinkle Little Star', '생일 축하합니다/Happy Birthday', '아기상어/Baby Shark',
      '떴다 떴다 비행기/Airplane', '송아지/Calf', '퐁당퐁당/Plop Plop', '올챙이와 개구리/Tadpole and Frog',
      '개굴개굴 개구리/Croaking Frogs', '둥근 해가 떴습니다/The Round Sun Is Up', '우리 집에 왜 왔니/Why Did You Come',
      '꼬마 눈사람/Little Snowman', '루돌프 사슴코/Rudolph the Red-Nosed Reindeer', '징글벨/Jingle Bells',
      '고향의 봄/Spring in My Hometown', '섬집 아기/Island Baby', '리 리 리 자로 끝나는 말은/Words Ending in Ri',
      '머리 어깨 무릎 발/Head Shoulders Knees and Toes', '숲속 작은 집 창가에/Little House in the Woods',
      '솜사탕/Cotton Candy', '앞으로/Forward', '아빠 힘내세요/Cheer Up Dad', '그대로 멈춰라/Freeze',
      '따르릉 자전거/Bicycle Bell', '옹달샘/Little Spring', '나뭇잎 배/Leaf Boat', '산중호걸/King of the Mountain',
      '코끼리 아저씨/Mr. Elephant', '아기 염소/Baby Goat', '사과 같은 내 얼굴/My Face Like an Apple',
      '텔레비전에 내가 나왔으면/I Wish I Were on TV', '문어의 꿈/Octopus Dream', '둥글게 둥글게/Round and Round',
      '반달/Half Moon', '고기잡이/Going Fishing', '오빠 생각/Missing My Brother', '과수원 길/Orchard Road',
      '꼬부랑 할머니/Crooked Old Grandma', '즐거운 나의 집/Home Sweet Home', '런던 다리/London Bridge',
      '거미가 줄을 타고/Itsy Bitsy Spider', '뽀뽀뽀/Bbo Bbo Bbo', '어른들은 몰라요/Grown-ups Don\'t Know',
      '고추 먹고 맴맴/Spicy Pepper Spin', '기찻길 옆 오막살이/Cottage by the Railroad', '시냇물/Babbling Brook',
      '노을/Sunset', '구슬비/Bead Rain', '작은 동물원/Little Zoo', '상어 가족/Shark Family', '할아버지 시계/Grandfather\'s Clock'
    ]
  },
  {
    id: 'kpop', name: 'K-pop', en: 'K-pop', emoji: '🎤', color: '#ff4fd8',
    words: [
      '방탄소년단/BTS', '블랙핑크/BLACKPINK', '뉴진스/NewJeans', '아이브/IVE', '르세라핌/LE SSERAFIM', '에스파/aespa',
      '트와이스/TWICE', '세븐틴/SEVENTEEN', '스트레이 키즈/Stray Kids', '투모로우바이투게더/TXT', '엔하이픈/ENHYPEN',
      '아이들/i-dle', '있지/ITZY', '엔믹스/NMIXX', '아일릿/ILLIT', '베이비몬스터/BABYMONSTER', '라이즈/RIIZE',
      '보이넥스트도어/BOYNEXTDOOR', '투어스/TWS', '제로베이스원/ZEROBASEONE', '레드벨벳/Red Velvet', '마마무/MAMAMOO',
      '빅뱅/BIGBANG', '엑소/EXO', '샤이니/SHINee', 'NCT 드림/NCT DREAM', '키키/KiiiKiii', '하츠투하츠/Hearts2Hearts',
      '코르티스/CORTIS', '아이유/IU', '지수/Jisoo', '제니/Jennie', '로제/Rosé', '리사/Lisa', '정국/Jungkook', '뷔/V',
      '지민/Jimin', '진/Jin', '슈가/Suga', 'RM/RM', '제이홉/j-hope', '장원영/Jang Won-young', '안유진/An Yu-jin',
      '카리나/Karina', '윈터/Winter', '하니/Hanni', '민지/Minji', '해린/Haerin', '김채원/Kim Chae-won', '사쿠라/Sakura',
      '카즈하/Kazuha', '나연/Nayeon', '지드래곤/G-Dragon', '태연/Taeyeon', '싸이/PSY', '임영웅/Lim Young-woong',
      '헌트릭스/HUNTR/X', '사자 보이즈/Saja Boys', '골든/Golden', '강남스타일/Gangnam Style'
    ]
  }
];
