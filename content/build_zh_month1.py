"""Build Momoring Chinese month-1 content (weeks 1-4) for both tracks.

Every Chinese item carries pinyin (shown under the characters in the app),
plus Korean and English meanings. Shadowing is capped at 10 sentences a day:
up to 7 fixed (new + review) and 3 slots for sentences the learner asked to redo.
No item needs speech recognition: all answers are checked on the device.
"""
import json, random, sys

random.seed(20261222)
OUT = sys.argv[1]

# ---------------- vocabulary: week -> day -> [hanzi, pinyin, ko, en, pos, image]
W = {
 1: [
  [["你","nǐ","너, 당신","you","pron",""],["好","hǎo","좋다","good","adj","👍"],["你好","nǐ hǎo","안녕하세요","hello","phrase","👋"],["再见","zàijiàn","안녕히 가세요, 또 봐요","goodbye","phrase","👋"]],
  [["我","wǒ","나, 저","I, me","pron",""],["他","tā","그 (남자)","he","pron","👨"],["她","tā","그녀","she","pron","👩"],["很","hěn","매우, 아주","very","adv",""]],
  [["谢谢","xièxie","고맙습니다","thank you","phrase","🙏"],["不客气","bú kèqi","천만에요","you're welcome","phrase","😊"],["对不起","duìbuqǐ","미안합니다","sorry","phrase","🙇"],["没关系","méi guānxi","괜찮아요","it's okay","phrase","👌"]],
  [["们","men","~들 (복수)","plural suffix for people","suffix",""],["老师","lǎoshī","선생님","teacher","noun","🧑‍🏫"],["同学","tóngxué","학우, 반 친구","classmate","noun","🧑‍🎓"],["早上好","zǎoshang hǎo","좋은 아침이에요","good morning","phrase","🌅"]],
  [["妈妈","māma","엄마","mom","noun","👩"],["爸爸","bàba","아빠","dad","noun","👨"],["马","mǎ","말","horse","noun","🐴"],["大","dà","크다","big","adj","🐘"]],
  [["您","nín","당신 (존칭)","you (polite)","pron",""],["请","qǐng","~해 주세요","please","verb","🙏"],["认识","rènshi","(사람을) 알다","to know (a person)","verb","🤝"],["高兴","gāoxìng","기쁘다","glad","adj","😄"]],
 ],
 2: [
  [["叫","jiào","~라고 부르다","to be called","verb",""],["名字","míngzi","이름","name","noun","🪪"],["什么","shénme","무엇","what","pron","❓"],["是","shì","~이다","to be","verb",""]],
  [["中国","Zhōngguó","중국","China","noun","🇨🇳"],["韩国","Hánguó","한국","Korea","noun","🇰🇷"],["美国","Měiguó","미국","the USA","noun","🇺🇸"],["人","rén","사람","person","noun","🧑"]],
  [["学生","xuésheng","학생","student","noun","🧑‍🎓"],["医生","yīshēng","의사","doctor","noun","🧑‍⚕️"],["不","bù","아니다 (부정)","not","adv","🚫"],["也","yě","~도","also","adv",""]],
  [["哪","nǎ","어느","which","pron","❓"],["朋友","péngyou","친구","friend","noun","🧑‍🤝‍🧑"],["家","jiā","집","home, family","noun","🏠"],["大家","dàjiā","여러분","everyone","pron","👥"]],
  [["说","shuō","말하다","to speak","verb","🗣️"],["汉语","Hànyǔ","중국어","Chinese (language)","noun","🀄"],["英语","Yīngyǔ","영어","English (language)","noun","🔤"],["韩语","Hányǔ","한국어","Korean (language)","noun","🇰🇷"]],
  [["学","xué","배우다","to learn","verb","📘"],["学习","xuéxí","공부하다","to study","verb","📚"],["会","huì","(배워서) 할 줄 알다","can, know how to","verb",""],["一点儿","yìdiǎnr","조금","a little","phrase","🤏"]],
 ],
 3: [
  [["咖啡","kāfēi","커피","coffee","noun","☕"],["茶","chá","차","tea","noun","🍵"],["水","shuǐ","물","water","noun","💧"],["喝","hē","마시다","to drink","verb","🥤"]],
  [["要","yào","원하다, 주세요","to want","verb",""],["杯","bēi","잔 (컵을 세는 말)","cup (measure word)","measure","🥛"],["给","gěi","주다","to give","verb","🤲"],["吗","ma","~요? (의문)","question particle","particle","❓"]],
  [["想","xiǎng","~하고 싶다","to want to","verb","💭"],["热","rè","뜨겁다","hot","adj","🔥"],["冰","bīng","얼음, 차가운","ice, iced","adj","🧊"],["美式咖啡","Měishì kāfēi","아메리카노","Americano","noun","☕"]],
  [["牛奶","niúnǎi","우유","milk","noun","🥛"],["面包","miànbāo","빵","bread","noun","🍞"],["苹果","píngguǒ","사과","apple","noun","🍎"],["吃","chī","먹다","to eat","verb","🍽️"]],
  [["小","xiǎo","작다","small","adj","🐭"],["中杯","zhōngbēi","중간 크기 컵 (톨)","medium cup (tall)","noun","🥤"],["好的","hǎo de","알겠습니다, 좋아요","okay","phrase","👌"],["多少钱","duōshao qián","얼마예요","how much is it","phrase","💰"]],
  [["钱","qián","돈","money","noun","💴"],["块","kuài","위안 (돈의 단위, 구어)","yuan (spoken)","measure","💴"],["一共","yígòng","모두, 합계","in total","adv","🧾"],["打包","dǎbāo","포장하다","to take away","verb","🛍️"]],
 ],
 4: [
  [["这","zhè","이, 이것","this","pron","👇"],["那","nà","저, 저것","that","pron","👉"],["的","de","~의","possessive particle","particle",""],["谁","shéi","누구","who","pron","❓"]],
  [["工作","gōngzuò","일, 일하다","work, to work","noun/verb","💼"],["公司","gōngsī","회사","company","noun","🏢"],["老板","lǎobǎn","사장","boss","noun","🧑‍💼"],["职员","zhíyuán","직원","staff member","noun","🧑‍💻"]],
  [["日本","Rìběn","일본","Japan","noun","🇯🇵"],["英国","Yīngguó","영국","the UK","noun","🇬🇧"],["哪儿","nǎr","어디","where","pron","📍"],["住","zhù","살다","to live","verb","🏠"]],
  [["北京","Běijīng","베이징","Beijing","noun","🏯"],["首尔","Shǒu'ěr","서울","Seoul","noun","🏙️"],["来","lái","오다","to come","verb","🚶"],["在","zài","~에서, ~에 있다","at, in","prep/verb","📍"]],
  [["书","shū","책","book","noun","📕"],["手机","shǒujī","휴대폰","mobile phone","noun","📱"],["东西","dōngxi","물건","thing","noun","📦"],["名片","míngpiàn","명함","business card","noun","📇"]],
  [["哥哥","gēge","형, 오빠","older brother","noun","👦"],["姐姐","jiějie","누나, 언니","older sister","noun","👧"],["弟弟","dìdi","남동생","younger brother","noun","👦"],["妹妹","mèimei","여동생","younger sister","noun","👧"]],
 ],
}

# ---------------- sentences per day: "汉|pin 汉|pin 。" , ko, en
S = {
 (1,1): [("你|nǐ 好|hǎo ！","안녕하세요!","Hello!"),("再见|zàijiàn ！","안녕히 가세요!","Goodbye!"),("好|hǎo ！","좋아요!","Okay!")],
 (1,2): [("我|wǒ 很|hěn 好|hǎo 。","저는 잘 지내요.","I'm fine."),("他|tā 很|hěn 好|hǎo 。","그는 잘 지내요.","He is fine."),("她|tā 很|hěn 好|hǎo 。","그녀는 잘 지내요.","She is fine.")],
 (1,3): [("谢谢|xièxie ！","고맙습니다!","Thank you!"),("不客气|bú kèqi 。","천만에요.","You're welcome."),("对不起|duìbuqǐ ！","미안합니다!","Sorry!"),("没关系|méi guānxi 。","괜찮아요.","It's okay.")],
 (1,4): [("老师|lǎoshī 好|hǎo ！","선생님, 안녕하세요!","Hello, teacher!"),("同学们|tóngxuémen 好|hǎo ！","여러분, 안녕!","Hello, classmates!"),("早上好|zǎoshang hǎo ！","좋은 아침이에요!","Good morning!"),("你们|nǐmen 好|hǎo ！","여러분, 안녕하세요!","Hello, everyone!")],
 (1,5): [("妈妈|māma 好|hǎo ！","엄마, 안녕하세요!","Hi, Mom!"),("爸爸|bàba 很|hěn 好|hǎo 。","아빠는 잘 지내요.","Dad is fine."),("马|mǎ 很|hěn 大|dà 。","말이 커요.","The horse is big.")],
 (1,6): [("您|nín 好|hǎo ！","안녕하세요! (존칭)","Hello! (polite)"),("认识|rènshi 你|nǐ 很|hěn 高兴|gāoxìng 。","만나서 반가워요.","Nice to meet you."),("请|qǐng 坐|zuò 。","앉으세요.","Please sit down.")],
 (2,1): [("你|nǐ 叫|jiào 什么|shénme 名字|míngzi ？","이름이 뭐예요?","What's your name?"),("我|wǒ 叫|jiào 安娜|Ānnà 。","저는 안나예요.","My name is Anna."),("她|tā 是|shì 安娜|Ānnà 。","그녀는 안나예요.","She is Anna.")],
 (2,2): [("我|wǒ 是|shì 韩国人|Hánguó rén 。","저는 한국 사람이에요.","I'm Korean."),("他|tā 是|shì 中国人|Zhōngguó rén 。","그는 중국 사람이에요.","He is Chinese."),("她|tā 是|shì 美国人|Měiguó rén 。","그녀는 미국 사람이에요.","She is American.")],
 (2,3): [("我|wǒ 是|shì 学生|xuésheng 。","저는 학생이에요.","I'm a student."),("我|wǒ 不是|bú shì 医生|yīshēng 。","저는 의사가 아니에요.","I'm not a doctor."),("他|tā 也|yě 是|shì 学生|xuésheng 。","그도 학생이에요.","He is a student too."),("她|tā 不是|bú shì 中国人|Zhōngguó rén 。","그녀는 중국 사람이 아니에요.","She is not Chinese.")],
 (2,4): [("你|nǐ 是|shì 哪国人|nǎ guó rén ？","어느 나라 사람이에요?","Where are you from?"),("他|tā 是|shì 我|wǒ 朋友|péngyou 。","그는 제 친구예요.","He is my friend."),("大家|dàjiā 好|hǎo ！","여러분, 안녕하세요!","Hello, everyone!"),("我|wǒ 家|jiā 很|hěn 大|dà 。","우리 집은 커요.","My home is big.")],
 (2,5): [("我|wǒ 说|shuō 韩语|Hányǔ 。","저는 한국어를 해요.","I speak Korean."),("她|tā 说|shuō 英语|Yīngyǔ 。","그녀는 영어를 해요.","She speaks English."),("老师|lǎoshī 说|shuō 汉语|Hànyǔ 。","선생님은 중국어로 말해요.","The teacher speaks Chinese."),("他|tā 也|yě 说|shuō 英语|Yīngyǔ 。","그도 영어를 해요.","He speaks English too.")],
 (2,6): [("我|wǒ 学|xué 汉语|Hànyǔ 。","저는 중국어를 배워요.","I'm learning Chinese."),("我|wǒ 会|huì 说|shuō 一点儿|yìdiǎnr 汉语|Hànyǔ 。","저는 중국어를 조금 할 줄 알아요.","I can speak a little Chinese."),("他|tā 会|huì 说|shuō 韩语|Hányǔ 。","그는 한국어를 할 줄 알아요.","He can speak Korean."),("我们|wǒmen 学习|xuéxí 汉语|Hànyǔ 。","우리는 중국어를 공부해요.","We study Chinese.")],
 (3,1): [("我|wǒ 喝|hē 咖啡|kāfēi 。","저는 커피를 마셔요.","I drink coffee."),("他|tā 喝|hē 茶|chá 。","그는 차를 마셔요.","He drinks tea."),("她|tā 喝|hē 水|shuǐ 。","그녀는 물을 마셔요.","She drinks water."),("我|wǒ 不|bù 喝|hē 咖啡|kāfēi 。","저는 커피를 안 마셔요.","I don't drink coffee.")],
 (3,2): [("你|nǐ 要|yào 咖啡|kāfēi 吗|ma ？","커피 드릴까요?","Do you want coffee?"),("我|wǒ 要|yào 一|yì 杯|bēi 茶|chá 。","차 한 잔 주세요.","I'd like a cup of tea."),("请|qǐng 给|gěi 我|wǒ 一|yì 杯|bēi 咖啡|kāfēi 。","커피 한 잔 주세요.","Please give me a cup of coffee."),("你|nǐ 要|yào 水|shuǐ 吗|ma ？","물 드릴까요?","Do you want water?")],
 (3,3): [("我|wǒ 想|xiǎng 喝|hē 咖啡|kāfēi 。","저는 커피를 마시고 싶어요.","I want to drink coffee."),("我|wǒ 要|yào 一|yì 杯|bēi 冰|bīng 美式|měishì 。","아이스 아메리카노 한 잔 주세요.","An iced Americano, please."),("我|wǒ 要|yào 热|rè 茶|chá 。","따뜻한 차 주세요.","Hot tea, please."),("你|nǐ 想|xiǎng 喝|hē 什么|shénme ？","뭐 마시고 싶어요?","What would you like to drink?")],
 (3,4): [("我|wǒ 吃|chī 面包|miànbāo 。","저는 빵을 먹어요.","I eat bread."),("你|nǐ 想|xiǎng 吃|chī 什么|shénme ？","뭐 먹고 싶어요?","What do you want to eat?"),("我|wǒ 要|yào 一|yì 杯|bēi 牛奶|niúnǎi 。","우유 한 잔 주세요.","A glass of milk, please."),("他|tā 不|bù 吃|chī 苹果|píngguǒ 。","그는 사과를 안 먹어요.","He doesn't eat apples.")],
 (3,5): [("好的|hǎo de ！","알겠습니다!","Okay!"),("多少钱|duōshao qián ？","얼마예요?","How much is it?"),("我|wǒ 要|yào 中杯|zhōngbēi 。","중간 사이즈로 주세요.","A medium, please."),("一|yì 杯|bēi 咖啡|kāfēi 多少钱|duōshao qián ？","커피 한 잔에 얼마예요?","How much is a cup of coffee?")],
 (3,6): [("一共|yígòng 二十|èrshí 块|kuài 。","모두 20위안이에요.","That's 20 yuan in total."),("我|wǒ 要|yào 打包|dǎbāo 。","포장해 주세요.","To go, please."),("打包|dǎbāo ，谢谢|xièxie 。","포장이요, 감사합니다.","To go, thanks."),("咖啡|kāfēi 十五|shíwǔ 块|kuài 。","커피는 15위안이에요.","Coffee is 15 yuan.")],
 (4,1): [("这|zhè 是|shì 我|wǒ 的|de 咖啡|kāfēi 。","이건 제 커피예요.","This is my coffee."),("那|nà 是|shì 谁|shéi ？","저 사람은 누구예요?","Who is that?"),("这|zhè 是|shì 我|wǒ 朋友|péngyou 。","이쪽은 제 친구예요.","This is my friend."),("那|nà 是|shì 我|wǒ 的|de 老师|lǎoshī 。","저분은 제 선생님이에요.","That is my teacher.")],
 (4,2): [("你|nǐ 做|zuò 什么|shénme 工作|gōngzuò ？","무슨 일을 하세요?","What do you do?"),("我|wǒ 是|shì 公司|gōngsī 职员|zhíyuán 。","저는 회사원이에요.","I'm an office worker."),("他|tā 是|shì 老板|lǎobǎn 。","그는 사장님이에요.","He is the boss."),("我|wǒ 爸爸|bàba 是|shì 老板|lǎobǎn 。","우리 아빠는 사장님이에요.","My dad is a boss.")],
 (4,3): [("你|nǐ 住|zhù 哪儿|nǎr ？","어디 살아요?","Where do you live?"),("她|tā 是|shì 日本人|Rìběn rén 。","그녀는 일본 사람이에요.","She is Japanese."),("我|wǒ 朋友|péngyou 是|shì 英国人|Yīngguó rén 。","제 친구는 영국 사람이에요.","My friend is British.")],
 (4,4): [("我|wǒ 住|zhù 在|zài 首尔|Shǒu'ěr 。","저는 서울에 살아요.","I live in Seoul."),("我|wǒ 在|zài 公司|gōngsī 工作|gōngzuò 。","저는 회사에서 일해요.","I work at a company."),("我|wǒ 来|lái 北京|Běijīng 工作|gōngzuò 。","저는 베이징에 일하러 왔어요.","I came to Beijing to work."),("老师|lǎoshī 在|zài 家|jiā 。","선생님은 집에 계세요.","The teacher is at home.")],
 (4,5): [("这|zhè 是|shì 我|wǒ 的|de 名片|míngpiàn 。","이건 제 명함이에요.","This is my business card."),("那|nà 是|shì 谁|shéi 的|de 手机|shǒujī ？","저건 누구 휴대폰이에요?","Whose phone is that?"),("这|zhè 是|shì 什么|shénme 东西|dōngxi ？","이건 무슨 물건이에요?","What is this thing?"),("这|zhè 是|shì 老师|lǎoshī 的|de 书|shū 。","이건 선생님의 책이에요.","This is the teacher's book.")],
 (4,6): [("这|zhè 是|shì 我|wǒ 哥哥|gēge 。","이쪽은 제 형(오빠)이에요.","This is my older brother."),("我|wǒ 姐姐|jiějie 是|shì 医生|yīshēng 。","제 누나(언니)는 의사예요.","My older sister is a doctor."),("我|wǒ 弟弟|dìdi 是|shì 学生|xuésheng 。","제 남동생은 학생이에요.","My younger brother is a student."),("她|tā 是|shì 我|wǒ 妹妹|mèimei 。","그녀는 제 여동생이에요.","She is my younger sister.")],
}

# ---------------- weekly themes, grammar cards, pronunciation focus
WEEK = {
 1: {"theme": {"ko": "첫 인사와 성조", "en": "First greetings and tones"},
     "pron": [["mā","má","mǎ","mà"],["bā","pā"],["dà","tà"],["nǐ","lǐ"]],
     "grammar": [
       {"ko": "성조 4개 + 경성: 같은 소리도 높낮이로 뜻이 바뀌어요 (妈 mā 엄마 / 马 mǎ 말).", "en": "Four tones + neutral tone: pitch changes meaning (妈 mā mom / 马 mǎ horse).", "ex": [2,5]},
       {"ko": "3성 + 3성은 앞을 2성으로 읽어요: 你好 nǐ hǎo → ní hǎo.", "en": "Two 3rd tones in a row: the first becomes 2nd tone: 你好 → ní hǎo.", "ex": [0]},
       {"ko": "주어 + 很 + 형용사: 我很好 (저는 잘 지내요). 很은 습관처럼 붙여요.", "en": "Subject + 很 + adjective: 我很好 (I'm fine). 很 usually comes before adjectives.", "ex": [4]},
     ],
     "mission": {"ko": "교실 첫날: 선생님과 친구에게 인사하기", "en": "First day in class: greet the teacher and classmates"}},
 2: {"theme": {"ko": "자기소개", "en": "Introducing yourself"},
     "pron": [["zhī","zī"],["chī","qī"],["shì","sì"],["rén","léng"]],
     "grammar": [
       {"ko": "A 是 B: '~은 ~이에요'. 부정은 不是 (bú shì).", "en": "A 是 B: 'A is B'. Negative: 不是 (bú shì).", "ex": [6,8]},
       {"ko": "叫 + 이름: 我叫安娜 (저는 안나예요). 질문은 你叫什么名字？", "en": "叫 + name: 我叫安娜. Ask with 你叫什么名字？", "ex": [6]},
       {"ko": "也는 동사 앞: 他也是学生 (그도 학생이에요).", "en": "也 goes before the verb: 他也是学生.", "ex": [8]},
       {"ko": "会 + 동사: 배워서 할 줄 알다. 我会说一点儿汉语.", "en": "会 + verb: can (learned skill). 我会说一点儿汉语.", "ex": [11]},
     ],
     "mission": {"ko": "언어 교환 모임에서 자기소개하기", "en": "Introduce yourself at a language exchange"}},
 3: {"theme": {"ko": "카페에서 주문하기", "en": "Ordering at a café"},
     "pron": [["kāfēi","kāpēi"],["chá","zhá"],["shuǐ","suǐ"],["bēi","pēi"]],
     "grammar": [
       {"ko": "문장 끝 吗 = 예/아니오 질문: 你要咖啡吗？", "en": "吗 at the end makes a yes/no question: 你要咖啡吗？", "ex": [13]},
       {"ko": "숫자 + 양사 + 명사: 一杯咖啡 (커피 한 잔). 一는 4성 앞에선 2성, 그 외엔 4성으로 읽어요 (一杯 yì bēi).", "en": "Number + measure word + noun: 一杯咖啡. 一 is read yì before 1st/2nd/3rd tones, yí before 4th.", "ex": [14]},
       {"ko": "주문 공식: 我要 / 请给我 + 一杯 + 음료.", "en": "Ordering formula: 我要 / 请给我 + 一杯 + drink.", "ex": [15,17]},
       {"ko": "想 + 동사: ~하고 싶다. 你想喝什么？", "en": "想 + verb: want to. 你想喝什么？", "ex": [19]},
     ],
     "mission": {"ko": "카페에서 아이스 아메리카노 포장 주문하기", "en": "Order an iced Americano to go"}},
 4: {"theme": {"ko": "나라·직업·가족", "en": "Countries, jobs and family"},
     "pron": [["zhè","zè"],["nà","là"],["shū","sū"],["gē","kē"]],
     "grammar": [
       {"ko": "这 (이것) / 那 (저것) + 是 + 명사: 这是我朋友.", "en": "这 (this) / 那 (that) + 是 + noun: 这是我朋友.", "ex": [27]},
       {"ko": "A 的 B = A의 B: 我的咖啡, 老师的书. 가족·친구 앞에선 的를 자주 빼요 (我朋友).", "en": "A 的 B = A's B: 我的咖啡. Often dropped before family/friends (我朋友).", "ex": [25,40]},
       {"ko": "在 + 장소 + 동사: 我在公司工作 (회사에서 일해요).", "en": "在 + place + verb: 我在公司工作.", "ex": [34]},
       {"ko": "不는 4성 앞에서 2성: 不是 bú shì.", "en": "不 becomes bú before a 4th tone: 不是 bú shì.", "ex": [9]},
     ],
     "mission": {"ko": "비즈니스 모임에서 명함 주고받으며 소개하기", "en": "Exchange business cards and introduce yourself"}},
}

# ---------------- chat missions (conversation track, day 6 of each week)
MISSIONS = {
 1: [{"who":"老师","t":"同学们|tóngxuémen 好|hǎo ！","ko":"여러분, 안녕!","en":"Hello, everyone!"},
     {"choose":[("老师|lǎoshī 好|hǎo ！","선생님, 안녕하세요!","Hello, teacher!",True),("再见|zàijiàn ！","안녕히 가세요!","Goodbye!",False),("对不起|duìbuqǐ ！","미안합니다!","Sorry!",False)]},
     {"who":"同学","t":"认识|rènshi 你|nǐ 很|hěn 高兴|gāoxìng 。","ko":"만나서 반가워요.","en":"Nice to meet you."},
     {"choose":[("我|wǒ 也|yě 很|hěn 高兴|gāoxìng 。","저도 반가워요.","Nice to meet you too.",True),("不客气|bú kèqi 。","천만에요.","You're welcome.",False),("没关系|méi guānxi 。","괜찮아요.","It's okay.",False)]}],
 2: [{"who":"朋友","t":"你|nǐ 叫|jiào 什么|shénme 名字|míngzi ？","ko":"이름이 뭐예요?","en":"What's your name?"},
     {"choose":[("我|wǒ 叫|jiào 安娜|Ānnà 。","저는 안나예요.","I'm Anna.",True),("我|wǒ 是|shì 学生|xuésheng 。","저는 학생이에요.","I'm a student.",False),("我|wǒ 很|hěn 好|hǎo 。","저는 잘 지내요.","I'm fine.",False)]},
     {"who":"朋友","t":"你|nǐ 是|shì 哪国人|nǎ guó rén ？","ko":"어느 나라 사람이에요?","en":"Where are you from?"},
     {"choose":[("我|wǒ 是|shì 韩国人|Hánguó rén 。","저는 한국 사람이에요.","I'm Korean.",True),("我|wǒ 说|shuō 韩语|Hányǔ 。","저는 한국어를 해요.","I speak Korean.",False),("我|wǒ 家|jiā 很|hěn 大|dà 。","우리 집은 커요.","My home is big.",False)]}],
 3: [{"who":"店员","t":"你好|nǐ hǎo ！你|nǐ 想|xiǎng 喝|hē 什么|shénme ？","ko":"안녕하세요! 뭐 드시겠어요?","en":"Hi! What would you like to drink?"},
     {"choose":[("我|wǒ 要|yào 一|yì 杯|bēi 冰|bīng 美式|měishì 。","아이스 아메리카노 한 잔 주세요.","An iced Americano, please.",True),("我|wǒ 吃|chī 面包|miànbāo 。","저는 빵을 먹어요.","I eat bread.",False),("再见|zàijiàn ！","안녕히 계세요!","Goodbye!",False)]},
     {"who":"店员","t":"好的|hǎo de 。中杯|zhōngbēi 吗|ma ？","ko":"네. 중간 사이즈요?","en":"Sure. Medium?"},
     {"choose":[("好的|hǎo de ，中杯|zhōngbēi 。","네, 중간 사이즈요.","Yes, a medium.",True),("没关系|méi guānxi 。","괜찮아요.","It's okay.",False),("我|wǒ 不|bù 喝|hē 水|shuǐ 。","저는 물을 안 마셔요.","I don't drink water.",False)]},
     {"who":"店员","t":"一共|yígòng 二十|èrshí 块|kuài 。","ko":"모두 20위안이에요.","en":"That's 20 yuan."},
     {"choose":[("打包|dǎbāo ，谢谢|xièxie 。","포장이요, 감사합니다.","To go, thanks.",True),("多少钱|duōshao qián ？","얼마예요?","How much?",False),("不客气|bú kèqi 。","천만에요.","You're welcome.",False)]}],
 4: [{"who":"王经理","t":"您好|nín hǎo ！这|zhè 是|shì 我|wǒ 的|de 名片|míngpiàn 。","ko":"안녕하세요! 제 명함입니다.","en":"Hello! Here is my business card."},
     {"choose":[("谢谢|xièxie ！这|zhè 是|shì 我|wǒ 的|de 名片|míngpiàn 。","감사합니다! 제 명함이에요.","Thank you! Here's mine.",True),("那|nà 是|shì 谁|shéi ？","저 사람은 누구예요?","Who is that?",False),("我|wǒ 不|bù 吃|chī 苹果|píngguǒ 。","저는 사과를 안 먹어요.","I don't eat apples.",False)]},
     {"who":"王经理","t":"你|nǐ 在|zài 哪儿|nǎr 工作|gōngzuò ？","ko":"어디에서 일하세요?","en":"Where do you work?"},
     {"choose":[("我|wǒ 在|zài 公司|gōngsī 工作|gōngzuò ，我|wǒ 是|shì 职员|zhíyuán 。","회사에서 일해요, 직원이에요.","I work at a company; I'm on staff.",True),("我|wǒ 住|zhù 在|zài 首尔|Shǒu'ěr 。","저는 서울에 살아요.","I live in Seoul.",False),("我|wǒ 是|shì 学生|xuésheng 。","저는 학생이에요.","I'm a student.",False)]}],
}

PUNCT = set("。！？，、")

def parse(s):
    # pinyin may contain spaces ("不客气|bú kèqi"): glue loose latin words back onto the token before them
    parts = []
    for part in s.split():
        if "|" not in part and part not in PUNCT and parts and "|" in parts[-1]:
            parts[-1] += " " + part
        else:
            parts.append(part)
    toks = []
    for part in parts:
        if part in PUNCT:
            toks.append({"t": part, "p": ""})
        else:
            h, p = part.split("|")
            # a token may carry leading punctuation from the authoring format, e.g. "，谢谢|xièxie"
            lead = ""
            while h and h[0] in PUNCT:
                lead += h[0]; h = h[1:]
            if lead:
                toks.append({"t": lead, "p": ""})
            toks.append({"t": h, "p": p})
    return toks

def pinyin_line(toks):
    out = ""
    for t in toks:
        if not t["p"]:
            out += {"。": ".", "！": "!", "？": "?", "，": ",", "、": ","}.get(t["t"], t["t"])
        else:
            out += (" " if out and not out.endswith(" ") else "") + t["p"]
    out = out.replace(" ,", ",").strip()
    # capital letter at the start and after . ! ?
    chars = list(out); cap = True
    for i, c in enumerate(chars):
        if cap and c.isalpha():
            chars[i] = c.upper(); cap = False
        elif c in ".!?":
            cap = True
    return "".join(chars)

def hanzi_line(toks):
    return "".join(t["t"] for t in toks)

# ---------------- build word + sentence tables
words, sentences = {}, {}
day_words, day_sents = {}, {}
for w in sorted(W):
    for d, lst in enumerate(W[w], start=1):
        ids = []
        for i, (h, p, ko, en, pos, img) in enumerate(lst):
            wid = f"zh-w{w}d{d}-{i+1}"
            words[wid] = {"id": wid, "hanzi": h, "pinyin": p, "meaning": {"ko": ko, "en": en},
                          "pos": pos, "image": img, "hsk": 1, "week": w, "day": d}
            ids.append(wid)
        day_words[(w, d)] = ids
        sids = []
        for j, (src, ko, en) in enumerate(S[(w, d)]):
            sid = f"zh-s{w}d{d}-{j+1}"
            toks = parse(src)
            sentences[sid] = {"id": sid, "tokens": toks, "hanzi": hanzi_line(toks), "pinyin": pinyin_line(toks),
                              "meaning": {"ko": ko, "en": en}, "week": w, "day": d}
            sids.append(sid)
        day_sents[(w, d)] = sids

all_wids = list(words)
all_sids = list(sentences)
order = [(w, d) for w in sorted(W) for d in range(1, 7)]

def learned_before(w, d):
    out = []
    for k in order:
        if k == (w, d): break
        out += day_words[k]
    return out

def sents_before(w, d):
    out = []
    for k in order:
        if k == (w, d): break
        out += day_sents[k]
    return out

TONE = {"ā":1,"á":2,"ǎ":3,"à":4,"ē":1,"é":2,"ě":3,"è":4,"ī":1,"í":2,"ǐ":3,"ì":4,"ō":1,"ó":2,"ǒ":3,"ò":4,"ū":1,"ú":2,"ǔ":3,"ù":4,"ǖ":1,"ǘ":2,"ǚ":3,"ǜ":4}
def tone_of(syl):
    for ch in syl:
        if ch in TONE: return TONE[ch]
    return 5

def distractors(wid, pool, n=3):
    pool = [x for x in pool if x != wid and words[x]["meaning"]["en"] != words[wid]["meaning"]["en"]]
    random.shuffle(pool)
    return pool[:n]

qn = [0]
def qid():
    qn[0] += 1
    return f"zh-q{qn[0]:04d}"

def q_meaning(wid, pool):
    opts = [wid] + distractors(wid, pool)
    random.shuffle(opts)
    return {"id": qid(), "type": "choose_meaning", "prompt": {"word": wid}, "audio": words[wid]["hanzi"],
            "options": [{"meaning": words[o]["meaning"]} for o in opts], "answer": opts.index(wid), "xp": 10}

def q_reverse(wid, pool):
    opts = [wid] + distractors(wid, pool)
    random.shuffle(opts)
    return {"id": qid(), "type": "choose_word", "prompt": {"meaning": words[wid]["meaning"]},
            "options": [{"word": o, "hanzi": words[o]["hanzi"], "pinyin": words[o]["pinyin"]} for o in opts],
            "answer": opts.index(wid), "xp": 10}

def q_picture(wid, pool):
    pics = [x for x in pool if words[x]["image"] and x != wid]
    random.shuffle(pics)
    opts = [wid] + pics[:3]
    random.shuffle(opts)
    return {"id": qid(), "type": "listen_pick_picture", "audio": words[wid]["hanzi"],
            "options": [{"image": words[o]["image"], "word": o} for o in opts], "answer": opts.index(wid), "xp": 10}

def q_tone(wid):
    syls = words[wid]["pinyin"].replace("'", " ").split()
    s = syls[0]
    return {"id": qid(), "type": "pick_tone", "audio": words[wid]["hanzi"], "show": {"hanzi": words[wid]["hanzi"][0]},
            "syllable": s, "options": [1, 2, 3, 4, 5], "answer": tone_of(s), "xp": 10}

def q_pinyin_dictation(wid):
    syls = words[wid]["pinyin"].replace("'", " ").split()
    pieces = syls[:]
    extra = ["mā","bà","hǎo","nǐ","shì","chī","zhè","qǐng"]
    random.shuffle(extra)
    pieces += [x for x in extra if x not in syls][:2]
    random.shuffle(pieces)
    return {"id": qid(), "type": "pinyin_dictation", "audio": words[wid]["hanzi"], "blocks": pieces,
            "answer": syls, "reveal": {"hanzi": words[wid]["hanzi"], "pinyin": words[wid]["pinyin"]}, "xp": 10}

def q_minimal(pair):
    target = random.choice(pair)
    return {"id": qid(), "type": "minimal_pair", "audio_pinyin": target, "options": pair,
            "answer": pair.index(target), "xp": 10,
            "note": {"ko": "병음 음절만 읽는 음성이 필요해요 (녹음 파일 준비)", "en": "Needs audio of the bare syllable (recorded file)."}}

def q_order(sid):
    toks = [t for t in sentences[sid]["tokens"] if t["p"]]
    shuffled = toks[:]
    while len(toks) > 1 and shuffled == toks:
        random.shuffle(shuffled)
    return {"id": qid(), "type": "order_sentence", "prompt": {"meaning": sentences[sid]["meaning"]},
            "blocks": shuffled, "answer": [t["t"] for t in toks], "sentence": sid, "xp": 15}

def q_fill(sid, pool):
    toks = sentences[sid]["tokens"]
    idx = [i for i, t in enumerate(toks) if t["p"] and any(words[w]["hanzi"] == t["t"] for w in pool)]
    if not idx: return None
    i = random.choice(idx)
    right = next(w for w in pool if words[w]["hanzi"] == toks[i]["t"])
    opts = [right] + distractors(right, pool)
    random.shuffle(opts)
    shown = [dict(t) if k != i else {"t": "＿＿", "p": "＿＿"} for k, t in enumerate(toks)]
    return {"id": qid(), "type": "fill_blank", "tokens": shown, "meaning": sentences[sid]["meaning"],
            "options": [{"word": o, "hanzi": words[o]["hanzi"], "pinyin": words[o]["pinyin"]} for o in opts],
            "answer": opts.index(right), "sentence": sid, "xp": 15}

def q_true_false(sid, spool):
    other = [x for x in spool if x != sid]
    lie = random.random() < 0.5 and other
    shown = sentences[random.choice(other)]["meaning"] if lie else sentences[sid]["meaning"]
    return {"id": qid(), "type": "listen_true_false", "audio": sentences[sid]["hanzi"], "sentence": sid,
            "statement": shown, "answer": (not lie), "xp": 10}

def q_match(wids):
    return {"id": qid(), "type": "match_pairs", "seconds": 30,
            "pairs": [{"word": w, "hanzi": words[w]["hanzi"], "pinyin": words[w]["pinyin"], "meaning": words[w]["meaning"]} for w in wids],
            "xp": 15}

days = []
for (w, d) in order:
    new = day_words[(w, d)]
    prev = learned_before(w, d)
    pool = prev + new
    srs = prev[-12:]  # words due again soon (the app's SRS decides the real list)
    quizzes = []
    for x in new: quizzes.append(q_meaning(x, pool))
    for x in new[:2]: quizzes.append(q_reverse(x, pool))
    pics = [x for x in new if words[x]["image"]]
    if pics: quizzes.append(q_picture(random.choice(pics), pool))
    for x in new: quizzes.append(q_tone(x))
    quizzes.append(q_pinyin_dictation(random.choice(new)))
    for pair in WEEK[w]["pron"][:2]: quizzes.append(q_minimal(pair))
    for sid in day_sents[(w, d)]:
        if len([t for t in sentences[sid]["tokens"] if t["p"]]) >= 2:
            quizzes.append(q_order(sid))
    for sid in day_sents[(w, d)][:2]:
        f = q_fill(sid, pool)
        if f: quizzes.append(f)
    spool = sents_before(w, d) + day_sents[(w, d)]
    for sid in day_sents[(w, d)][:2]: quizzes.append(q_true_false(sid, spool))
    quizzes.append(q_match((new + srs[-2:])[:6]))
    # shadowing: today's new sentences (max 4) + review from earlier days, fixed part <= 7
    review = sents_before(w, d)[-6:]
    fixed = day_sents[(w, d)][:4]
    fixed += review[-(7 - len(fixed)):] if review else []
    fixed = fixed[:7]
    shadow = {"fixed": fixed, "redoSlots": 3, "maxPerDay": 10,
              "steps": ["listen", "repeat_x3", "record_and_compare", "self_rate"],
              "selfRate": [{"ko": "똑같다", "en": "Same"}, {"ko": "조금 다르다", "en": "A bit off"}, {"ko": "다시 할래", "en": "Again tomorrow"}]}
    def ids(types): return [q["id"] for q in quizzes if q["type"] in types]
    exam = {"blocks": [
        {"block": "review", "minutes": 15, "srsWords": srs},
        {"block": "new_words", "minutes": 20, "words": new, "quizzes": ids({"choose_meaning", "choose_word"})},
        {"block": "grammar", "minutes": 15, "cards": [i for i, _ in enumerate(WEEK[w]["grammar"])][: (2 if d <= 3 else 4)]},
        {"block": "listening", "minutes": 25, "quizzes": ids({"listen_pick_picture", "pick_tone", "pinyin_dictation", "minimal_pair", "listen_true_false"})},
        {"block": "reading", "minutes": 20, "quizzes": ids({"fill_blank"})},
        {"block": "writing", "minutes": 10, "quizzes": ids({"order_sentence"})},
        {"block": "shadowing", "minutes": 10, "maxSentences": 10},
        {"block": "wrap_up", "minutes": 5, "quizzes": ids({"match_pairs"})},
    ]}
    convo = {"blocks": [
        {"block": "review", "minutes": 15, "srsWords": srs},
        {"block": "new_expressions", "minutes": 20, "words": new, "sentences": day_sents[(w, d)]},
        {"block": "pattern", "minutes": 10, "cards": [i for i, _ in enumerate(WEEK[w]["grammar"])][:2]},
        {"block": "listening", "minutes": 30, "quizzes": ids({"listen_pick_picture", "listen_true_false", "pick_tone", "minimal_pair"}), "speeds": [0.7, 1.0]},
        {"block": "reading", "minutes": 15, "quizzes": ids({"fill_blank", "choose_word"})},
        {"block": "build", "minutes": 10, "quizzes": ids({"order_sentence"})},
        {"block": "shadowing", "minutes": 10, "maxSentences": 10},
        {"block": "mission", "minutes": 10, "mission": f"zh-m{w}" if d == 6 else None, "quizzes": ids({"match_pairs"})},
    ]}
    for b in (exam, convo):
        assert sum(x["minutes"] for x in b["blocks"]) == 120, (w, d)
    days.append({"week": w, "day": d, "id": f"zh-w{w}d{d}", "theme": WEEK[w]["theme"],
                 "newWords": new, "sentences": day_sents[(w, d)], "quizzes": quizzes, "shadowing": shadow,
                 "tracks": {"exam": exam, "conversation": convo}})
    assert len(shadow["fixed"]) + shadow["redoSlots"] <= 10

# day 7 of each week: review + mock (exam) / story mission (conversation)
for w in sorted(W):
    wk_words = [x for d in range(1, 7) for x in day_words[(w, d)]]
    wk_sents = [x for d in range(1, 7) for x in day_sents[(w, d)]]
    pool = learned_before(w, 1) + wk_words
    mock = []
    for x in random.sample(wk_words, 4): mock.append(q_picture(x, pool) if words[x]["image"] else q_meaning(x, pool))
    for sid in random.sample(wk_sents, 3): mock.append(q_true_false(sid, wk_sents))
    for sid in random.sample(wk_sents, 3):
        f = q_fill(sid, pool)
        mock.append(f if f else q_order(sid))
    boss = random.sample(mock, 10)
    days.append({"week": w, "day": 7, "id": f"zh-w{w}d7", "theme": WEEK[w]["theme"], "newWords": [], "sentences": [],
                 "quizzes": mock, "shadowing": {"fixed": wk_sents[:7], "redoSlots": 3, "maxPerDay": 10,
                 "steps": ["listen", "repeat_x3", "record_and_compare", "self_rate"]},
                 "tracks": {
                    "exam": {"blocks": [{"block": "mini_mock", "minutes": 60, "quizzes": [q["id"] for q in mock], "style": "HSK 1"},
                                        {"block": "mistake_review", "minutes": 30},
                                        {"block": "weak_words", "minutes": 20, "srsWords": wk_words},
                                        {"block": "shadowing", "minutes": 10, "maxSentences": 10}]},
                    "conversation": {"blocks": [{"block": "story_mission", "minutes": 60, "mission": f"zh-m{w}"},
                                        {"block": "review", "minutes": 50, "srsWords": wk_words, "bossBattle": [q["id"] for q in boss]},
                                        {"block": "shadowing", "minutes": 10, "maxSentences": 10}]}}})

days.sort(key=lambda x: (x["week"], x["day"]))

missions = {}
for w, steps in MISSIONS.items():
    out = []
    for st in steps:
        if "who" in st:
            toks = parse(st["t"])
            out.append({"speaker": st["who"], "tokens": toks, "hanzi": hanzi_line(toks), "pinyin": pinyin_line(toks),
                        "meaning": {"ko": st["ko"], "en": st["en"]}})
        else:
            ch = []
            for src, ko, en, ok in st["choose"]:
                toks = parse(src)
                ch.append({"tokens": toks, "hanzi": hanzi_line(toks), "pinyin": pinyin_line(toks), "meaning": {"ko": ko, "en": en}, "correct": ok})
            random.shuffle(ch)
            out.append({"choose": ch})
    missions[f"zh-m{w}"] = {"id": f"zh-m{w}", "title": WEEK[w]["mission"], "steps": out}

grammar = {f"zh-g{w}-{i}": {"week": w, "text": {"ko": g["ko"], "en": g["en"]}, "examples": [all_sids[k] for k in g["ex"]]}
           for w in WEEK for i, g in enumerate(WEEK[w]["grammar"])}

data = {
  "meta": {"app": "Momoring", "language": "zh", "scope": "weeks 1-4 (month 1)", "version": "2026-12-22",
           "nativeLanguages": ["ko", "en"], "tracks": ["exam", "conversation"],
           "rules": {"romanizationUnderEveryChineseItem": True, "maxShadowingSentencesPerDay": 10,
                     "speechRecognition": False, "minutesPerDay": 120,
                     "answerChecking": "on-device (option index, block order, stroke order)"}},
  "words": words, "sentences": sentences, "grammar": grammar, "missions": missions, "days": days,
}
json.dump(data, open(OUT, "w"), ensure_ascii=False, indent=1)

# checks
for wid, w_ in words.items(): assert w_["pinyin"], wid
for sid, s_ in sentences.items():
    for t in s_["tokens"]:
        assert t["t"] in PUNCT or t["p"], (sid, t)
print("words", len(words), "sentences", len(sentences), "quizzes", sum(len(d["quizzes"]) for d in days), "days", len(days), "missions", len(missions))
