
// =====================================
// 1. LESSON DATA - DỮ LIỆU BÀI HỌC
// =====================================

const lessons = [
 
{
    id: 1,
    level: "easy",
    title: "Alphabet",
    emoji: "🔤",
    description: "Learn the 26 letters of the English alphabet from A to Z.",
    words: [
      { en: "A", ipa: "/eɪ/", vi: "Chữ A", emoji: '<span class="alphabet-letter">A</span>' },
      { en: "B", ipa: "/biː/", vi: "Chữ B", emoji: '<span class="alphabet-letter">B</span>' },
      { en: "C", ipa: "/siː/", vi: "Chữ C", emoji: '<span class="alphabet-letter">C</span>' },
      { en: "D", ipa: "/diː/", vi: "Chữ D", emoji: '<span class="alphabet-letter">D</span>' },
      { en: "E", ipa: "/iː/", vi: "Chữ E", emoji: '<span class="alphabet-letter">E</span>' },
      { en: "F", ipa: "/ef/", vi: "Chữ F", emoji: '<span class="alphabet-letter">F</span>' },
      { en: "G", ipa: "/dʒiː/", vi: "Chữ G", emoji: '<span class="alphabet-letter">G</span>' },
      { en: "H", ipa: "/eɪtʃ/", vi: "Chữ H", emoji: '<span class="alphabet-letter">H</span>' },
      { en: "I", ipa: "/aɪ/", vi: "Chữ I", emoji: '<span class="alphabet-letter">I</span>' },
      { en: "J", ipa: "/dʒeɪ/", vi: "Chữ J", emoji: '<span class="alphabet-letter">J</span>' },
      { en: "K", ipa: "/keɪ/", vi: "Chữ K", emoji: '<span class="alphabet-letter">K</span>' },
      { en: "L", ipa: "/el/", vi: "Chữ L", emoji: '<span class="alphabet-letter">L</span>' },
      { en: "M", ipa: "/em/", vi: "Chữ M", emoji: '<span class="alphabet-letter">M</span>' },
      { en: "N", ipa: "/en/", vi: "Chữ N", emoji: '<span class="alphabet-letter">N</span>' },
      { en: "O", ipa: "/əʊ/", vi: "Chữ O", emoji: '<span class="alphabet-letter">O</span>' },
      { en: "P", ipa: "/piː/", vi: "Chữ P", emoji: '<span class="alphabet-letter">P</span>' },
      { en: "Q", ipa: "/kjuː/", vi: "Chữ Q", emoji: '<span class="alphabet-letter">Q</span>' },
      { en: "R", ipa: "/ɑː/", vi: "Chữ R", emoji: '<span class="alphabet-letter">R</span>' },
      { en: "S", ipa: "/es/", vi: "Chữ S", emoji: '<span class="alphabet-letter">S</span>' },
      { en: "T", ipa: "/tiː/", vi: "Chữ T", emoji: '<span class="alphabet-letter">T</span>' },
      { en: "U", ipa: "/juː/", vi: "Chữ U", emoji: '<span class="alphabet-letter">U</span>' },
      { en: "V", ipa: "/viː/", vi: "Chữ V", emoji: '<span class="alphabet-letter">V</span>' },
      { en: "W", ipa: "/ˈdʌb.əl.juː/", vi: "Chữ W", emoji: '<span class="alphabet-letter">W</span>' },
      { en: "X", ipa: "/eks/", vi: "Chữ X", emoji: '<span class="alphabet-letter">X</span>' },
      { en: "Y", ipa: "/waɪ/", vi: "Chữ Y", emoji: '<span class="alphabet-letter">Y</span>' },
      { en: "Z", ipa: "/zed/", vi: "Chữ Z", emoji: '<span class="alphabet-letter">Z</span>' }
    ]
},
   
{
    id: 2,
    level: "easy",
    title: "Numbers",
    emoji: "🔢",
    description: "Count from one to ten.",
    words: [
      { en: "One", ipa: "/wʌn/", vi: "Một", emoji: "1️⃣" },
      { en: "Two", ipa: "/tuː/", vi: "Hai", emoji: "2️⃣" },
      { en: "Three", ipa: "/θriː/", vi: "Ba", emoji: "3️⃣" },
      { en: "Four", ipa: "/fɔː/", vi: "Bốn", emoji: "4️⃣" },
      { en: "Five", ipa: "/faɪv/", vi: "Năm", emoji: "5️⃣" },
      { en: "Six", ipa: "/sɪks/", vi: "Sáu", emoji: "6️⃣" },
      { en: "Seven", ipa: "/ˈsev.ən/", vi: "Bảy", emoji: "7️⃣" },
      { en: "Eight", ipa: "/eɪt/", vi: "Tám", emoji: "8️⃣" },
      { en: "Nine", ipa: "/naɪn/", vi: "Chín", emoji: "9️⃣" },
      { en: "Ten", ipa: "/ten/", vi: "Mười", emoji: "🔟" }
    ]
  },
  {
    id: 3,
    level: "easy",
    title: "Colours",
    emoji: "🎨",
    description: "Discover beautiful colours.",
    words: [
      { en: "Red", ipa: "/red/", vi: "Màu đỏ", emoji: "🔴" },
      { en: "Blue", ipa: "/bluː/", vi: "Màu xanh dương", emoji: "🔵" },
      { en: "Yellow", ipa: "/ˈjel.əʊ/", vi: "Màu vàng", emoji: "🟡" },
      { en: "Green", ipa: "/ɡriːn/", vi: "Màu xanh lá", emoji: "🟢" },
      { en: "Pink", ipa: "/pɪŋk/", vi: "Màu hồng", emoji: '<span class="pink-circle"></span>' },
      { en: "Purple", ipa: "/ˈpɜː.pəl/", vi: "Màu tím", emoji: "🟣" }
    ]
  },
  {
    id: 4,
    level: "easy",
    title: "Animals",
    emoji: "🐼",
    description: "Meet some lovely animals.",
    words: [
      { en: "Lion", ipa: "/ˈlaɪ.ən/", vi: "Sư tử", emoji: "🦁" },
      { en: "Monkey", ipa: "/ˈmʌŋ.ki/", vi: "Con khỉ", emoji: "🐵" },
      { en: "Rabbit", ipa: "/ˈræb.ɪt/", vi: "Con thỏ", emoji: "🐰" },
      { en: "Elephant", ipa: "/ˈel.ɪ.fənt/", vi: "Con voi", emoji: "🐘" },
      { en: "Bird", ipa: "/bɜːd/", vi: "Con chim", emoji: "🐦" },
      { en: "Tiger", ipa: "/ˈtaɪ.ɡər/", vi: "Con hổ", emoji: "🐯" }
    ]
  }, 
{
    id: 5,
    level: "hard",
    title: "Family",
    emoji: "👨‍👩‍👧",
    description: "Explore family members and relationships.",
    words: [
      { en: "Mother", ipa: "/ˈmʌð.ə/", vi: "Mẹ", emoji: "👩" },
      { en: "Father", ipa: "/ˈfɑː.ðə/", vi: "Bố", emoji: "👨" },
      { en: "Sister", ipa: "/ˈsɪs.tə/", vi: "Chị/em gái", emoji: "👧" },
      { en: "Brother", ipa: "/ˈbrʌð.ə/", vi: "Anh/em trai", emoji: "👦" },
      { en: "Grandmother", ipa: "/ˈɡræn.mʌð.ə/", vi: "Bà", emoji: "👵" },
      { en: "Grandfather", ipa: "/ˈɡræn.fɑː.ðə/", vi: "Ông", emoji: "👴" },
      { en: "Parents", ipa: "/ˈpeə.rənts/", vi: "Bố mẹ", emoji: "👫" },
      { en: "Grandparents", ipa: "/ˈɡræn.peə.rənts/", vi: "Ông bà", emoji: "👴👵" },
      { en: "Uncle", ipa: "/ˈʌŋ.kəl/", vi: "Chú/bác/cậu/dượng", emoji: "👨" },
      { en: "Aunt", ipa: "/ɑːnt/", vi: "Cô/dì/bác gái/mợ", emoji: "👩" },
      { en: "Cousin", ipa: "/ˈkʌz.ən/", vi: "Anh chị em họ", emoji: "👦👧" },
      { en: "Baby", ipa: "/ˈbeɪ.bi/", vi: "Em bé", emoji: "👶" },
      { en: "Son", ipa: "/sʌn/", vi: "Con trai", emoji: "👦" },
      { en: "Daughter", ipa: "/ˈdɔː.tə/", vi: "Con gái", emoji: "👧" },
      { en: "Husband", ipa: "/ˈhʌz.bənd/", vi: "Chồng", emoji: "👨" },
      { en: "Wife", ipa: "/waɪf/", vi: "Vợ", emoji: "👩" },
      { en: "Nephew", ipa: "/ˈnef.juː/", vi: "Cháu trai (con của anh chị em)", emoji: "👦" },
      { en: "Niece", ipa: "/niːs/", vi: "Cháu gái (con của anh chị em)", emoji: "👧" },
      { en: "Grandson", ipa: "/ˈɡræn.sʌn/", vi: "Cháu trai của ông bà", emoji: "👴👦" },
      { en: "Granddaughter", ipa: "/ˈɡræn.dɔː.tə/", vi: "Cháu gái của ông bà", emoji: "👵👧" },
      { en: "Twins", ipa: "/twɪnz/", vi: "Cặp sinh đôi", emoji: "👶👶" },
      { en: "Siblings", ipa: "/ˈsɪb.lɪŋz/", vi: "Anh chị em ruột", emoji: "👧👦" },
      { en: "Relatives", ipa: "/ˈrel.ə.tɪvz/", vi: "Họ hàng", emoji: "👨‍👩‍👧‍👦" },
      { en: "Family", ipa: "/ˈfæm.əl.i/", vi: "Gia đình", emoji: "👨‍👩‍👧" }
    ]
},
 
{
    id: 6,
    level: "medium",
    title: "Food",
    emoji: "🍕",
    description: "Learn the names of delicious food and drinks.",
    words: [
      { en: "Bread", ipa: "/bred/", vi: "Bánh mì", emoji: "🍞" },
      { en: "Rice", ipa: "/raɪs/", vi: "Cơm/gạo", emoji: "🍚" },
      { en: "Chicken", ipa: "/ˈtʃɪk.ɪn/", vi: "Thịt gà", emoji: "🍗" },
      { en: "Milk", ipa: "/mɪlk/", vi: "Sữa", emoji: "🥛" },
      { en: "Cheese", ipa: "/tʃiːz/", vi: "Phô mai", emoji: "🧀" },
      { en: "Carrot", ipa: "/ˈkær.ət/", vi: "Cà rốt", emoji: "🥕" },
      { en: "Egg", ipa: "/eɡ/", vi: "Trứng", emoji: "🥚" },
      { en: "Fish", ipa: "/fɪʃ/", vi: "Cá", emoji: "🐟" },
      { en: "Pizza", ipa: "/ˈpiːt.sə/", vi: "Bánh pizza", emoji: "🍕" },
      { en: "Hamburger", ipa: "/ˈhæm.bɜː.ɡə/", vi: "Bánh hamburger", emoji: "🍔" },
      { en: "Sandwich", ipa: "/ˈsæn.wɪdʒ/", vi: "Bánh mì kẹp", emoji: "🥪" },
      { en: "Noodles", ipa: "/ˈnuː.dəlz/", vi: "Mì sợi", emoji: "🍜" },
      { en: "Spaghetti", ipa: "/spəˈɡet.i/", vi: "Mì Ý sợi dài", emoji: "🍝" },
      { en: "Chips", ipa: "/tʃɪps/", vi: "Khoai tây chiên", emoji: "🍟" },
      { en: "Soup", ipa: "/suːp/", vi: "Súp", emoji: "🥣" },
      { en: "Salad", ipa: "/ˈsæl.əd/", vi: "Rau trộn", emoji: "🥗" },
      { en: "Pancake", ipa: "/ˈpæn.keɪk/", vi: "Bánh kếp", emoji: "🥞" },
      { en: "Chocolate", ipa: "/ˈtʃɒk.lət/", vi: "Sô cô la", emoji: "🍫" },
      { en: "Ice cream", ipa: "/ˈaɪs kriːm/", vi: "Kem", emoji: "🍦" },
      { en: "Cake", ipa: "/keɪk/", vi: "Bánh ngọt", emoji: "🍰" }
    ]
},
{
    id: 7,
    level: "medium",
    title: "School",
    emoji: "🏫",
    description: "Explore things at school and learn new classroom words.",
    words: [
      { en: "Book", ipa: "/bʊk/", vi: "Quyển sách", emoji: "📘" },
      { en: "Pencil", ipa: "/ˈpen.səl/", vi: "Bút chì", emoji: "✏️" },
      { en: "Ruler", ipa: "/ˈruː.lə/", vi: "Thước kẻ", emoji: "📏" },
      { en: "Teacher", ipa: "/ˈtiː.tʃə/", vi: "Giáo viên", emoji: "👩‍🏫" },
      { en: "Student", ipa: "/ˈstjuː.dənt/", vi: "Học sinh", emoji: "🧑‍🎓" },
      { en: "Classroom", ipa: "/ˈklɑːs.ruːm/", vi: "Lớp học", emoji: "🏫" },
      { en: "Pen", ipa: "/pen/", vi: "Bút mực", emoji: "🖊️" },
      { en: "Notebook", ipa: "/ˈnəʊt.bʊk/", vi: "Vở ghi chép", emoji: "📓" },
      { en: "Schoolbag", ipa: "/ˈskuːl.bæɡ/", vi: "Cặp sách", emoji: "🎒" },
      { en: "Crayon", ipa: "/ˈkreɪ.ɒn/", vi: "Bút sáp màu", emoji: "🖍️" },
      { en: "Scissors", ipa: "/ˈsɪz.əz/", vi: "Cái kéo", emoji: "✂️" },
      { en: "Paper", ipa: "/ˈpeɪ.pə/", vi: "Giấy", emoji: "📄" },
      { en: "Chair", ipa: "/tʃeə/", vi: "Cái ghế", emoji: "🪑" },
      { en: "Computer", ipa: "/kəmˈpjuː.tə/", vi: "Máy tính", emoji: "💻" },
      { en: "Calculator", ipa: "/ˈkæl.kjə.leɪ.tə/", vi: "Máy tính cầm tay", emoji: "🧮" },
      { en: "Paintbrush", ipa: "/ˈpeɪnt.brʌʃ/", vi: "Cọ vẽ", emoji: "🖌️" },
      { en: "Globe", ipa: "/ɡləʊb/", vi: "Quả địa cầu", emoji: "🌍" },
      { en: "Map", ipa: "/mæp/", vi: "Bản đồ", emoji: "🗺️" },
      { en: "Dictionary", ipa: "/ˈdɪk.ʃən.ər.i/", vi: "Từ điển", emoji: "📖" },
      { en: "Library", ipa: "/ˈlaɪ.brər.i/", vi: "Thư viện", emoji: "📚" }
    ]
},

{
    id: 8,
    level: "medium",
    title: "Daily Activities",
    emoji: "⏰",
    description: "Talk about everyday activities.",
    words: [
      { en: "Wake up", ipa: "/weɪk ʌp/", vi: "Thức dậy", emoji: "🌞" },
      { en: "Brush teeth", ipa: "/brʌʃ tiːθ/", vi: "Đánh răng", emoji: "🪥" },
      { en: "Wash face", ipa: "/wɒʃ feɪs/", vi: "Rửa mặt", emoji: "💦" },
      { en: "Get dressed", ipa: "/ɡet drest/", vi: "Mặc quần áo", emoji: "👕" },
      { en: "Eat", ipa: "/iːt/", vi: "Ăn", emoji: "🍽️" },
      { en: "Go to school", ipa: "/ɡəʊ tə skuːl/", vi: "Đi học", emoji: "🏫" },
      { en: "Study", ipa: "/ˈstʌd.i/", vi: "Học tập", emoji: "📚" },
      { en: "Play", ipa: "/pleɪ/", vi: "Chơi", emoji: "🧸" },
      { en: "Do homework", ipa: "/duː ˈhəʊm.wɜːk/", vi: "Làm bài tập về nhà", emoji: "📝" },
      { en: "Have a bath", ipa: "/hæv ə bɑːθ/", vi: "Tắm bồn", emoji: "🛁" },
      { en: "Read a book", ipa: "/riːd ə bʊk/", vi: "Đọc sách", emoji: "📖" },
      { en: "Sleep", ipa: "/sliːp/", vi: "Ngủ", emoji: "😴" }
    ]
},

{
    id: 9,
    level: "hard",
    title: "Body Parts",
    emoji: "🧍",
    description: "Explore the amazing human body from head to toe.",
    words: [
      { en: "Head", ipa: "/hed/", vi: "Đầu", emoji: "🙂" },
      { en: "Hair", ipa: "/heə/", vi: "Tóc", emoji: "👱" },
      { en: "Face", ipa: "/feɪs/", vi: "Khuôn mặt", emoji: "😊" },
      { en: "Eyes", ipa: "/aɪz/", vi: "Đôi mắt", emoji: "👀" },
      { en: "Ear", ipa: "/ɪə/", vi: "Tai", emoji: "👂" },
      { en: "Nose", ipa: "/nəʊz/", vi: "Mũi", emoji: "👃" },
      { en: "Mouth", ipa: "/maʊθ/", vi: "Miệng", emoji: "👄" },
      { en: "Tooth", ipa: "/tuːθ/", vi: "Răng", emoji: "🦷" },
      { en: "Tongue", ipa: "/tʌŋ/", vi: "Lưỡi", emoji: "👅" },
      { en: "Neck", ipa: "/nek/", vi: "Cổ", emoji: "🧍" },
      { en: "Elbow", ipa: "/ˈel.bəʊ/", vi: "Khuỷu tay", emoji: "💪" },
      { en: "Hand", ipa: "/hænd/", vi: "Bàn tay", emoji: "✋" },
      { en: "Finger", ipa: "/ˈfɪŋ.ɡə/", vi: "Ngón tay", emoji: "☝️" },
      { en: "Thumb", ipa: "/θʌm/", vi: "Ngón tay cái", emoji: "👍" },
      { en: "Stomach", ipa: "/ˈstʌm.ək/", vi: "Dạ dày", emoji: "🧍" },
      { en: "Leg", ipa: "/leɡ/", vi: "Chân", emoji: "🦵" },
      { en: "Foot", ipa: "/fʊt/", vi: "Bàn chân", emoji: "🦶" },
      { en: "Bone", ipa: "/bəʊn/", vi: "Xương", emoji: "🦴" },
      { en: "Brain", ipa: "/breɪn/", vi: "Não", emoji: "🧠" },
      { en: "Lungs", ipa: "/lʌŋz/", vi: "Phổi", emoji: "🫁" }
    ]
},
{
    id: 10,
    level: "hard",
    title: "Nature",
    emoji: "🌳",
    description: "Discover the wonderful natural world.",
    words: [
      { en: "Mountain", ipa: "/ˈmaʊn.tɪn/", vi: "Ngọn núi", emoji: "⛰️" },
      { en: "River", ipa: "/ˈrɪv.ə/", vi: "Dòng sông", emoji: "🏞️" },
      { en: "Forest", ipa: "/ˈfɒr.ɪst/", vi: "Khu rừng", emoji: "🌲" },
      { en: "Ocean", ipa: "/ˈəʊ.ʃən/", vi: "Đại dương", emoji: "🌊" },
      { en: "Flower", ipa: "/ˈflaʊ.ə/", vi: "Bông hoa", emoji: "🌸" },
      { en: "Cloud", ipa: "/klaʊd/", vi: "Đám mây", emoji: "☁️" },
      { en: "Rainbow", ipa: "/ˈreɪn.bəʊ/", vi: "Cầu vồng", emoji: "🌈" },
      { en: "Volcano", ipa: "/vɒlˈkeɪ.nəʊ/", vi: "Núi lửa", emoji: "🌋" },
      { en: "Island", ipa: "/ˈaɪ.lənd/", vi: "Hòn đảo", emoji: "🏝️" },
      { en: "Desert", ipa: "/ˈdez.ət/", vi: "Sa mạc", emoji: "🏜️" },
      { en: "Beach", ipa: "/biːtʃ/", vi: "Bãi biển", emoji: "🏖️" },
      { en: "Leaf", ipa: "/liːf/", vi: "Chiếc lá", emoji: "🍃" }
    ]
},
{
    id: 11,
    level: "hard",
    title: "Feelings",
    emoji: "😊",
    description: "Discover different feelings and learn how to express them.",
    words: [
      { en: "Happy", ipa: "/ˈhæp.i/", vi: "Vui vẻ", emoji: "😄" },
      { en: "Sad", ipa: "/sæd/", vi: "Buồn", emoji: "😢" },
      { en: "Excited", ipa: "/ɪkˈsaɪ.tɪd/", vi: "Hào hứng", emoji: "🤩" },
      { en: "Tired", ipa: "/taɪəd/", vi: "Mệt mỏi", emoji: "🥱" },
      { en: "Scared", ipa: "/skeəd/", vi: "Sợ hãi", emoji: "😨" },
      { en: "Surprised", ipa: "/səˈpraɪzd/", vi: "Ngạc nhiên", emoji: "😮" },
      { en: "Angry", ipa: "/ˈæŋ.ɡri/", vi: "Tức giận", emoji: "😠" },
      { en: "Worried", ipa: "/ˈwʌr.id/", vi: "Lo lắng", emoji: "😟" },
      { en: "Confused", ipa: "/kənˈfjuːzd/", vi: "Bối rối", emoji: "😕" },
      { en: "Bored", ipa: "/bɔːd/", vi: "Buồn chán", emoji: "😑" },
      { en: "Proud", ipa: "/praʊd/", vi: "Tự hào", emoji: "😌" },
      { en: "Embarrassed", ipa: "/ɪmˈbær.əst/", vi: "Ngượng ngùng", emoji: "😳" }
    ]
},
{
    id: 12,
    level: "hard",
    title: "School Subjects",
    emoji: "📚",
    description: "Discover different school subjects and learn their names in English.",
    words: [
      { en: "Mathematics", ipa: "/ˌmæθ.əˈmæt.ɪks/", vi: "Toán học", emoji: "🔢" },
      { en: "English", ipa: "/ˈɪŋ.ɡlɪʃ/", vi: "Tiếng Anh", emoji: "🔤" },
      { en: "Vietnamese", ipa: "/ˌvjet.nəˈmiːz/", vi: "Tiếng Việt", emoji: "🇻🇳" },
      { en: "Science", ipa: "/ˈsaɪ.əns/", vi: "Khoa học", emoji: "🔬" },
      { en: "History", ipa: "/ˈhɪs.tər.i/", vi: "Lịch sử", emoji: "📜" },
      { en: "Geography", ipa: "/dʒiˈɒɡ.rə.fi/", vi: "Địa lý", emoji: "🌍" },
      { en: "Art", ipa: "/ɑːt/", vi: "Mỹ thuật", emoji: "🎨" },
      { en: "Music", ipa: "/ˈmjuː.zɪk/", vi: "Âm nhạc", emoji: "🎵" },
      { en: "Physical Education", ipa: "/ˌfɪz.ɪ.kəl edʒ.uˈkeɪ.ʃən/", vi: "Giáo dục thể chất", emoji: "⚽" },
      { en: "Computing", ipa: "/kəmˈpjuː.tɪŋ/", vi: "Tin học", emoji: "💻" },
      { en: "Literature", ipa: "/ˈlɪt.rə.tʃə/", vi: "Văn học", emoji: "📖" },
      { en: "Technology", ipa: "/tekˈnɒl.ə.dʒi/", vi: "Công nghệ", emoji: "⚙️" },
      { en: "Biology", ipa: "/baɪˈɒl.ə.dʒi/", vi: "Sinh học", emoji: "🌱" },
      { en: "Physics", ipa: "/ˈfɪz.ɪks/", vi: "Vật lý", emoji: "🧲" },
      { en: "Chemistry", ipa: "/ˈkem.ɪ.stri/", vi: "Hóa học", emoji: "🧪" },
      { en: "Drama", ipa: "/ˈdrɑː.mə/", vi: "Kịch nghệ", emoji: "🎭" },
      { en: "Reading", ipa: "/ˈriː.dɪŋ/", vi: "Đọc", emoji: "📕" },
      { en: "Writing", ipa: "/ˈraɪ.tɪŋ/", vi: "Viết", emoji: "✍️" },
      { en: "Crafts", ipa: "/krɑːfts/", vi: "Thủ công", emoji: "✂️" },
      { en: "Citizenship", ipa: "/ˈsɪt.ɪ.zən.ʃɪp/", vi: "Giáo dục công dân", emoji: "🤝" }
    ]
}

];

// =====================================
// 2. SAVE AND LOAD LEARNING PROGRESS
// =====================================

function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem("littleEnglishProgress")) || {
      completed: [],
      stars: 0
    };
  } catch (error) {
    return { completed: [], stars: 0 };
  }
}

let progress = loadProgress();

function saveProgress() {
  localStorage.setItem("littleEnglishProgress", JSON.stringify(progress));
}

function completeLesson(id, stars) {
  if (!progress.completed.includes(id)) {
    progress.completed.push(id);
    progress.stars += stars;
  }
  saveProgress();
  updateHomeStats();
  updateProgress();
}

// =====================================
// 3. PAGE NAVIGATION
// =====================================

function showPage(pageId) {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.add("hidden");
  });

  const page = document.getElementById(pageId);
  if (page) {
    page.classList.remove("hidden");
  }

  if (pageId === "progress") updateProgress();
  if (pageId === "home") updateHomeStats();
}

// =====================================
// 4. DISPLAY LESSONS
// =====================================

function createLessonCard(lesson) {
  const completed = progress.completed.includes(lesson.id);

  return `
    <div class="lesson-card">
      <div class="card-emoji">${lesson.emoji}</div>
      <h3>${lesson.title}</h3>
      <p>${lesson.description}</p>
      <p>${completed ? "⭐ Completed" : "📖 Ready to learn"}</p>
      <button onclick="openLesson(${lesson.id})">Learn now →</button>
    </div>
  `;
}

function renderLessons() {
  const easy = document.getElementById("easyLessons");
  const medium = document.getElementById("mediumLessons");
  const hard = document.getElementById("hardLessons");
  const homeGrid = document.getElementById("homeLessonsGrid");

  easy.innerHTML = "";
  medium.innerHTML = "";
  hard.innerHTML = "";
  homeGrid.innerHTML = "";

  lessons.forEach(lesson => {
    const card = createLessonCard(lesson);

    if (lesson.level === "easy") easy.innerHTML += card;
    if (lesson.level === "medium") medium.innerHTML += card;
    if (lesson.level === "hard") hard.innerHTML += card;
  });

  homeGrid.innerHTML = `
    <div class="level-card">
      <div class="card-emoji">🟢</div>
      <h3>Easy</h3>
      <p>Start with simple words.</p>
      <button onclick="showPage('lessons')">Explore</button>
    </div>
    <div class="level-card">
      <div class="card-emoji">🟡</div>
      <h3>Medium</h3>
      <p>Learn more everyday words.</p>
      <button onclick="showPage('lessons')">Explore</button>
    </div>
    <div class="level-card">
      <div class="card-emoji">🔴</div>
      <h3>Hard</h3>
      <p>Challenge yourself!</p>
      <button onclick="showPage('lessons')">Explore</button>
    </div>
  `;
}

// =====================================
// 5. BRITISH ENGLISH PRONUNCIATION
// =====================================

function speakWord(word) {
  if (!("speechSynthesis" in window)) {
    alert("Sorry, your browser does not support speech.");
    return;
  }

  window.speechSynthesis.cancel();

  const speech = new SpeechSynthesisUtterance(word);
  speech.lang = "en-GB";
  speech.rate = 0.85;

  const voices = window.speechSynthesis.getVoices();
  const britishVoice = voices.find(voice =>
    voice.lang.toLowerCase() === "en-gb"
  );

  if (britishVoice) {
    speech.voice = britishVoice;
  }

  window.speechSynthesis.speak(speech);
}

// =====================================
// 6. OPEN A LESSON
// =====================================

let currentLesson = null;
let quizQuestions = [];
let quizIndex = 0;
let quizScore = 0;
let quizAnswered = false;

function openLesson(id) {
  currentLesson = lessons.find(lesson => lesson.id === id);
  if (!currentLesson) return;

  showPage("lessonDetail");

  const content = document.getElementById("lessonContent");

  content.innerHTML = `
    <div class="lesson-title">
      <div class="card-emoji">${currentLesson.emoji}</div>
      <h1>${currentLesson.title}</h1>
      <p>${currentLesson.description}</p>
    </div>

    <div class="word-grid">
      ${currentLesson.words.map(word => `
        <div class="word-card">
          <div class="word-picture">${word.emoji}</div>
          <h3>${word.en}</h3>
          <div class="ipa">${word.ipa}</div>
          <p>${word.vi}</p>
          <button class="listen-button"
            onclick="speakWord('${word.en.replace(/'/g, "\\'")}')">
            🔊 Listen
          </button>
        </div>
      `).join("")}
    </div>

    <div class="section-heading">
      <h2>Time to practise! ✏️</h2>
      <p>Answer the questions to finish this lesson.</p>
    </div>
  `;

  startLessonQuiz();
}

// =====================================
// 7. LESSON QUIZ
// =====================================

function shuffle(array) {
  return [...array].sort(() => Math.random() - 0.5);
}

function makeQuestions(words) {
  return shuffle(words).slice(0, 3).map(word => {
    const wrongAnswers = shuffle(
      words.filter(item => item.en !== word.en)
    ).slice(0, 3);

    return {
      question: `What does "${word.en}" mean?`,
      correct: word.vi,
      answers: shuffle([word.vi, ...wrongAnswers.map(item => item.vi)])
    };
  });
}

function startLessonQuiz() {
  quizQuestions = makeQuestions(currentLesson.words);
  quizIndex = 0;
  quizScore = 0;
  quizAnswered = false;

  document.getElementById("lessonQuiz").innerHTML = `
    <div class="quiz-box">
      <p id="questionNumber"></p>
      <h2 id="question"></h2>
      <div id="answers" class="answer-grid"></div>
      <p id="feedback" class="feedback"></p>
      <button id="nextButton" class="main-button hidden"
        onclick="nextLessonQuestion()">Next</button>
    </div>
  `;

  renderLessonQuestion();
}

function renderLessonQuestion() {
  const question = quizQuestions[quizIndex];

  document.getElementById("questionNumber").textContent =
    `Question ${quizIndex + 1} / ${quizQuestions.length}`;

  document.getElementById("question").textContent = question.question;
  document.getElementById("feedback").textContent = "";
  document.getElementById("nextButton").classList.add("hidden");

  const answers = document.getElementById("answers");

  answers.innerHTML = question.answers.map(answer => `
    <button class="answer-button"
      onclick="checkLessonAnswer(this, '${answer.replace(/'/g, "\\'")}')">
      ${answer}
    </button>
  `).join("");

  quizAnswered = false;
}

function checkLessonAnswer(button, answer) {
  if (quizAnswered) return;
  quizAnswered = true;

  const question = quizQuestions[quizIndex];
  const buttons = document.querySelectorAll("#answers button");

  buttons.forEach(item => item.disabled = true);

  if (answer === question.correct) {
    quizScore++;
    document.getElementById("feedback").textContent =
      "🎉 Excellent! That is correct!";
  } else {
    document.getElementById("feedback").textContent =
      `Not quite! The correct answer is: ${question.correct}`;
  }

  document.getElementById("nextButton").classList.remove("hidden");

  if (quizIndex === quizQuestions.length - 1) {
    document.getElementById("nextButton").textContent = "See my result";
  }
}

function nextLessonQuestion() {
  quizIndex++;

  if (quizIndex < quizQuestions.length) {
    renderLessonQuestion();
  } else {
    finishLessonQuiz();
  }
}

function finishLessonQuiz() {
  const stars = quizScore === 3 ? 3 : quizScore === 2 ? 2 : 1;

  completeLesson(currentLesson.id, stars);

  document.getElementById("lessonQuiz").innerHTML = `
    <div class="quiz-box">
      <h2>🎉 Lesson completed!</h2>
      <p>You got ${quizScore} out of 3 questions correct.</p>
      <h2>${"⭐".repeat(stars)}</h2>
      <p>You earned ${stars} star(s)!</p>
      <button class="main-button" onclick="showPage('lessons')">
        Back to lessons
      </button>
    </div>
  `;
}

// =====================================
// 8. WORD QUIZ GAME
// =====================================

let gameQuestions = [];
let gameIndex = 0;
let gameAnswered = false;

function startGame() {
  const allWords = lessons.flatMap(lesson => lesson.words);
  const selected = shuffle(allWords).slice(0, 5);

  gameQuestions = selected.map(word => {
    const wrongAnswers = shuffle(
      allWords.filter(item => item.en !== word.en)
    ).slice(0, 3);

    return {
      word: word,
      answers: shuffle([word, ...wrongAnswers])
    };
  });

  gameIndex = 0;
  document.getElementById("gameArea").style.display = "block";
  renderGameQuestion();
}

function renderGameQuestion() {
  const item = gameQuestions[gameIndex];
  gameAnswered = false;

  document.getElementById("gameQuestion").textContent =
    `What is "${item.word.vi}" in English?`;

  document.getElementById("gameFeedback").textContent = "";
  document.getElementById("gameNext").classList.add("hidden");

  document.getElementById("gameAnswers").innerHTML =
    item.answers.map(answer => `
      <button class="answer-button"
        onclick="checkGameAnswer(this, '${answer.en.replace(/'/g, "\\'")}')">
        ${answer.emoji} ${answer.en}
      </button>
    `).join("");
}

function checkGameAnswer(button, answer) {
  if (gameAnswered) return;
  gameAnswered = true;

  const correct = gameQuestions[gameIndex].word.en;
  const buttons = document.querySelectorAll("#gameAnswers button");

  buttons.forEach(item => item.disabled = true);

  if (answer === correct) {
    document.getElementById("gameFeedback").textContent =
      "🌟 Great job! Correct answer!";
  } else {
    document.getElementById("gameFeedback").textContent =
      `Keep practising! The answer is ${correct}.`;
  }

  document.getElementById("gameNext").classList.remove("hidden");

  if (gameIndex === gameQuestions.length - 1) {
    document.getElementById("gameNext").textContent = "Finish game";
  }
}

function nextGameQuestion() {
  gameIndex++;

  if (gameIndex < gameQuestions.length) {
    renderGameQuestion();
  } else {
    document.getElementById("gameQuestion").textContent =
      "🎊 You finished the game!";
    document.getElementById("gameAnswers").innerHTML = "";
    document.getElementById("gameFeedback").textContent =
      "Well done! Keep learning English every day.";
    document.getElementById("gameNext").classList.add("hidden");
  }
}

// =====================================
// 9. UPDATE HOME STATISTICS
// =====================================

function updateHomeStats() {
  document.getElementById("homeLessons").textContent =
    progress.completed.length;

  document.getElementById("homeStars").textContent =
    progress.stars;

  document.getElementById("homeWords").textContent =
    lessons.reduce((total, lesson) => total + lesson.words.length, 0);
}

// =====================================
// 10. UPDATE PROGRESS PAGE
// =====================================

function updateProgress() {
  document.getElementById("progressCount").textContent =
    progress.completed.length;

  document.getElementById("progressStars").textContent =
    progress.stars;

  const percentage = (progress.completed.length / lessons.length) * 100;

  document.getElementById("totalBar").style.width =
    `${percentage}%`;

  document.getElementById("badge1").textContent =
    progress.completed.length >= 1 ? "🏅 First lesson" : "🔒 First lesson";

  document.getElementById("badge2").textContent =
    progress.completed.length >= 5 ? "🏅 5 lessons" : "🔒 5 lessons";

  document.getElementById("badge3").textContent =
    progress.completed.length >= 10 ? "🏅 10 lessons" : "🔒 10 lessons";

  const list = document.getElementById("completedList");

  const completedLessons = lessons.filter(lesson =>
    progress.completed.includes(lesson.id)
  );

  if (completedLessons.length === 0) {
    list.innerHTML = "<li>You have not completed any lessons yet. Start learning!</li>";
  } else {
    list.innerHTML = completedLessons.map(lesson =>
      `<li>⭐ ${lesson.title}</li>`
    ).join("");
  }
}

// =====================================
// 11. START WEBSITE
// =====================================

document.addEventListener("DOMContentLoaded", () => {
  renderLessons();
  updateHomeStats();
  updateProgress();
  showPage("home");
});

// =====================================
// LITTLE ENGLISH AI TUTOR
// =====================================

// 1. OPEN AND CLOSE CHAT

function toggleAIChat() {

  const chat = document.getElementById("aiChat");
  const button = document.getElementById("aiToggle");

  chat.classList.toggle("hidden");

  const isOpen = !chat.classList.contains("hidden");

  button.textContent = isOpen ? "✕" : "🤖";
  button.setAttribute("aria-expanded", String(isOpen));

  if (isOpen) {
    document.getElementById("aiInput").focus();
  }
}


// 2. DISPLAY CHAT MESSAGES

function addAIMessage(message, type, speakText = "") {

  const messages = document.getElementById("aiMessages");

  const bubble = document.createElement("div");

  bubble.className = "ai-message " + type;

  bubble.textContent = message;

  if (speakText) {

    const listen = document.createElement("button");

    listen.className = "ai-listen";
    listen.textContent = "🔊 Listen";

    listen.addEventListener("click", function() {
      speakWord(speakText);
    });

    bubble.appendChild(listen);
  }

  messages.appendChild(bubble);

  messages.scrollTop = messages.scrollHeight;
}


// 3. NORMALISE TEXT

function normalizeAI(text) {

  return String(text)
    .toLowerCase()
    .normalize("NFC")
    .replace(/[?!.,:;]+$/g, "")
    .trim();
}


// 4. GET WORDS FROM EXISTING LESSONS

function getAIWords() {

  return lessons.flatMap(lesson =>
    lesson.words.map(word => ({
      en: word.en,
      ipa: word.ipa,
      vi: word.vi,
      emoji: word.emoji,
      topic: lesson.title
    }))
  );
}


// 5. FIND VOCABULARY

function findAIWord(text) {

  let query = normalizeAI(text);

  query = query
    .replace(/^what does\s+/, "")
    .replace(/\s+mean$/, "")
    .replace(/^what is\s+/, "")
    .replace(/^nghĩa của\s+/, "")
    .replace(/^dịch từ\s+/, "")
    .replace(/^dịch\s+/, "")
    .replace(/^từ\s+/, "")
    .replace(/\s+là gì$/, "")
    .replace(/^["']|["']$/g, "")
    .trim();

  const words = getAIWords();

  return words.find(word =>
    normalizeAI(word.en) === query ||
    normalizeAI(word.vi) === query
  );
}


// 6. WRITING CORRECTION RULES

function checkAIWriting(text) {

  let corrected = text.trim();

  const explanations = [];

  const rules = [
    {
      pattern: /\bI has\b/gi,
      replacement: "I have",
      explanation: "Với chủ ngữ I, dùng have thay vì has."
    },
    {
      pattern: /\bI is\b/gi,
      replacement: "I am",
      explanation: "Với chủ ngữ I, dùng am."
    },
    {
      pattern: /\bHe are\b/gi,
      replacement: "He is",
      explanation: "Với chủ ngữ He, dùng is."
    },
    {
      pattern: /\bShe are\b/gi,
      replacement: "She is",
      explanation: "Với chủ ngữ She, dùng is."
    },
    {
      pattern: /\bThey is\b/gi,
      replacement: "They are",
      explanation: "Với chủ ngữ They, dùng are."
    },
    {
      pattern: /\bWe is\b/gi,
      replacement: "We are",
      explanation: "Với chủ ngữ We, dùng are."
    },
    {
      pattern: /\bYou is\b/gi,
      replacement: "You are",
      explanation: "Với chủ ngữ You, dùng are."
    },
    {
      pattern: /\bHe have\b/gi,
      replacement: "He has",
      explanation: "Với chủ ngữ He, dùng has."
    },
    {
      pattern: /\bShe have\b/gi,
      replacement: "She has",
      explanation: "Với chủ ngữ She, dùng has."
    },
    {
      pattern: /\bHe go\b/gi,
      replacement: "He goes",
      explanation: "Ở câu khẳng định hiện tại đơn, He đi với goes."
    },
    {
      pattern: /\bShe go\b/gi,
      replacement: "She goes",
      explanation: "Ở câu khẳng định hiện tại đơn, She đi với goes."
    },
    {
      pattern: /\bI likes\b/gi,
      replacement: "I like",
      explanation: "Với chủ ngữ I, động từ like không thêm s."
    },
    {
      pattern: /\ba apple\b/gi,
      replacement: "an apple",
      explanation: "Dùng an trước apple vì bắt đầu bằng âm nguyên âm."
    },
    {
      pattern: /\ba elephant\b/gi,
      replacement: "an elephant",
      explanation: "Dùng an trước elephant."
    }
  ];

  rules.forEach(rule => {

    const newText = corrected.replace(
      rule.pattern,
      rule.replacement
    );

    if (newText !== corrected) {
      corrected = newText;
      explanations.push(rule.explanation);
    }

  });

  // Capitalise the first letter

  corrected =
    corrected.charAt(0).toUpperCase() +
    corrected.slice(1);

  if (explanations.length === 0) {

    return {
      text:
        "Good effort! 🌟\n\n" +
        "Mình chưa phát hiện lỗi thuộc các quy tắc đã học.\n\n" +
        "Điều này không có nghĩa là câu chắc chắn đúng hoàn toàn. " +
        "Bạn có thể nhờ giáo viên kiểm tra thêm nhé!"
    };
  }

  return {
    text:
      "Good try! 🌟\n\n" +
      "❌ Original: " + text + "\n\n" +
      "✅ Suggested correction: " + corrected + "\n\n" +
      "💡 Explanation:\n" +
      explanations.join("\n") +
      "\n\nKeep practising!",
    speak: corrected
  };
}


// 7. CHAT MODE AND PRACTICE STATE

let aiMode = "";
let aiPractice = null;


// 8. GENERATE PRACTICE QUESTION

function makeAIPractice() {

  const words = getAIWords();

  if (words.length === 0) {
    return {
      text: "Chưa có dữ liệu từ vựng để luyện tập."
    };
  }

  aiPractice = words[
    Math.floor(Math.random() * words.length)
  ];

  aiMode = "practice";

  return {
    text:
      "🎯 Let's practise!\n\n" +
      "What does \"" +
      aiPractice.en +
      "\" mean?\n\n" +
      "Hãy nhập nghĩa tiếng Việt của từ này.",
    speak: aiPractice.en
  };
}


// 9. GENERATE TUTOR RESPONSE

function getAIResponse(message) {

  const text = normalizeAI(message);

  // VOCABULARY BUTTON

  if (text === "vocabulary") {

    aiMode = "vocabulary";

    return {
      text:
        "📚 Vocabulary Time!\n\n" +
        "Bạn muốn học từ nào?\n\n" +
        "Hãy nhập một từ tiếng Anh hoặc tiếng Việt " +
        "có trong các bài học.\n\n" +
        "Ví dụ: Beautiful, Mother, Schoolbag, Mountain."
          .replace("Beautiful, ", "")
    };
  }


  // PRONUNCIATION BUTTON

  if (text === "pronunciation") {

    aiMode = "pronunciation";

    return {
      text:
        "🔊 British English Pronunciation\n\n" +
        "Hãy nhập từ muốn nghe phát âm.\n\n" +
        "Ví dụ: Geography, Mathematics hoặc Rabbit."
    };
  }


  // GRAMMAR BUTTON

  if (text === "grammar") {

    aiMode = "grammar";

    return {
      text:
        "✏️ Let's learn grammar!\n\n" +
        "Bạn có thể học:\n\n" +
        "1. Am, Is, Are\n" +
        "2. Have, Has\n" +
        "3. A, An\n" +
        "4. Present Simple\n\n" +
        "Hãy nhập tên chủ đề muốn học."
    };
  }


  // WRITING BUTTON

  if (text === "writing") {

    aiMode = "writing";

    return {
      text:
        "📝 Let's practise writing!\n\n" +
        "Hãy viết một câu tiếng Anh ngắn.\n\n" +
        "Ví dụ: I has a dog.\n\n" +
        "Mình sẽ kiểm tra một số lỗi ngữ pháp cơ bản."
    };
  }


  // PRACTICE BUTTON

  if (text === "practice") {

    return makeAIPractice();
  }


  // LEARNING TIPS

  if (text === "tips") {

    aiMode = "";

    return {
      text:
        "🌟 Learning Tips!\n\n" +
        "1. Học 5 từ mới mỗi ngày.\n" +
        "2. Nghe mỗi từ và đọc lại 3 lần.\n" +
        "3. Đặt câu với từ vừa học.\n" +
        "4. Chơi trò chơi để ôn tập.\n" +
        "5. Nghỉ ngơi khi cảm thấy mệt.\n\n" +
        "Little steps, big dreams! 🌈"
    };
  }


  // GREETINGS

  if (["hello", "hi", "xin chào"].includes(text)) {

    return {
      text:
        "Hello! 😊\n\n" +
        "Nice to meet you!\n" +
        "Rất vui được gặp bạn."
    };
  }


  // GRAMMAR: AM, IS, ARE

  if (
    text === "am" ||
    text === "is" ||
    text === "are" ||
    text.includes("am, is, are") ||
    text.includes("am is are")
  ) {

    return {
      text:
        "📚 Verb TO BE\n\n" +
        "I + am\n" +
        "He / She / It + is\n" +
        "You / We / They + are\n\n" +
        "Examples:\n" +
        "I am happy.\n" +
        "She is my sister.\n" +
        "They are students."
    };
  }


  // GRAMMAR: HAVE AND HAS

  if (
    text === "have" ||
    text === "has" ||
    text.includes("have has") ||
    text.includes("have, has")
  ) {

    return {
      text:
        "📚 HAVE and HAS\n\n" +
        "I / You / We / They + have\n" +
        "He / She / It + has\n\n" +
        "Examples:\n" +
        "I have a book.\n" +
        "She has a pencil."
    };
  }


  // GRAMMAR: A AND AN

  if (
    text === "a an" ||
    text === "a, an"
  ) {

    return {
      text:
        "📚 A and AN\n\n" +
        "A: trước âm phụ âm.\n" +
        "An: trước âm nguyên âm.\n\n" +
        "Examples:\n" +
        "A dog 🐶\n" +
        "A book 📚\n" +
        "An apple 🍎\n" +
        "An elephant 🐘"
    };
  }


  // GRAMMAR: PRESENT SIMPLE

  if (
    text.includes("present simple") ||
    text.includes("hiện tại đơn")
  ) {

    return {
      text:
        "📚 Present Simple\n\n" +
        "Thì hiện tại đơn diễn tả thói quen " +
        "hoặc sự thật.\n\n" +
        "I / You / We / They + động từ nguyên mẫu.\n" +
        "He / She / It + động từ thêm s hoặc es " +
        "(câu khẳng định).\n\n" +
        "Examples:\n" +
        "I go to school.\n" +
        "She goes to school.\n" +
        "He plays football."
    };
  }


  // CHECK PRACTICE ANSWER

  if (aiMode === "practice" && aiPractice) {

    const correct = normalizeAI(aiPractice.vi);

    const accepted = correct
      .split("/")
      .map(item => item.trim());

    const isCorrect =
      text === correct ||
      accepted.includes(text);

    const answer = aiPractice;

    aiPractice = null;
    aiMode = "";

    if (isCorrect) {

      return {
        text:
          "🎉 Excellent!\n\n" +
          "Bạn trả lời đúng rồi!\n\n" +
          answer.en + " = " + answer.vi +
          "\n\nNhấn Practice để làm câu tiếp theo.",
        speak: answer.en
      };
    }

    return {
      text:
        "💡 Đáp án trong bài học là:\n\n" +
        answer.en + " = " + answer.vi +
        "\n\nNếu bạn dùng từ đồng nghĩa, hãy nhờ giáo viên kiểm tra thêm.\n" +
        "Keep practising!",
      speak: answer.en
    };
  }


  // WRITING MODE

  if (aiMode === "writing") {

    return checkAIWriting(message);
  }


  // PRONUNCIATION REQUEST

  if (
    aiMode === "pronunciation" ||
    text.startsWith("phát âm ") ||
    text.startsWith("pronounce ")
  ) {

    const wordText = message
      .replace(/^phát âm\s+/i, "")
      .replace(/^pronounce\s+/i, "")
      .trim();

    const word = findAIWord(wordText);

    if (word) {

      return {
        text:
          "🔊 " + word.en + "\n\n" +
          "IPA: " + word.ipa + "\n" +
          "Meaning: " + word.vi +
          "\n\nNhấn Listen để nghe và đọc lại.",
        speak: word.en
      };
    }

    return {
      text:
        "Mình chưa tìm thấy từ này trong bài học.\n\n" +
        "Bạn hãy thử một từ khác nhé!"
    };
  }


  // VOCABULARY LOOKUP

  const word = findAIWord(message);

  if (word) {

    return {
      text:
        "📖 " + word.en + "\n\n" +
        "Pronunciation: " + word.ipa + "\n" +
        "Meaning: " + word.vi + "\n" +
        "Topic: " + word.topic +
        "\n\nGreat job learning new words! ⭐",
      speak: word.en
    };
  }


  // DIRECT WRITING REQUEST

  if (
    text.startsWith("sửa câu ") ||
    text.startsWith("check ")
  ) {

    const sentence = message
      .replace(/^sửa câu\s+/i, "")
      .replace(/^check\s+/i, "");

    return checkAIWriting(sentence);
  }


  // THANK YOU

  if (
    text === "thank you" ||
    text === "thanks" ||
    text === "cảm ơn"
  ) {

    return {
      text:
        "You're welcome! 💜\n\n" +
        "Keep learning and keep shining!"
    };
  }


  // DEFAULT RESPONSE

  return {
    text:
      "🤖 Mình chưa hiểu câu hỏi này.\n\n" +
      "Mình có thể giúp bạn:\n\n" +
      "📚 Tra từ vựng trong bài học\n" +
      "🔊 Nghe phát âm\n" +
      "✏️ Học ngữ pháp cơ bản\n" +
      "📝 Kiểm tra một số lỗi viết câu\n" +
      "🎯 Luyện tập từ vựng\n\n" +
      "Hãy chọn một nút bên dưới nhé!"
  };

}


// 10. SEND MESSAGE

function sendAIMessage() {

  const input = document.getElementById("aiInput");

  const message = input.value.trim();

  if (!message) return;

  addAIMessage(message, "user");

  input.value = "";

  const response = getAIResponse(message);

  addAIMessage(
    response.text,
    "bot",
    response.speak || ""
  );

  input.focus();
}


// 11. QUICK QUESTION BUTTONS

function quickAI(question) {

  aiMode = "";
  aiPractice = null;

  const input = document.getElementById("aiInput");

  input.value = question;

  sendAIMessage();
}


// 12. SEND WITH ENTER KEY

function handleAIEnter(event) {

  if (event.key === "Enter" && !event.isComposing) {

    event.preventDefault();

    sendAIMessage();
  }
}

// =====================================
// END LITTLE ENGLISH AI TUTOR
// =====================================
