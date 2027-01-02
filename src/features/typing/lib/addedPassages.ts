/**
 * Added text: everyday, stories, knowledge, safety and news-style pieces
 * (original; the news-style events are invented), Hindi passages and code
 * snippets. Migration 20270102000000 inserts the same rows into existing
 * databases; a test keeps the two identical.
 */
import type { CodeLanguage, Difficulty } from "@/lib/constants";

const snippet = (...lines: string[]) => lines.join("\n");

export const addedEnglish: readonly {
  content: string;
  difficulty: Difficulty;
  category: string;
}[] = [
  {
    difficulty: "beginner",
    category: "common",
    content:
      "The morning was cool and quiet when we set out for a walk. The shops were still closed, and only a few people were on the road. A dog slept near the bus stop while the sun slowly came up behind the hills.",
  },
  {
    difficulty: "beginner",
    category: "common",
    content:
      "My sister likes to cook on Sunday. She washes the rice, cuts the onions and sets a big pot on the stove. Soon the whole house smells good, and everyone finds a reason to come into the kitchen and ask when lunch will be ready.",
  },
  {
    difficulty: "beginner",
    category: "common",
    content:
      "A small garden can give a lot of joy. You can grow mint, chillies and a few flowers in old pots. Water them in the evening, give them some sun, and watch for new leaves. Even one healthy plant makes a window look alive.",
  },
  {
    difficulty: "beginner",
    category: "common",
    content:
      "When you learn something new, it is normal to feel slow. Keep going for a few minutes each day. After a while the hard parts start to feel easy, and you may not even remember why they seemed so difficult at first.",
  },
  {
    difficulty: "beginner",
    category: "common",
    content:
      "The train was late, so we sat on a bench and talked. A man sold hot tea in paper cups. Children counted the coaches of every goods train that went by. By the time our train came, none of us minded the wait.",
  },
  {
    difficulty: "beginner",
    category: "common",
    content:
      "It rained all night, and the road to school was full of puddles. The little ones jumped over some and stepped right into others. Their shoes were wet and muddy, but their faces were bright, and they had a story to tell their friends.",
  },
  {
    difficulty: "beginner",
    category: "common",
    content:
      "Our village has one old tree that everybody knows. People meet under it, wait for the bus there and give it as a landmark to strangers. In summer its shade is the coolest place to sit, and in winter its bare branches hold many birds.",
  },
  {
    difficulty: "beginner",
    category: "common",
    content:
      "Before you go to bed, take a minute to think about the day. What went well? What would you like to change? Write down one small task for tomorrow. A short list made at night can make the next morning calm and clear.",
  },
  {
    difficulty: "beginner",
    category: "common",
    content:
      "I keep a bottle of water on my desk and drink from it through the day. It is an easy habit, yet I used to forget it all the time. Now the bottle is the first thing I fill when I sit down to work.",
  },
  {
    difficulty: "beginner",
    category: "common",
    content:
      "We planned a picnic by the river and packed bread, fruit and a flask of tea. The wind kept lifting the corners of our mat, so we held them down with smooth stones. We came home tired, happy and a little sunburnt.",
  },
  {
    difficulty: "intermediate",
    category: "business",
    content:
      "A good meeting starts before anyone enters the room. Share the goal in advance, invite only the people who can help, and decide who will take notes. End by stating what was agreed, who will do it and by when. Without that last step, even a lively discussion often changes nothing.",
  },
  {
    difficulty: "intermediate",
    category: "business",
    content:
      "Replying quickly is useful, but replying clearly is better. Read the whole message before you answer, respond to every question it raises, and say plainly what will happen next. If you do not yet know the answer, say so and give a date by which you expect to have it.",
  },
  {
    difficulty: "intermediate",
    category: "business",
    content:
      "Customers rarely remember every detail of a service, but they do remember how a problem was handled. An honest explanation, a realistic promise and a follow-up call can turn a complaint into lasting trust. Excuses and silence, on the other hand, usually cost far more than the original mistake.",
  },
  {
    difficulty: "intermediate",
    category: "business",
    content:
      "Small teams succeed when work is visible. A shared list that shows what is planned, what is in progress and what is finished saves many interruptions. It also makes it easier to notice when one person is carrying too much, before the pressure turns into missed deadlines.",
  },
  {
    difficulty: "intermediate",
    category: "technical",
    content:
      "A backup is only as good as your ability to restore it. Many teams copy their data every night and never test the copies. A short practice run, done a few times a year, reveals missing files, wrong passwords and slow steps while there is still time to fix them calmly.",
  },
  {
    difficulty: "intermediate",
    category: "technical",
    content:
      "Version control keeps a history of every change in a project. Small commits with clear messages help you find when a problem appeared and why a decision was made. Branches let several people work at once, and reviews give each change a second pair of eyes before it reaches everyone.",
  },
  {
    difficulty: "intermediate",
    category: "technical",
    content:
      "A web page should be usable before it is beautiful. Text needs enough contrast to be read in bright light, buttons need to be large enough to tap, and every control should work from a keyboard. These choices help people with disabilities, and they make the page pleasant for everyone else too.",
  },
  {
    difficulty: "intermediate",
    category: "technical",
    content:
      "Passwords are safest when each account has its own. A password manager can create long random ones and remember them for you, so you only need to protect one strong phrase. Turning on a second step at sign-in adds another barrier, even if your password is ever exposed.",
  },
  {
    difficulty: "intermediate",
    category: "technical",
    content:
      "Caching stores the result of slow work so that it can be reused. A fast answer is welcome, but an old answer can mislead. Deciding how long to keep a value, and when to throw it away, is often harder than adding the cache in the first place.",
  },
  {
    difficulty: "intermediate",
    category: "technical",
    content:
      "When a program fails, the first clue is often in the error message. Read it slowly, note the file and line it mentions, and try to repeat the failure with the smallest possible input. Change one thing at a time, so that you know which change actually made the difference.",
  },
  {
    difficulty: "intermediate",
    category: "common",
    content:
      "Reading aloud is a simple way to check your own writing. Your ear notices the sentence that runs too long and the word that appears three times in one paragraph. If you run out of breath halfway through a line, your reader is probably getting tired there as well.",
  },
  {
    difficulty: "intermediate",
    category: "common",
    content:
      "Maps once had to be folded, turned and argued over. Today a phone tells us where to go, one turn at a time. It is convenient, yet we learn less about the places we pass. Now and then it is worth looking around and remembering the way for yourself.",
  },
  {
    difficulty: "intermediate",
    category: "common",
    content:
      "A hobby does not need to earn money to be worth your time. Sketching, baking, fixing an old radio or growing vegetables can rest the part of the mind that worries about results. The pleasure comes from paying close attention to one thing and slowly getting better at it.",
  },
  {
    difficulty: "intermediate",
    category: "common",
    content:
      "Mountain roads teach patience. A journey that looks short on a map may take a whole afternoon, with sharp bends, narrow bridges and a herd of sheep that is in no hurry at all. Drivers who know the route slow down early and sound the horn before every blind corner.",
  },
  {
    difficulty: "intermediate",
    category: "common",
    content:
      "Saving money is easier when it happens first rather than last. Setting aside a small amount on the day you are paid leaves you free to spend the rest without guilt. The sum matters less than the habit, which can grow as your income does.",
  },
  {
    difficulty: "intermediate",
    category: "business",
    content:
      "Feedback works best when it is specific and timely. Describe what you saw, explain its effect and suggest what could be done differently. Praise deserves the same care as criticism, because people repeat what they know was valued, and a vague compliment tells them very little.",
  },
  {
    difficulty: "intermediate",
    category: "business",
    content:
      "Estimates are guesses, and it helps to treat them that way. Break a large task into smaller steps, say which parts you have done before, and name the things that could slow you down. A range with a short reason is more useful than a single confident date.",
  },
  {
    difficulty: "intermediate",
    category: "technical",
    content:
      "A database index works like the index of a book. Instead of reading every page, the system looks up where the matching rows are kept. Reading becomes faster, but every new record must also update the index, so adding one for every column is rarely a wise choice.",
  },
  {
    difficulty: "intermediate",
    category: "technical",
    content:
      "An interface that two programs share is a kind of promise. Changing the name of a field may look harmless to the author, yet it can break software that depends on it. Adding new fields is usually safe; removing old ones needs notice, a plan and some patience.",
  },
  {
    difficulty: "intermediate",
    category: "common",
    content:
      "Learning a second language opens more than a door to new words. You notice how other people greet each other, what they joke about and which ideas need a whole sentence to explain. Mistakes are part of the journey, and most listeners are kinder about them than we expect.",
  },
  {
    difficulty: "advanced",
    category: "technical",
    content:
      "Distributed systems must cope with a simple but stubborn fact: a message that receives no reply may have been lost, delayed or processed successfully. Designing operations so that repeating them is harmless, and recording which requests have already been handled, prevents duplicate charges, duplicate emails and many other expensive surprises.",
  },
  {
    difficulty: "advanced",
    category: "technical",
    content:
      "Performance work should begin with measurement rather than intuition. Profiling frequently reveals that the suspected bottleneck is insignificant, while an overlooked loop, an unnecessary network round trip or an unindexed query dominates the total time. Optimizing without evidence tends to complicate the code and leave the experience unchanged.",
  },
  {
    difficulty: "advanced",
    category: "academic",
    content:
      "Scientific conclusions are provisional by design. A single study, however carefully conducted, may reflect chance, an unnoticed bias or conditions that do not apply elsewhere. Confidence grows when independent researchers, using different methods and samples, arrive at compatible results and openly report the evidence that contradicts them.",
  },
  {
    difficulty: "advanced",
    category: "academic",
    content:
      "Memory is not a recording that can be replayed without alteration. Each recollection is partly reconstructed, influenced by later conversations, expectations and emotions. Students who test themselves repeatedly, spacing their sessions over several weeks, generally retain considerably more than those who reread the same chapter the night before an examination.",
  },
  {
    difficulty: "advanced",
    category: "business",
    content:
      "Organizations often reward visible urgency more generously than quiet prevention. The engineer who rescues a failing system at midnight receives applause, whereas the colleague whose careful maintenance ensured that nothing failed may go unnoticed. Sustainable teams deliberately acknowledge both, and they budget time for work whose success is invisible.",
  },
  {
    difficulty: "advanced",
    category: "common",
    content:
      "Architecture in mountainous regions reflects centuries of practical observation. Thick walls of stone and timber moderate sudden changes in temperature, steeply pitched roofs shed heavy snow, and small south-facing windows capture warmth. Many contemporary buildings, designed without comparable attention to climate, depend expensively on heaters and air conditioning instead.",
  },
  {
    difficulty: "advanced",
    category: "technical",
    content:
      "Encryption protects information in transit, but it cannot compensate for careless handling at either end. A message that travels securely may still be stored in plain text, copied into logs or displayed to the wrong person. Meaningful security considers the entire lifecycle of data, including its eventual deletion.",
  },
  {
    difficulty: "advanced",
    category: "academic",
    content:
      "Economists distinguish between the price of something and its opportunity cost, which is the value of the best alternative surrendered to obtain it. An evening spent on one commitment cannot simultaneously be spent on another, and recognising this trade-off encourages decisions that are more deliberate than habitual.",
  },
  {
    difficulty: "advanced",
    category: "business",
    content:
      "Negotiation is rarely a contest in which one side's gain must equal the other's loss. Parties frequently value delivery dates, payment schedules and long-term guarantees quite differently. Asking thoughtful questions about underlying interests uncovers exchanges that leave both sides better off than an inflexible argument over a single number.",
  },
  {
    difficulty: "advanced",
    category: "common",
    content:
      "Public libraries perform a remarkably ambitious function with modest resources. Beyond lending books, they offer quiet rooms, internet access, assistance with unfamiliar forms and a place where nobody is expected to purchase anything. Their value is difficult to calculate precisely, which is partly why it is so easily underestimated.",
  },
  {
    difficulty: "intermediate",
    category: "common",
    content:
      "Walking is one of the gentlest forms of exercise. It needs no special equipment, fits into most days and gives the mind room to wander. Many people find that a problem which seemed stubborn at the desk looks smaller after twenty minutes outside.",
  },
  {
    difficulty: "intermediate",
    category: "common",
    content:
      "A festival begins long before the day itself. Houses are cleaned, sweets are made in large batches and relatives call to say which train they will take. When the lamps are finally lit, the work is forgotten, and what remains is the noise of a full house.",
  },
  {
    difficulty: "beginner",
    category: "common",
    content:
      "The old clock in the hall runs five minutes fast. No one fixes it, because it helps us leave on time. My father winds it every Sunday and listens to it for a moment, as if he is asking how its week has been.",
  },
  {
    difficulty: "intermediate",
    category: "technical",
    content:
      "Good names save more time than clever tricks. A function called sendReminderEmail tells the next reader what to expect, while one called process hides everything. Code is read far more often than it is written, so a few extra letters are usually a fair price.",
  },
  {
    difficulty: "intermediate",
    category: "business",
    content:
      "Working from home can be productive when the day has clear edges. A fixed place to sit, a planned break and a short note to colleagues at the end of the afternoon help separate work from rest. Without them, the laptop has a way of staying open all evening.",
  },
  {
    difficulty: "intermediate",
    category: "stories",
    content:
      "The shopkeeper found a wallet on the counter after closing time. It held a little money, a bus pass and a faded photograph of a baby. Instead of waiting, he walked across town to the address on the pass. The old woman who opened the door looked at the photograph first, and then she began to cry.",
  },
  {
    difficulty: "intermediate",
    category: "stories",
    content:
      "Meera had practised the speech for a week, but when she reached the stage her mind went blank. She saw her grandfather in the third row, slowly nodding as he did when she was small. She took one breath, forgot the notes and simply told them why the library mattered to her.",
  },
  {
    difficulty: "intermediate",
    category: "stories",
    content:
      "Every evening the lighthouse keeper wrote one line in his book about the sea. For years nobody read it. When a storm damaged the harbour, engineers opened the book and found a patient record of tides, winds and waves that no machine had thought to collect.",
  },
  {
    difficulty: "intermediate",
    category: "stories",
    content:
      "Arjun planted a mango seed behind the house when he was seven. He checked it each morning, grew bored within a month and forgot all about it. Twelve summers later he came home from the city and stood in its shade while his mother handed him the first ripe fruit.",
  },
  {
    difficulty: "intermediate",
    category: "stories",
    content:
      "The last bus to the village broke down just after sunset. Strangers who had not spoken for two hours suddenly shared biscuits, phone batteries and advice. When a truck finally stopped to help, they climbed aboard laughing, and one of them promised to send everyone a wedding invitation.",
  },
  {
    difficulty: "intermediate",
    category: "knowledge",
    content:
      "An octopus has three hearts. Two of them push blood through the gills, and the third sends it around the rest of the body. Its blood is blue because it carries oxygen with copper rather than iron, which helps the animal survive in cold water with little oxygen.",
  },
  {
    difficulty: "intermediate",
    category: "knowledge",
    content:
      "Sunlight takes a little over eight minutes to reach the Earth. When you watch a sunset, you are seeing light that left the Sun before you began watching. The night sky is older still, since light from many stars has travelled for hundreds or even thousands of years.",
  },
  {
    difficulty: "intermediate",
    category: "knowledge",
    content:
      "Bamboo looks like a tree, but it belongs to the grass family. Some kinds grow remarkably fast, adding many centimetres in a single day. Because it regrows from its roots after cutting, it is widely used for furniture, scaffolding, baskets and even food.",
  },
  {
    difficulty: "intermediate",
    category: "knowledge",
    content:
      "Bees tell each other where to find flowers by dancing. A returning worker moves in a figure of eight, and the angle of the middle run shows the direction relative to the Sun. The longer she waggles, the farther away the food is likely to be.",
  },
  {
    difficulty: "beginner",
    category: "health",
    content:
      "If you sit for long hours, give your eyes and back a short rest. Every twenty minutes, look at something far away for twenty seconds. Stand up once an hour, stretch your arms and drink some water. These small breaks can leave you less tired at the end of the day.",
  },
  {
    difficulty: "beginner",
    category: "money",
    content:
      "Before you buy something costly, wait for a day. Ask yourself if you will still use it next month and what else that money could do. Many wants fade overnight. The ones that remain are usually worth planning for, and you will enjoy them more.",
  },
  {
    difficulty: "intermediate",
    category: "safety",
    content:
      "No bank needs your one-time password over the phone. If a caller sounds urgent, threatens to block your account or asks you to install an app, end the call. Then contact the bank using the number printed on your card, never one that the caller provides.",
  },
  {
    difficulty: "intermediate",
    category: "news",
    content:
      "Students in a small hill town have started a weekend repair club. Volunteers bring broken lamps, toys and radios, and older residents show them how to open, test and mend each one. The organisers say the aim is to waste less and to pass on practical skills.",
  },
  {
    difficulty: "intermediate",
    category: "news",
    content:
      "A neighbourhood library has begun lending seeds along with books. Members take a packet in spring, grow the plants at home and return a few fresh seeds after harvest. Beans, marigolds and coriander have proved the most popular, and a second shelf is already planned.",
  },
  {
    difficulty: "intermediate",
    category: "news",
    content:
      "Residents of one street have agreed to keep it free of cars every Sunday morning. Children ride bicycles, neighbours set out chairs and a local band practises near the corner. Shopkeepers, who first feared losing business, now report a steady stream of visitors on foot.",
  },
];

export const addedHindi: readonly string[] = [
  "सुबह की चाय के साथ अखबार पढ़ना कई घरों की पुरानी आदत है। दादाजी पहले खेल की खबरें देखते हैं और फिर मौसम का हाल पढ़ते हैं। कोई खबर पसंद आ जाए तो पूरे घर को सुनाते हैं। धीरे धीरे बच्चे भी पास बैठकर पढ़ने लगते हैं।",
  "एक अच्छा दोस्त हर बात पर हां नहीं कहता। जब हम गलत रास्ते पर होते हैं, तब वह साफ साफ बता देता है। उसकी बात उस समय बुरी लग सकती है, पर बाद में उसी के लिए धन्यवाद कहने का मन करता है। ऐसे रिश्ते समय के साथ और मजबूत होते हैं।",
  "सर्दियों की धूप का आनंद सबसे अलग होता है। लोग छत पर चटाई बिछाकर बैठते हैं, कोई स्वेटर बुनता है तो कोई मूंगफली छीलता है। बातों बातों में दोपहर निकल जाती है। सूरज ढलते ही सब अपना सामान समेटकर अंदर चले जाते हैं।",
  "पानी की बचत घर से ही शुरू होती है। दांत साफ करते समय नल बंद रखें और टपकते नल को तुरंत ठीक कराएं। सब्जी धोने के बाद बचा पानी पौधों में डाला जा सकता है। ये काम छोटे लगते हैं, लेकिन पूरे साल में बहुत पानी बच जाता है।",
  "पुस्तकालय में बैठकर पढ़ने का अपना सुख है। चारों ओर शांति होती है और हर अलमारी में कोई नई दुनिया रखी रहती है। वहां आने वाले लोग एक दूसरे को जानते भी नहीं, फिर भी सबका उद्देश्य एक जैसा होता है। ऐसी जगहें हर शहर में होनी चाहिए।",
  "खाना बनाना केवल पेट भरने का काम नहीं है। उसमें धैर्य, अंदाज और थोड़ा प्रयोग भी शामिल होता है। मां बिना तौले मसाले डालती हैं और स्वाद हर बार वही रहता है। जब हम उनसे पूछते हैं तो वे मुस्कुराकर कहती हैं कि हाथ को सब याद है।",
  "साइकिल चलाना सेहत और पर्यावरण दोनों के लिए अच्छा है। छोटी दूरी के लिए गाड़ी निकालने की जरूरत नहीं पड़ती और पैसे भी बचते हैं। सुबह की सवारी से शरीर में ताजगी आती है। बस सड़क पर सावधानी रखना और हेलमेट पहनना न भूलें।",
  "किसी नए काम को शुरू करते समय डर लगना स्वाभाविक है। पहला कदम छोटा रखें और हर दिन थोड़ा आगे बढ़ें। गलती हो तो खुद को कोसने के बजाय कारण समझें। कुछ महीनों बाद पीछे मुड़कर देखेंगे तो अपनी प्रगति पर हैरानी होगी।",
  "पहाड़ी गांवों में घर अक्सर पत्थर और लकड़ी से बनाए जाते हैं। मोटी दीवारें सर्दी में गरमी बनाए रखती हैं और गर्मी में ठंडक देती हैं। ढलवां छत पर बर्फ ज्यादा देर नहीं टिकती। पुराने कारीगर मौसम को देखकर ही घर की दिशा तय करते थे।",
  "मोबाइल फोन ने दूरियां कम कर दी हैं, पर पास बैठे लोग कभी कभी दूर हो जाते हैं। खाने की मेज पर फोन अलग रख दें तो बातचीत अपने आप लौट आती है। दिन में कुछ समय बिना स्क्रीन के बिताना आंखों और मन दोनों को आराम देता है।",
  "मेले में पहुंचते ही रंग बिरंगी दुकानें ध्यान खींच लेती हैं। कहीं झूले घूम रहे होते हैं, कहीं गरम जलेबी बन रही होती है। बच्चे खिलौनों के लिए जिद करते हैं और बड़े पुराने परिचितों से मिलकर खुश होते हैं। शाम को सब थककर भी मुस्कुराते लौटते हैं।",
  "समय पर काम पूरा करने के लिए सूची बनाना मदद करता है। सबसे जरूरी काम को सबसे ऊपर रखें और एक समय में एक ही काम करें। पूरा होने पर निशान लगाने से संतोष मिलता है। जो काम रह जाए, उसे बिना घबराए अगले दिन की सूची में लिख लें।",
  "नदी हमारे जीवन का आधार रही है। उसके किनारे खेत लहलहाते हैं, शहर बसते हैं और त्योहार मनाए जाते हैं। फिर भी हम कई बार उसमें कचरा डाल देते हैं। साफ नदी आने वाली पीढ़ियों का हक है, इसलिए उसकी देखभाल हम सबकी जिम्मेदारी है।",
  "खेल हमें केवल तंदुरुस्त नहीं बनाते, वे हार को संभालना भी सिखाते हैं। टीम के साथ खेलते हुए हम दूसरों पर भरोसा करना सीखते हैं। जीतने पर विनम्र रहना और हारने पर फिर कोशिश करना ऐसे गुण हैं, जो पढ़ाई और नौकरी में भी काम आते हैं।",
  "दादी की कहानियों में राजा, रानी और बोलने वाले पक्षी होते थे। हर कहानी के अंत में कोई सीख छिपी रहती थी। बिजली चली जाती तो आंगन में चारपाई पर लेटकर तारे गिनते और कहानी सुनते। वे रातें आज भी याद आती हैं।",
  "ईमेल लिखते समय विषय साफ रखें और पहली पंक्ति में ही बता दें कि आप क्या चाहते हैं। लंबी बातों को छोटे अनुच्छेदों में बांटें। भेजने से पहले एक बार पढ़ लें और नाम, तारीख और संलग्न फाइल जांच लें। इससे कई गलतफहमियां टल जाती हैं।",
  "पेड़ लगाना आसान है, उसे बड़ा करना असली काम है। पहले कुछ साल पौधे को पानी, धूप और जानवरों से बचाव की जरूरत होती है। गांव के बच्चों ने हर पौधे की जिम्मेदारी आपस में बांट ली। अब वही रास्ता गर्मी में घनी छाया देता है।",
  "रात को अच्छी नींद अगले दिन का आधार होती है। सोने से पहले तेज रोशनी और फोन से थोड़ा दूर रहें। हर दिन लगभग एक ही समय पर सोने और उठने से शरीर की घड़ी ठीक रहती है। थका हुआ मन छोटी बातों पर भी जल्दी परेशान हो जाता है।",
  "बाजार जाने से पहले सामान की सूची बना लें तो फालतू खर्च कम होता है। थैला साथ ले जाने से प्लास्टिक की जरूरत नहीं पड़ती। पास की दुकान से खरीदने पर दुकानदार से पहचान भी बनती है और जरूरत के समय वह मदद भी करता है।",
  "विज्ञान की शुरुआत सवाल पूछने से होती है। आसमान नीला क्यों दिखता है, पत्ते हरे क्यों होते हैं, लोहा पानी में क्यों डूब जाता है? ऐसे सवालों को टालने के बजाय बच्चों के साथ मिलकर उत्तर खोजें। जिज्ञासा बनी रहे तो पढ़ाई बोझ नहीं लगती।",
  "यात्रा पर निकलते समय सामान जितना कम हो, सफर उतना आसान होता है। जरूरी कागज, दवाइयां और पानी की बोतल पास रखें। नई जगह के लोगों से सम्मान से बात करें और वहां के रीति रिवाज समझने की कोशिश करें। यादें तस्वीरों से ज्यादा बातों में बसती हैं।",
  "संगीत सुनने से थकान कम हो जाती है। कोई पुराना गीत अचानक बचपन के किसी दिन में पहुंचा देता है। वाद्य यंत्र सीखने वाले जानते हैं कि हर मधुर धुन के पीछे लंबा अभ्यास होता है। शुरू में सुर बिगड़ते हैं, फिर धीरे धीरे हाथ सध जाते हैं।",
  "दफ्तर में अच्छा व्यवहार काम जितना ही महत्वपूर्ण है। दूसरों की बात पूरी सुनें, समय पर जवाब दें और अपनी गलती मानने से न हिचकें। मदद मांगना कमजोरी नहीं है। जो लोग अपनी जानकारी साझा करते हैं, उन पर पूरी टीम भरोसा करती है।",
  "वसंत आते ही बगीचे का रूप बदल जाता है। सूखी टहनियों पर कोमल पत्ते निकलते हैं और फूलों पर मधुमक्खियां मंडराने लगती हैं। किसान इन दिनों आसमान पर नजर रखता है, क्योंकि अचानक ओले गिर जाएं तो पूरी मेहनत पर असर पड़ता है।",
  "हाथ से लिखी चिट्ठी में एक अपनापन होता है। उसे भेजने वाले के अक्षर, कटे हुए शब्द और मोड़ा हुआ कागज सब कुछ कहते हैं। आज संदेश पल भर में पहुंच जाते हैं, फिर भी लोग पुरानी चिट्ठियां संभालकर रखते हैं और कभी कभी दोबारा पढ़ते हैं।",
  "छोटे कस्बों में सुबह जल्दी होती है। दुकानों के शटर उठते हैं, स्कूल की घंटी बजती है और बस अड्डे पर आवाजें लगने लगती हैं। यहां लोग एक दूसरे को नाम से पुकारते हैं। कोई अनजान आए तो रास्ता बताने के लिए कई लोग तैयार रहते हैं।",
  "अभ्यास का असर तुरंत नहीं दिखता, इसलिए कई लोग बीच में छोड़ देते हैं। रोज पंद्रह मिनट भी लगातार दिए जाएं तो कुछ महीनों में फर्क साफ नजर आता है। अपनी तुलना दूसरों से नहीं, बीते हुए कल के अपने आप से करें।",
  "त्योहार के दिन घर की रसोई सुबह से व्यस्त रहती है। कोई लड्डू बांधता है, कोई पूड़ियां तलता है और कोई दरवाजे पर रंगोली बनाता है। पड़ोसियों को थाली भेजना रिवाज का हिस्सा है। थाली खाली लौटे, ऐसा कम ही होता है।",
  "बूढ़े माली ने स्कूल के कोने में एक सूखा सा पौधा लगाया। बच्चे हंसते थे कि इसमें कभी फूल नहीं आएंगे। माली रोज चुपचाप पानी देता रहा। अगले वसंत में पहली कली खिली तो सबसे पहले वही बच्चे उसे देखने दौड़े।",
  "रेखा की दुकान पर एक लड़का रोज केवल एक पेंसिल खरीदने आता था। एक दिन उसने पूछा कि इतनी पेंसिल क्यों लेते हो। लड़के ने बताया कि वह झुग्गी के छोटे बच्चों को पढ़ाता है। अगले दिन दुकान के बाहर कापियों का एक डिब्बा रखा था।",
  "पुल टूटने के बाद गांव का रास्ता बंद हो गया। सरकारी मदद आने में समय था, इसलिए लोगों ने खुद लकड़ी और रस्सी जुटाई। कोई खाना लाया तो कोई औजार। तीन दिन में कामचलाऊ पुल तैयार था और सबको अपनी ताकत पर भरोसा हो गया।",
  "आक्टोपस के तीन दिल होते हैं। दो दिल गलफड़ों तक खून पहुंचाते हैं और तीसरा बाकी शरीर में। उसका खून नीला होता है क्योंकि उसमें तांबे वाला तत्व आक्सीजन को ले जाता है। समुद्र के ठंडे पानी में यह व्यवस्था उसके काम आती है।",
  "सूरज की रोशनी को धरती तक पहुंचने में लगभग आठ मिनट लगते हैं। यानी हम सूरज को वैसा देखते हैं जैसा वह कुछ देर पहले था। कई तारों की रोशनी तो सैकड़ों साल की यात्रा करके आती है। रात का आसमान बीते समय की खिड़की है।",
  "मधुमक्खियां नाचकर अपने साथियों को फूलों का पता बताती हैं। लौटकर आई मधुमक्खी एक खास आकार में घूमती है और शरीर हिलाती है। उसकी दिशा से रास्ता और नाच की लंबाई से दूरी का अंदाजा मिलता है। प्रकृति की यह भाषा सचमुच अद्भुत है।",
  "कोई भी बैंक फोन पर आपका गुप्त कोड नहीं मांगता। अगर कोई जल्दी करने का दबाव डाले या खाता बंद होने की धमकी दे, तो फोन काट दें। फिर अपने कार्ड पर लिखे नंबर से बैंक से बात करें। थोड़ी सावधानी आपकी मेहनत की कमाई बचा सकती है।",
  "लंबे समय तक बैठकर काम करने वालों को बीच बीच में उठना चाहिए। हर बीस मिनट पर कुछ पल दूर की किसी चीज को देखें। कंधे ढीले रखें और पानी पीते रहें। ये आसान आदतें आंखों और कमर की थकान को कम कर सकती हैं।",
  "एक पहाड़ी कस्बे के विद्यार्थियों ने मरम्मत क्लब शुरू किया है। हर रविवार लोग टूटे खिलौने, लैंप और रेडियो लेकर आते हैं। बुजुर्ग बच्चों को उन्हें खोलना और ठीक करना सिखाते हैं। आयोजकों का कहना है कि इससे कचरा घटता है और हुनर आगे बढ़ता है।",
  "मोहल्ले के पुस्तकालय ने किताबों के साथ बीज भी देना शुरू किया है। सदस्य वसंत में बीज ले जाते हैं और फसल के बाद कुछ नए बीज लौटाते हैं। धनिया, सेम और गेंदा सबसे ज्यादा पसंद किए जा रहे हैं। अब एक और अलमारी लगाने की तैयारी है।",
];

export const addedCode: Record<CodeLanguage, readonly string[]> = {
  javascript: [
    snippet(
      "const slugify = (title) =>",
      "  title",
      "    .toLowerCase()",
      "    .trim()",
      '    .replace(/[^a-z0-9]+/g, "-")',
      '    .replace(/^-|-$/g, "");'
    ),
    snippet(
      'const button = document.querySelector("#save");',
      'button.addEventListener("click", () => {',
      '  localStorage.setItem("draft", editor.value);',
      '  button.textContent = "Saved";',
      "});"
    ),
    snippet(
      "async function loadAll(urls) {",
      "  const results = await Promise.allSettled(urls.map((u) => fetch(u)));",
      '  return results.filter((r) => r.status === "fulfilled");',
      "}"
    ),
    snippet(
      "function countVowels(text) {",
      "  let count = 0;",
      "  for (const letter of text.toLowerCase()) {",
      '    if ("aeiou".includes(letter)) count++;',
      "  }",
      "  return count;",
      "}"
    ),
    snippet(
      'const formatPrice = new Intl.NumberFormat("en-IN", {',
      '  style: "currency",',
      '  currency: "INR",',
      "});",
      "console.log(formatPrice.format(1499));"
    ),
  ],
  typescript: [
    snippet(
      'type Status = "idle" | "loading" | "done";',
      "",
      "const labels: Record<Status, string> = {",
      '  idle: "Start",',
      '  loading: "Please wait",',
      '  done: "Finished",',
      "};"
    ),
    snippet(
      "function first<T>(items: readonly T[]): T | undefined {",
      "  return items[0];",
      "}"
    ),
    snippet(
      "interface CartItem {",
      "  name: string;",
      "  price: number;",
      "  quantity: number;",
      "}",
      "",
      "const cartTotal = (items: CartItem[]): number =>",
      "  items.reduce((sum, i) => sum + i.price * i.quantity, 0);"
    ),
    snippet(
      "export async function getJson<T>(url: string): Promise<T> {",
      "  const response = await fetch(url);",
      "  if (!response.ok) {",
      "    throw new Error(`Request failed: ${response.status}`);",
      "  }",
      "  return (await response.json()) as T;",
      "}"
    ),
    snippet(
      "function isString(value: unknown): value is string {",
      '  return typeof value === "string";',
      "}"
    ),
  ],
  python: [
    snippet(
      "def is_palindrome(text: str) -> bool:",
      "    cleaned = [c.lower() for c in text if c.isalnum()]",
      "    return cleaned == cleaned[::-1]"
    ),
    snippet(
      "import json",
      "",
      'with open("settings.json", encoding="utf-8") as file:',
      "    settings = json.load(file)",
      "",
      'theme = settings.get("theme", "light")'
    ),
    snippet(
      "from dataclasses import dataclass",
      "",
      "@dataclass",
      "class Book:",
      "    title: str",
      "    author: str",
      "    pages: int = 0"
    ),
    snippet(
      "def chunks(items, size):",
      "    for start in range(0, len(items), size):",
      "        yield items[start:start + size]"
    ),
    snippet(
      "try:",
      '    age = int(input("Enter your age: "))',
      "except ValueError:",
      '    print("Please type a number")',
      "else:",
      '    print(f"Next year you will be {age + 1}")'
    ),
  ],
  java: [
    snippet(
      "public record Student(String name, int marks) {",
      "    public boolean passed() {",
      "        return marks >= 40;",
      "    }",
      "}"
    ),
    snippet(
      "StringBuilder reversed = new StringBuilder();",
      "for (int i = word.length() - 1; i >= 0; i--) {",
      "    reversed.append(word.charAt(i));",
      "}"
    ),
    snippet(
      'try (var reader = Files.newBufferedReader(Path.of("notes.txt"))) {',
      "    String line;",
      "    while ((line = reader.readLine()) != null) {",
      "        System.out.println(line);",
      "    }",
      "}"
    ),
    snippet(
      "Map<String, Integer> counts = new HashMap<>();",
      'for (String word : text.split("\\\\s+")) {',
      "    counts.merge(word, 1, Integer::sum);",
      "}"
    ),
    snippet(
      "public static int max(int[] values) {",
      "    int best = values[0];",
      "    for (int value : values) {",
      "        best = Math.max(best, value);",
      "    }",
      "    return best;",
      "}"
    ),
  ],
  cpp: [
    snippet(
      "#include <algorithm>",
      "#include <string>",
      "",
      "bool isPalindrome(const std::string& s) {",
      "    auto middle = s.begin() + s.size() / 2;",
      "    return std::equal(s.begin(), middle, s.rbegin());",
      "}"
    ),
    snippet(
      "std::vector<int> evens;",
      "for (int n : numbers) {",
      "    if (n % 2 == 0) {",
      "        evens.push_back(n);",
      "    }",
      "}"
    ),
    snippet(
      "auto total = std::accumulate(prices.begin(), prices.end(), 0.0);",
      'std::cout << "Total: " << total << std::endl;'
    ),
    snippet("struct Node {", "    int value;", "    std::unique_ptr<Node> next;", "};"),
    snippet(
      "int gcd(int a, int b) {",
      "    while (b != 0) {",
      "        int r = a % b;",
      "        a = b;",
      "        b = r;",
      "    }",
      "    return a;",
      "}"
    ),
  ],
  sql: [
    snippet(
      "SELECT name, marks",
      "FROM students",
      "WHERE marks >= 60",
      "ORDER BY marks DESC;"
    ),
    snippet(
      "INSERT INTO books (title, author, price)",
      "VALUES ('Learning SQL', 'A. Sharma', 399.00);"
    ),
    snippet(
      "SELECT department, COUNT(*) AS people, AVG(salary) AS average",
      "FROM employees",
      "GROUP BY department;"
    ),
    snippet(
      "CREATE INDEX idx_orders_customer",
      "ON orders (customer_id, created_at DESC);"
    ),
    snippet("DELETE FROM sessions", "WHERE expires_at < now() - INTERVAL '7 days';"),
  ],
  c: [
    snippet(
      "#include <stdio.h>",
      "",
      "int main(void) {",
      "    for (int i = 1; i <= 10; i++) {",
      '        printf("7 x %d = %d\\n", i, 7 * i);',
      "    }",
      "    return 0;",
      "}"
    ),
    snippet(
      "int sum(const int *values, int count) {",
      "    int total = 0;",
      "    for (int i = 0; i < count; i++) {",
      "        total += values[i];",
      "    }",
      "    return total;",
      "}"
    ),
    snippet(
      "typedef struct {",
      "    char name[32];",
      "    int roll;",
      "    float marks;",
      "} Student;"
    ),
    snippet(
      'FILE *file = fopen("log.txt", "a");',
      "if (file != NULL) {",
      '    fprintf(file, "started\\n");',
      "    fclose(file);",
      "}"
    ),
    snippet(
      "int is_prime(int n) {",
      "    if (n < 2) return 0;",
      "    for (int d = 2; d * d <= n; d++) {",
      "        if (n % d == 0) return 0;",
      "    }",
      "    return 1;",
      "}"
    ),
  ],
  csharp: [
    snippet("public record Book(string Title, string Author, decimal Price);"),
    snippet(
      'var lines = File.ReadAllLines("names.txt");',
      "foreach (var line in lines)",
      "{",
      "    Console.WriteLine(line.Trim());",
      "}"
    ),
    snippet(
      "var totals = new Dictionary<string, int>();",
      "foreach (var (name, score) in results)",
      "{",
      "    totals[name] = totals.GetValueOrDefault(name) + score;",
      "}"
    ),
    snippet(
      "public static bool IsLeapYear(int year) =>",
      "    year % 4 == 0 && (year % 100 != 0 || year % 400 == 0);"
    ),
    snippet(
      "try",
      "{",
      "    var number = int.Parse(input);",
      "    Console.WriteLine(number * number);",
      "}",
      "catch (FormatException)",
      "{",
      '    Console.WriteLine("Not a number");',
      "}"
    ),
  ],
  go: [
    snippet(
      "type User struct {",
      '    Name  string `json:"name"`',
      '    Email string `json:"email"`',
      "}"
    ),
    snippet(
      "func Sum(values []int) (total int) {",
      "    for _, v := range values {",
      "        total += v",
      "    }",
      "    return total",
      "}"
    ),
    snippet(
      'data, err := os.ReadFile("config.json")',
      "if err != nil {",
      "    log.Fatal(err)",
      "}"
    ),
    snippet(
      "counts := make(map[string]int)",
      "for _, word := range strings.Fields(text) {",
      "    counts[word]++",
      "}"
    ),
    snippet(
      "ctx, cancel := context.WithTimeout(context.Background(), time.Second)",
      "defer cancel()"
    ),
  ],
  rust: [
    snippet("fn is_even(n: i32) -> bool {", "    n % 2 == 0", "}"),
    snippet(
      "let squares: Vec<u32> = (1..=5).map(|n| n * n).collect();",
      'println!("{squares:?}");'
    ),
    snippet(
      "use std::fs;",
      "",
      "fn main() -> std::io::Result<()> {",
      '    let text = fs::read_to_string("notes.txt")?;',
      '    println!("{} lines", text.lines().count());',
      "    Ok(())",
      "}"
    ),
    snippet(
      "let name: Option<&str> = users.get(&id).map(String::as_str);",
      "match name {",
      '    Some(value) => println!("Hello, {value}"),',
      '    None => println!("No such user"),',
      "}"
    ),
    snippet(
      "#[derive(Debug, Clone)]",
      "struct Task {",
      "    title: String,",
      "    done: bool,",
      "}"
    ),
  ],
  php: [
    snippet(
      "<?php",
      "",
      "$marks = [72, 85, 91];",
      "$average = array_sum($marks) / count($marks);",
      "echo round($average, 1);"
    ),
    snippet(
      "foreach ($products as $product) {",
      "    echo $product['name'], ': ', $product['price'], PHP_EOL;",
      "}"
    ),
    snippet(
      "$email = filter_input(INPUT_POST, 'email', FILTER_VALIDATE_EMAIL);",
      "if (!$email) {",
      "    echo 'Please enter a valid email';",
      "}"
    ),
    snippet(
      "function slugify(string $title): string",
      "{",
      "    $slug = preg_replace('/[^a-z0-9]+/', '-', strtolower($title));",
      "    return trim($slug, '-');",
      "}"
    ),
    snippet(
      "$json = file_get_contents('config.json');",
      "$config = json_decode($json, true, 512, JSON_THROW_ON_ERROR);"
    ),
  ],
  html: [
    snippet(
      "<table>",
      "  <tr><th>Item</th><th>Price</th></tr>",
      "  <tr><td>Notebook</td><td>40</td></tr>",
      "</table>"
    ),
    snippet(
      '<label for="city">City</label>',
      '<select id="city" name="city">',
      '  <option value="shimla">Shimla</option>',
      '  <option value="mandi">Mandi</option>',
      "</select>"
    ),
    snippet(
      "<figure>",
      '  <img src="valley.jpg" alt="Green valley after rain">',
      "  <figcaption>The valley in July</figcaption>",
      "</figure>"
    ),
    snippet(
      "<header>",
      '  <a href="/" class="logo">Home</a>',
      '  <button type="button" aria-expanded="false">Menu</button>',
      "</header>"
    ),
    snippet(
      "<details>",
      "  <summary>How is speed measured?</summary>",
      "  <p>Five characters count as one word.</p>",
      "</details>"
    ),
  ],
  css: [
    snippet(
      ".container {",
      "  max-width: 72rem;",
      "  margin-inline: auto;",
      "  padding-inline: 1rem;",
      "}"
    ),
    snippet(
      "button:focus-visible {",
      "  outline: 2px solid var(--accent);",
      "  outline-offset: 2px;",
      "}"
    ),
    snippet(
      "@media (max-width: 640px) {",
      "  .sidebar {",
      "    display: none;",
      "  }",
      "}"
    ),
    snippet(
      ".badge {",
      "  border-radius: 999px;",
      "  padding: 0.25rem 0.75rem;",
      "  font-size: 0.75rem;",
      "  text-transform: uppercase;",
      "}"
    ),
    snippet(
      ".skeleton {",
      "  background: #e5e7eb;",
      "  animation: pulse 1.5s ease-in-out infinite;",
      "}"
    ),
  ],
};
