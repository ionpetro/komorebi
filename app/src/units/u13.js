(function(){
// Chapter 13 · Lessons: practice for what Ion covered in live tutor lessons (Preply, with Risa).
// One Komorebi lesson per class. To add a class: append lesson(N, ...) to `lessons` below,
// keep the same eight-item shape (4 words, 1 sentence, 1 grammar, 1 culture, 1 scenario),
// then run `npm run validate && npm test && npm run build`.
const general='Original teaching example; standard Japanese';
const p=([ja,kana,romaji,meaning])=>({ja,kana,romaji,meaning});
const d=(speaker,a)=>({speaker,...p(a)});
const w=(a,distractors,say)=>({kind:'word',...p(a),distractors,say,src:general,status:'general'});
const s=(a,tiles,distractors,say)=>({kind:'sentence',...p(a),tiles:tiles.map(([ja,romaji])=>({ja,romaji})),distractors:distractors.map(([ja,romaji])=>({ja,romaji})),transfer:false,say,src:general,status:'general'});
const g=(title,explanation,examples,q,options,answer,why)=>({kind:'grammar',title,explanation,examples:examples.map(p),quiz:{q,options,answer,why},say:explanation,src:general,status:'general'});
const c=(title,place,body,q,options,answer,why)=>({kind:'culture',title,place,body,src:general,quiz:{q,options,answer,why},say:body,status:'general'});
const cs=(title,place,body,src,q,options,answer,why)=>({kind:'culture',title,place,body,src,quiz:{q,options,answer,why},say:body,status:'sourced'});
const q=(title,scene,prompt,options,answer)=>({kind:'scenario',title,scene,q:prompt,options:options.map(([text,why])=>({text,why})),answer,transfer:true,say:'Use what you practiced in class to choose the response that fits.',src:general,status:'general'});
// Exam helpers. st: a sentence build asked first, with no teaching card before it.
// wt: a word asked first, with no teaching card before it.
const st=(a,tiles,distractors,say)=>({...s(a,tiles,distractors,say),transfer:true});
const wt=(a,distractors,say)=>({...w(a,distractors,say),transfer:true});
// Talk with Risa. sp: Risa says a line, you answer out loud from an English cue, then compare with the model.
// sh: shadowing, hear a line and say it right after.
const sp=(title,risa,cue,ans,say)=>({kind:'speak',mode:'answer',title,prompt:p(risa),cue,answer:p(ans),say,transfer:true,src:general,status:'general'});
const sh=(title,line,say)=>({kind:'speak',mode:'shadow',title,prompt:p(line),answer:p(line),say,transfer:true,src:general,status:'general'});
const lesson=(n,title,scene,mission,dialogue,items)=>({id:`u13l${n}`,title,scene,mission,dialogue,items:items.map((item,i)=>({id:`u13-${n}-${i+1}`,...item}))});
const unit={id:'u13',title:'Lessons',blurb:'Practice what you covered in your live lessons with Risa. A new lesson after each class.',place:'Class with Risa',focus:'Your tutor lessons · self-introduction · word order · verb endings · particles · questions · counting people · numbers and ages · jobs and school · weekends · year-end holidays · scripts and history · festivals · fish · revision exams · levelled exams 1–4 · talk with Risa · what you missed: phrases, calendar, prices, deshita, polite questions, transport · this and that · asking the way · describing words · Tokyo and Osaka · it was fun, it was not good · the soft no · New Year goodbyes',lessons:[

// Class 1 · Nov 16, 2026 · trial lesson: self-introduction, word order, wa and desu.
lesson(1,'Class 1 · Watashi wa Ion desu','Your first class with Risa (Nov 16). She asks you to introduce yourself in Japanese.','Say out loud: Watashi wa Ion desu. Girisha-jin desu. Dōzo yoroshiku onegaishimasu. Repeat it until you can say it without looking.',[
d('Risa',['はじめまして。リサです。','はじめまして。リサです。','Hajimemashite. Risa desu.','Nice to meet you. I am Risa.']),
d('You',['私はイオンです。ギリシャ人です。','わたしはイオンです。ギリシャじんです。','Watashi wa Ion desu. Girisha-jin desu.','I am Ion. I am Greek.']),
d('You',['どうぞよろしくお願いします。','どうぞよろしくおねがいします。','Dōzo yoroshiku onegaishimasu.','Nice to meet you (please treat me well).'])],[
w(['私','わたし','watashi','I / me'],['you','he / she','we'],'Watashi means I. In "watashi wa" the は is the topic marker, read wa: "as for me".'),
w(['です','です','desu','is / am / are (polite)'],['to go','not','and'],'Desu ends a polite sentence: "X desu" = "it is X". It always comes last, like the verb.'),
w(['ギリシャ人','ギリシャじん','Girisha-jin','a Greek person'],['a Japanese person','an American person','a teacher'],'Country + jin (人, person) = a person from that country. Girisha is Greece.'),
w(['どうぞよろしくお願いします','どうぞよろしくおねがいします','dōzo yoroshiku onegaishimasu','Nice to meet you / please treat me well'],['Thank you for the meal','See you tomorrow','I am sorry'],'Said at the end of a self-introduction. Risa: it works like "nice to meet you" and "please" at once.'),
s(['私はイオンです。','わたしはイオンです。','Watashi wa Ion desu.','I am Ion.'],[['私','watashi'],['は','wa'],['イオン','Ion'],['です','desu']],[['を','o']],'Topic, then wa, then your name, then desu at the very end.'),
g('Word order: the verb comes last','Japanese puts things in the opposite order to English. Topic + particle + the rest + verb, and the verb (or desu) is always at the end. は (wa) marks what you are talking about.',[['私はイオンです。','わたしはイオンです。','Watashi wa Ion desu.','I am Ion.'],['私はギリシャ人です。','わたしはギリシャじんです。','Watashi wa Girisha-jin desu.','I am Greek.']],'Which order is correct?',['私はイオンです (watashi wa Ion desu)','です私はイオン (desu watashi wa Ion)','私はですイオン (watashi wa desu Ion)'],'私はイオンです (watashi wa Ion desu)','Desu goes last; the topic with wa goes first.'),
c('Two scripts for sounds','Class 1','Risa explained two of the scripts: hiragana for Japanese words and readings, and katakana for words from other languages. Your name is foreign, so it is written in katakana: イオン. You chose to focus on speaking first and learn the characters later.','Which script would usually write your name, Ion?',['Katakana: イオン','Hiragana: イオン','Only romaji: Ion'],'Katakana: イオン','Foreign names and loanwords are usually written in katakana.'),
q('Meeting someone new','At a meetup in Tokyo, someone says はじめまして (hajimemashite — nice to meet you) and gives their name.','Which reply is a complete, polite self-introduction?',[
['私はイオンです。ギリシャ人です。どうぞよろしくお願いします。 (Watashi wa Ion desu. Girisha-jin desu. Dōzo yoroshiku onegaishimasu.)','Name, where you are from, then the closing phrase: exactly what you practiced.'],
['イオン私はです。 (Ion watashi wa desu.)','The pieces are right but desu must come last and the topic first.'],
['ギリシャ人をです。 (Girisha-jin o desu.)','を (o) marks an object; it does not go before desu, and you have not said your name.']],0)
]),

lesson(2,'Class 1 · My birthday is Dec 30','Still in class 1. Risa asks about your birthday, and you say more without repeating watashi wa.','Say out loud: Tanjōbi wa jūni-gatsu sanjū-nichi desu. Then introduce yourself in three sentences, saying watashi wa only once.',[
d('Risa',['お誕生日はいつですか。','おたんじょうびはいつですか。','O-tanjōbi wa itsu desu ka.','When is your birthday?']),
d('You',['誕生日は十二月三十日です。','たんじょうびはじゅうにがつさんじゅうにちです。','Tanjōbi wa jūni-gatsu sanjū-nichi desu.','My birthday is December 30th.']),
d('Risa',['いいですね。','いいですね。','Ii desu ne.','That is nice.'])],[
w(['誕生日','たんじょうび','tanjōbi','birthday'],['holiday','weekend','New Year'],'Tanjōbi = birthday. When asking someone else, people often add o: o-tanjōbi. About yourself, say tanjōbi.'),
w(['十二月','じゅうにがつ','jūni-gatsu','December'],['February','the 12th','twelve people'],'Months are number + gatsu: jūni (12) + gatsu = December.'),
w(['三十日','さんじゅうにち','sanjū-nichi','the 30th (of the month)'],['30 people','30 minutes','the 3rd'],'Dates are number + nichi: sanjū (30) + nichi = the 30th.'),
w(['いつ','いつ','itsu','when'],['where','who','what'],'Itsu = when. "... wa itsu desu ka" asks when something is.'),
s(['誕生日は十二月三十日です。','たんじょうびはじゅうにがつさんじゅうにちです。','Tanjōbi wa jūni-gatsu sanjū-nichi desu.','My birthday is December 30th.'],[['誕生日','tanjōbi'],['は','wa'],['十二月','jūni-gatsu'],['三十日','sanjū-nichi'],['です','desu']],[['十三日','jūsan-nichi']],'Same pattern as class 1: topic + wa + information + desu. In dates, the month comes before the day.'),
g('Say watashi wa once','Once it is clear you are talking about yourself, Risa said you do not need to repeat watashi wa. Each next sentence can be just the information + desu.',[['私はイオンです。ギリシャ人です。','わたしはイオンです。ギリシャじんです。','Watashi wa Ion desu. Girisha-jin desu.','I am Ion. I am Greek.']],'You already said 私はイオンです (watashi wa Ion desu). How do you say "I am Greek" next?',['ギリシャ人です (Girisha-jin desu)','私は私はギリシャ人です (watashi wa watashi wa Girisha-jin desu)','ギリシャ人 (Girisha-jin) with no desu'],'ギリシャ人です (Girisha-jin desu)','The topic carries over, but keep desu to stay polite.'),
c('Loanwords you already know','Class 1','Words borrowed from other languages are written in katakana and often sound familiar when read aloud, like パーティー (pātī, party) or ピアノ (piano). Some came from Greek through English: you noticed "comedy" comes from the Greek κωμῳδία (kōmōidía); in Japanese it is コメディー (komedī).','Why does パーティー (pātī) sound familiar?',['It is a loanword from English "party", written in katakana','It is an old native Japanese word','It is written in hiragana because it is short'],'It is a loanword from English "party", written in katakana','Katakana loanwords keep the sound of the original word, adapted to Japanese syllables.'),
q('When is your birthday?','A new friend asks: お誕生日はいつですか (o-tanjōbi wa itsu desu ka — when is your birthday?).','Which answer is right for you?',[
['十二月三十日です。 (Jūni-gatsu sanjū-nichi desu.)','December 30th, with desu: a full polite answer.'],
['三十日十二月です。 (Sanjū-nichi jūni-gatsu desu.)','In Japanese the month comes before the day.'],
['ギリシャ人です。 (Girisha-jin desu.)','That says you are Greek; the question was about your birthday.']],0)
]),

// Class 1 · what you missed · from Risa's class notes (Google Doc, read Dec 21): everyday phrases, then calendar and prices.
lesson(28,'Class 1 · Missed: everyday phrases','From Risa\'s notes for class 1. The small phrases Japanese people say all day: at work, when lost, before eating, coming home.','Say out loud: Otsukaresama desu. Sumimasen, wakarimasen. Daijōbu desu. Then the greetings for morning, afternoon, evening and night.',[
d('Risa',['お疲れさまです。','おつかれさまです。','Otsukaresama desu.','Hi (thanks for your hard work).']),
d('You',['お疲れさまです。','おつかれさまです。','Otsukaresama desu.','Hi (you too).']),
d('Risa',['わかりますか。','わかりますか。','Wakarimasu ka.','Does it make sense?']),
d('You',['はい、わかりました。','はい、わかりました。','Hai, wakarimashita.','Yes, I understood.'])],[
w(['お疲れさまです','おつかれさまです','otsukaresama desu','hi / thanks for your hard work (at work)'],['good night','excuse me','welcome home'],'Risa\'s "very useful word". It first praised someone\'s hard work; now you say it like "hi" to anyone at work, any time.'),
w(['すみません','すみません','sumimasen','excuse me / sorry'],['thank you for the meal','see you tomorrow','I am home'],'Sumimasen gets attention (excuse me), says a light sorry, and even a small thank-you.'),
w(['わかりました','わかりました','wakarimashita','I understood / got it'],['I do not understand','does it make sense?','are you OK?'],'Wakarimasu ka = does it make sense? Wakarimashita = I understood (the -mashita past).'),
w(['わかりません','わかりません','wakarimasen','I don\'t understand / I am not sure'],['I understood','is it OK?','I am fine'],'The -masen ending makes it negative: I don\'t understand. Very useful in class.'),
w(['大丈夫です','だいじょうぶです','daijōbu desu','I am OK / it is fine'],['I am sorry','it is expensive','I am tired'],'Daijōbu desu ka? = are you OK? Daijōbu desu = I am OK. Not OK: daijōbu ja arimasen.'),
w(['こちらこそ','こちらこそ','kochira koso','likewise / the pleasure is mine'],['nice to meet you','see you later','not at all'],'When someone says dōzo yoroshiku onegaishimasu, answer: kochira koso, dōzo yoroshiku onegaishimasu.'),
g('Greetings through the day','Risa\'s greeting list. Morning: ohayō gozaimasu. Daytime, and a general hi: konnichiwa. Evening: konbanwa. Going to bed: oyasuminasai. Leaving: sayōnara, or with friends mata ne. Coming home: tadaima (I\'m back), and the family answers okaerinasai (welcome back).',[['おはようございます。','おはようございます。','Ohayō gozaimasu.','Good morning.'],['こんばんは。','こんばんは。','Konbanwa.','Good evening.'],['ただいま。おかえりなさい。','ただいま。おかえりなさい。','Tadaima. Okaerinasai.','I\'m back. Welcome back.']],'It is 8 pm and you walk into a restaurant. What do you say?',['こんばんは (konbanwa)','おはようございます (ohayō gozaimasu)','おやすみなさい (oyasuminasai)'],'こんばんは (konbanwa)','Konbanwa is for the evening. Oyasuminasai is only for going to bed.'),
c('Itadakimasu and gochisōsama','Class 1','Risa asked what Japanese people say around a meal. Before eating: itadakimasu. After eating: gochisōsama deshita. Both thank the people who made the food and the food itself, and you say them with your hands together.','You have just finished eating at a friend\'s home. What do you say?',['ごちそうさまでした (gochisōsama deshita)','いただきます (itadakimasu)','はじめまして (hajimemashite)'],'ごちそうさまでした (gochisōsama deshita)','Itadakimasu is before the meal; gochisōsama deshita is after.'),
s(['すみません、わかりません。','すみません、わかりません。','Sumimasen, wakarimasen.','Sorry, I don\'t understand.'],[['すみません','sumimasen'],['わかりません','wakarimasen']],[['わかりました','wakarimashita']],'Sorry first, then the -masen negative: I don\'t understand.'),
q('Leaving the office','It is 6 pm in a Tokyo office. A colleague stands up, packs her bag and says she is going home.','What do you say to her?',[
['お疲れさまです。 (Otsukaresama desu.)','The everyday work phrase: thanks for your hard work today.'],
['おはようございます。 (Ohayō gozaimasu.)','That is good morning.'],
['いただきます。 (Itadakimasu.)','That is said before eating.']],0),
sp('Did you get it?',['わかりましたか。','わかりましたか。','Wakarimashita ka.','Did you get it?'],'Say yes, you understood.',['はい、わかりました。','はい、わかりました。','Hai, wakarimashita.','Yes, I understood.'],'Answer with her verb in the same -mashita ending.'),
sp('Nice to meet you',['どうぞよろしくお願いします。','どうぞよろしくおねがいします。','Dōzo yoroshiku onegaishimasu.','Nice to meet you.'],'Say "likewise, nice to meet you".',['こちらこそ、どうぞよろしくお願いします。','こちらこそ、どうぞよろしくおねがいします。','Kochira koso, dōzo yoroshiku onegaishimasu.','Likewise, nice to meet you.'],'Kochira koso first, then repeat her phrase.')
]),

lesson(29,'Class 1 · Missed: days, dates and prices','From Risa\'s notes for class 1. The calendar page: days of the week, months, the special dates, big numbers, and asking how much.','Say out loud the seven days from getsuyōbi to nichiyōbi. Then today\'s date: Kyō wa jūni-gatsu ... desu. Then ask: Zenbu de ikura desu ka.',[
d('Risa',['今日は何月何日ですか。','きょうはなんがつなんにちですか。','Kyō wa nangatsu nannichi desu ka.','What is the date today?']),
d('You',['十二月二十二日です。','じゅうにがつにじゅうににちです。','Jūni-gatsu nijūni-nichi desu.','It is December 22nd.']),
d('Risa',['何曜日ですか。','なんようびですか。','Nan-yōbi desu ka.','What day of the week is it?']),
d('You',['火曜日です。','かようびです。','Kayōbi desu.','It is Tuesday.'])],[
g('The seven days','Each day is a picture word + yōbi (day of the week): nichi (sun) Sunday, getsu (moon) Monday, ka (fire) Tuesday, sui (water) Wednesday, moku (wood) Thursday, kin (gold) Friday, do (earth) Saturday.',[['月曜日','げつようび','getsuyōbi','Monday'],['水曜日','すいようび','suiyōbi','Wednesday'],['金曜日','きんようび','kin\'yōbi','Friday'],['土曜日','どようび','doyōbi','Saturday']],'Which day is 火曜日 (kayōbi), "fire day"?',['Tuesday','Thursday','Sunday'],'Tuesday','Ka (fire) = Tuesday. Moku (wood) is Thursday and nichi (sun) is Sunday.'),
w(['月曜日','げつようび','getsuyōbi','Monday'],['Sunday','Friday','the 1st of the month'],'Getsu (moon) + yōbi. Monday, moon day, like in English.'),
w(['何曜日','なんようび','nan-yōbi','what day of the week'],['what date','what month','what time'],'Nan (what) + yōbi. Ashita wa nan-yōbi desu ka = what day is it tomorrow?'),
g('Months: number + gatsu','Months are just the number + gatsu: ichi-gatsu (January) to jūni-gatsu (December). Three to watch: April is shi-gatsu (not yon), July is shichi-gatsu (not nana), September is ku-gatsu (not kyū).',[['四月','しがつ','shi-gatsu','April'],['七月','しちがつ','shichi-gatsu','July'],['九月','くがつ','ku-gatsu','September']],'How do you say April?',['しがつ (shi-gatsu)','よんがつ (yon-gatsu)','よっか (yokka)'],'しがつ (shi-gatsu)','April uses shi. Yokka is the 4th of the month, a date.'),
g('Dates with their own names','Most dates are number + nichi, like sanjū-nichi (30th). But 1 to 10, the 14th, 20th and 24th have their own words: tsuitachi (1st), futsuka (2nd), mikka (3rd), yokka (4th), itsuka (5th), muika (6th), nanoka (7th), yōka (8th), kokonoka (9th), tōka (10th), jūyokka (14th), hatsuka (20th), nijūyokka (24th).',[['一日','ついたち','tsuitachi','the 1st'],['二十日','はつか','hatsuka','the 20th'],['十四日','じゅうよっか','jūyokka','the 14th']],'How do you say "January 1st"?',['いちがつついたち (ichi-gatsu tsuitachi)','いちがついちにち (ichi-gatsu ichi-nichi)','ついたちいちがつ (tsuitachi ichi-gatsu)'],'いちがつついたち (ichi-gatsu tsuitachi)','The 1st is tsuitachi, and the month comes first.'),
w(['二十日','はつか','hatsuka','the 20th (of the month)'],['20 people','the 2nd','20 years old'],'The 20th has its own word: hatsuka. The 2nd is futsuka.'),
s(['今日は何月何日ですか。','きょうはなんがつなんにちですか。','Kyō wa nangatsu nannichi desu ka.','What is the date today?'],[['今日','kyō'],['は','wa'],['何月','nangatsu'],['何日','nannichi'],['です','desu'],['か','ka']],[['何曜日','nan-yōbi']],'What month (nangatsu), what day (nannichi), then desu ka.'),
g('Big numbers: hyaku, sen, man','100 = hyaku, 1,000 = sen, 10,000 = man. Japanese counts big numbers in groups of 10,000: 20,000 is ni-man, 100,000 is jū-man (ten man), 1,000,000 is hyaku-man (a hundred man).',[['一万','いちまん','ichi-man','10,000'],['十万','じゅうまん','jū-man','100,000'],['百万','ひゃくまん','hyaku-man','1,000,000']],'How do you say 10,000?',['いちまん (ichi-man)','じゅうせん (jū-sen)','ひゃくせん (hyaku-sen)'],'いちまん (ichi-man)','10,000 has its own word, man. Ten sen is not used.'),
w(['いくらですか','いくらですか','ikura desu ka','how much is it?'],['how many people?','what time is it?','where is it?'],'Ikura = how much (money). At the till: zenbu de ikura desu ka? = how much altogether?'),
q('At the supermarket','You put three things on the counter and ask: 全部でいくらですか (zenbu de ikura desu ka — how much altogether?). The cashier says: 千五百円です (sen-gohyaku en desu).','How much do you pay?',[
['1,500 yen','Sen (1,000) + gohyaku (500) = 1,500.'],
['15,000 yen','That would be ichi-man gosen en.'],
['500 yen','Gohyaku alone is 500; sen in front adds 1,000.']],0),
sp('Tomorrow',['明日は何曜日ですか。','あしたはなんようびですか。','Ashita wa nan-yōbi desu ka.','What day is it tomorrow?'],'Say it is Wednesday.',['水曜日です。','すいようびです。','Suiyōbi desu.','It is Wednesday.'],'Sui (water) + yōbi + desu.'),
sp('Yesterday\'s date',['昨日は何月何日でしたか。','きのうはなんがつなんにちでしたか。','Kinō wa nangatsu nannichi deshita ka.','What was the date yesterday?'],'Say it was December 21st.',['十二月二十一日でした。','じゅうにがつにじゅういちにちでした。','Jūni-gatsu nijūichi-nichi deshita.','It was December 21st.'],'Yesterday is past, so deshita, not desu.')
]),

// Class 2 · Nov 22, 2026 · the four verb endings, then the core particles.
lesson(3,'Class 2 · Four verb endings','Your second class with Risa (Nov 22). She asks what you did today.','Say out loud: ikimasu, ikimashita, ikimasen, ikimasen deshita. Then tell Risa about your day: Kyōkai ni ikimashita. Sore kara bābekyū o shimashita.',[
d('Risa',['今日は何をしましたか。','きょうはなにをしましたか。','Kyō wa nani o shimashita ka.','What did you do today?']),
d('You',['教会に行きました。それからバーベキューをしました。','きょうかいにいきました。それからバーベキューをしました。','Kyōkai ni ikimashita. Sore kara bābekyū o shimashita.','I went to church. After that, I had a barbecue.']),
d('Risa',['いいですね。','いいですね。','Ii desu ne.','That sounds nice.'])],[
w(['行きます','いきます','ikimasu','to go / I go'],['to come','to eat','to work'],'Ikimasu is the polite present form of "go". It can also mean "will go". Change only the ending to change the time.'),
w(['します','します','shimasu','to do / I do'],['to go','to see','to be'],'Shimasu means "do". Put it after a noun to make an activity: bābekyū o shimasu, "have a barbecue".'),
w(['働きます','はたらきます','hatarakimasu','to work'],['to rest','to study','to travel'],'One of the two ways Risa gave for "work". The other is shigoto o shimasu, literally "do work".'),
w(['それから','それから','sore kara','and then / after that'],['because','but','before that'],'Use sore kara to connect events in order: this happened, and then that happened.'),
s(['教会に行きました。それからバーベキューをしました。','きょうかいにいきました。それからバーベキューをしました。','Kyōkai ni ikimashita. Sore kara bābekyū o shimashita.','I went to church. After that, I had a barbecue.'],[['教会','kyōkai'],['に','ni'],['行きました','ikimashita'],['それから','sore kara'],['バーベキュー','bābekyū'],['を','o'],['しました','shimashita']],[['行きません','ikimasen']],'Two finished actions, so both verbs end in -mashita. Each verb closes its own sentence.'),
g('The four endings','Keep the start of the verb and swap the ending. -masu: do or will do. -mashita: did. -masen: do not or will not. -masen deshita: did not. For desu, the negative is different: ja arimasen, "am not".',[['行きます。','いきます。','Ikimasu.','I go / I will go.'],['行きました。','いきました。','Ikimashita.','I went.'],['行きません。','いきません。','Ikimasen.','I do not go / I will not go.'],['行きませんでした。','いきませんでした。','Ikimasen deshita.','I did not go.']],'How do you say "I did not go"?',['行きませんでした (ikimasen deshita)','行きました (ikimashita)','行きません (ikimasen)'],'行きませんでした (ikimasen deshita)','-masen deshita is the past negative: it did not happen.'),
c('San and o- show respect','Class 2','Add san after another person\'s name: Risa-san. Do not add it to your own name. In the same way, o- makes a word polite when it concerns the other person: o-namae (your name), o-shigoto (your work). About yourself, say namae and shigoto.','How do you tell someone your name politely?',['イオンです (Ion desu)','イオンさんです (Ion-san desu)','お名前はイオンです (o-namae wa Ion desu)'],'イオンです (Ion desu)','San and the polite o- are for other people, not for yourself.'),
q('Did you go?','Risa asks: 教会に行きましたか (kyōkai ni ikimashita ka — did you go to church?). This time, you stayed home.','Which answer is correct?',[
['いいえ、行きませんでした。 (Iie, ikimasen deshita.)','No, I did not go: the past negative fits a question about the past.'],
['いいえ、行きません。 (Iie, ikimasen.)','This means you do not go or will not go. It does not describe what already happened.'],
['はい、行きました。 (Hai, ikimashita.)','This says yes, you went, but you stayed home.']],0)
]),

lesson(4,'Class 2 · Small words, big jobs','Still in class 2. Risa asks where you are from, and you practice the small particles that hold a sentence together.','Say out loud: Nihon-jin ja arimasen. Girisha kara kimashita. Then ask politely: O-tearai wa doko desu ka.',[
d('Risa',['イオンさんは日本人ですか。','イオンさんはにほんじんですか。','Ion-san wa Nihon-jin desu ka.','Ion, are you Japanese?']),
d('You',['いいえ、日本人じゃありません。ギリシャから来ました。','いいえ、にほんじんじゃありません。ギリシャからきました。','Iie, Nihon-jin ja arimasen. Girisha kara kimashita.','No, I am not Japanese. I came from Greece.']),
d('Risa',['そうですか。','そうですか。','Sō desu ka.','Oh, I see.'])],[
w(['どこ','どこ','doko','where'],['when','who','what'],'Doko asks about a place. Doko desu ka = where is it? Doko kara = from where?'),
w(['お手洗い','おてあらい','o-tearai','restroom (polite)'],['kitchen','entrance','station'],'A polite word for restroom. Toire (トイレ) is also common and more direct.'),
w(['先生','せんせい','sensei','teacher'],['student','doctor\'s patient','classmate'],'Sensei means teacher, and you can use it as a title: Risa-sensei. It is also used for doctors.'),
w(['学生','がくせい','gakusei','student'],['teacher','office worker','tourist'],'Gakusei means student. Watashi wa gakusei desu = I am a student.'),
s(['お手洗いはどこですか。','おてあらいはどこですか。','O-tearai wa doko desu ka.','Where is the restroom?'],[['お手洗い','o-tearai'],['は','wa'],['どこ','doko'],['です','desu'],['か','ka']],[['を','o']],'Topic + wa + doko + desu, and ka at the very end turns it into a question.'),
g('Seven particles','Particles come right after the word they mark. は wa: the topic. に ni: to a place. を o: the object. か ka: makes a question. も mo: also, and it replaces wa. ね ne: friendly "right?". から kara: from.',[['教会に行きました。','きょうかいにいきました。','Kyōkai ni ikimashita.','I went to church.'],['バーベキューをしました。','バーベキューをしました。','Bābekyū o shimashita.','I had a barbecue.'],['リサさんは日本人です。ケンさんも日本人です。','リサさんはにほんじんです。ケンさんもにほんじんです。','Risa-san wa Nihon-jin desu. Ken-san mo Nihon-jin desu.','Risa is Japanese. Ken is Japanese too.'],['どこから来ましたか。','どこからきましたか。','Doko kara kimashita ka.','Where did you come from?']],'Which particle completes 教会＿行きました (kyōkai __ ikimashita, "I went to church")?',['に (ni)','を (o)','か (ka)'],'に (ni)','Ni marks the place you go to.'),
c('Two ways to ask for the restroom','Class 2','Risa showed how the same question changes with the relationship. With staff or someone you do not know well: お手洗いはどこですか (o-tearai wa doko desu ka). With a close friend: トイレ、どこ？ (toire, doko?). Start with the polite version until you know the person well.','Which question fits a close friend?',['トイレ、どこ？ (toire, doko?)','お手洗いはどこですか (o-tearai wa doko desu ka)','お名前は何ですか (o-namae wa nan desu ka)'],'トイレ、どこ？ (toire, doko?)','Short and casual works with a close friend. The polite form is safer with staff and strangers.'),
q('Me too','At a meetup in Tokyo, someone says: 私はギリシャ人です (watashi wa Girisha-jin desu — I am Greek). You are Greek as well.','What do you say?',[
['私もギリシャ人です。 (Watashi mo Girisha-jin desu.)','Mo replaces wa and means "I am too".'],
['私をギリシャ人です。 (Watashi o Girisha-jin desu.)','O marks the object of an action. It does not work with desu here.'],
['私はギリシャ人ですか。 (Watashi wa Girisha-jin desu ka.)','Ka makes this a question: "Am I Greek?"']],0)
]),

// Class 2 · what you missed · from Risa's notes: the past of desu, kore wa nan desu ka, doko kara, polite vs casual.
lesson(30,'Class 2 · Missed: was, wasn\'t, and what is this','From Risa\'s notes for class 2. Desu has four endings too, just like -masu. Plus "what is this?" and how polite to be.','Say out loud: desu, deshita, ja arimasen, ja arimasen deshita. Then: Kore wa nan desu ka. Bōrupen desu.',[
d('Risa',['昨日は日曜日でしたか。','きのうはにちようびでしたか。','Kinō wa nichiyōbi deshita ka.','Was yesterday Sunday?']),
d('You',['いいえ、日曜日じゃありませんでした。','いいえ、にちようびじゃありませんでした。','Iie, nichiyōbi ja arimasen deshita.','No, it wasn\'t Sunday.']),
d('Risa',['これは何ですか。','これはなんですか。','Kore wa nan desu ka.','What is this?']),
d('You',['ボールペンです。','ボールペンです。','Bōrupen desu.','It is a ballpoint pen.'])],[
g('Desu has four endings','Risa\'s table: desu (is), deshita (was), ja arimasen (is not), ja arimasen deshita (was not). It works like -masu, -mashita, -masen, -masen deshita for verbs. Ja arimasen deshita is just ja arimasen + deshita.',[['学生でした。','がくせいでした。','Gakusei deshita.','I was a student.'],['日本人じゃありません。','にほんじんじゃありません。','Nihon-jin ja arimasen.','I am not Japanese.'],['休みじゃありませんでした。','やすみじゃありませんでした。','Yasumi ja arimasen deshita.','It was not a day off.']],'How do you say "It was not a pen"?',['ペンじゃありませんでした (pen ja arimasen deshita)','ペンじゃありません (pen ja arimasen)','ペンでした (pen deshita)'],'ペンじゃありませんでした (pen ja arimasen deshita)','Not + past: ja arimasen deshita. Ja arimasen alone is present.'),
w(['でした','でした','deshita','was / were (polite)'],['is not','will be','did not'],'Deshita is the past of desu: Kinō wa nichiyōbi deshita = yesterday was Sunday.'),
w(['じゃありませんでした','じゃありませんでした','ja arimasen deshita','was not'],['is not','was','did'],'Ja arimasen (is not) + deshita (past) = was not. More polite: dewa arimasen deshita.'),
w(['これ','これ','kore','this (thing here)'],['that person','here','what'],'Kore = this, the thing near you. Kore wa nan desu ka = what is this?'),
s(['これは何ですか。','これはなんですか。','Kore wa nan desu ka.','What is this?'],[['これ','kore'],['は','wa'],['何','nan'],['です','desu'],['か','ka']],[['を','o']],'Topic (kore) + wa, then the question word where the answer will go.'),
sp('What is this?',['これは何ですか。','これはなんですか。','Kore wa nan desu ka.','What is this?'],'She is holding a ballpoint pen. Say what it is.',['ボールペンです。','ボールペンです。','Bōrupen desu.','It is a ballpoint pen.'],'Just the thing + desu. No need to repeat kore wa.'),
s(['どこから来ましたか。','どこからきましたか。','Doko kara kimashita ka.','Where did you come from?'],[['どこ','doko'],['から','kara'],['来ました','kimashita'],['か','ka']],[['に','ni']],'Doko (where) + kara (from) + kimashita (came) + ka.'),
q('Was it a day off?','Risa asks: 昨日は休みでしたか (kinō wa yasumi deshita ka — was yesterday a day off?). You worked all day.','What do you answer?',[
['いいえ、休みじゃありませんでした。 (Iie, yasumi ja arimasen deshita.)','No + was not: ja arimasen deshita.'],
['いいえ、休みじゃありません。 (Iie, yasumi ja arimasen.)','That is present: "it is not a day off". Yesterday needs the past.'],
['はい、休みでした。 (Hai, yasumi deshita.)','That says yes, it was a day off, but you worked.']],0),
g('Polite, neutral, casual','Risa showed one question three ways. Very polite, for a nice place: O-tearai wa doko desu ka. Normal polite: Toire wa doko desu ka. With friends: Toire doko? Dropping wa and desu ka makes it casual.',[['お手洗いはどこですか。','おてあらいはどこですか。','O-tearai wa doko desu ka.','Where is the restroom? (formal)'],['トイレどこ？','トイレどこ？','Toire doko?','Where\'s the loo? (casual)']],'You are at a client dinner in a smart restaurant. Which do you use?',['お手洗いはどこですか (o-tearai wa doko desu ka)','トイレどこ？ (toire doko?)','どこトイレ (doko toire)'],'お手洗いはどこですか (o-tearai wa doko desu ka)','With clients, choose the most polite version.'),
w(['ベルギー人','ベルギーじん','Berugī-jin','a Belgian person'],['a Bulgarian person','a Brazilian person','a German person'],'From class 2: Berugī (Belgium) + jin. Country + jin works for any country.'),
sp('Where from?',['どこから来ましたか。','どこからきましたか。','Doko kara kimashita ka.','Where did you come from?'],'Say you came from Greece.',['ギリシャから来ました。','ギリシャからきました。','Girisha kara kimashita.','I came from Greece.'],'Swap doko for Girisha. Keep kara and kimashita.')
]),

// Class 3 · Nov 25, 2026 · question words, time words, imasu vs arimasu, counting people and ages.
lesson(5,'Class 3 · Ask anything with nan desu ka','Your third class with Risa (Nov 25). She asks you basic questions, and you learn to answer by swapping one word.','Say out loud: O-namae wa nan desu ka. Ion desu. O-shigoto wa nan desu ka. Gakusei desu. Notice that only the last word changes.',[
d('Risa',['お名前は何ですか。','おなまえはなんですか。','O-namae wa nan desu ka.','What is your name?']),
d('You',['イオンです。','イオンです。','Ion desu.','I am Ion.']),
d('Risa',['お仕事は何ですか。','おしごとはなんですか。','O-shigoto wa nan desu ka.','What is your job?']),
d('You',['学生です。','がくせいです。','Gakusei desu.','I am a student.'])],[
w(['何','なに / なん','nani / nan','what'],['who','where','when'],'何 is read nani on its own and nan before desu: nan desu ka, "what is it?".'),
w(['名前','なまえ','namae','name'],['age','job','birthday'],'Namae = name. Asking someone else, add o-: o-namae wa nan desu ka.'),
w(['仕事','しごと','shigoto','job, work'],['school','hobby','home'],'Shigoto = work or job. Politely about someone else: o-shigoto.'),
w(['元気','げんき','genki','well, healthy, energetic'],['tired','busy','hungry'],'O-genki desu ka = how are you? Answer: genki desu, I am well.'),
s(['お仕事は何ですか。','おしごとはなんですか。','O-shigoto wa nan desu ka.','What is your job?'],[['お仕事','o-shigoto'],['は','wa'],['何','nan'],['です','desu'],['か','ka']],[['を','o']],'Topic + wa + nan + desu + ka. The same frame asks almost anything.'),
g('Answer by copy and paste','Risa\'s trick: one frame, "topic wa nan desu ka", asks many questions. To answer, drop the ka, put your answer where nan was, and keep desu. You can also drop the topic, because it is already clear.',[['お名前は何ですか。','おなまえはなんですか。','O-namae wa nan desu ka.','What is your name?'],['イオンです。','イオンです。','Ion desu.','I am Ion.'],['何歳ですか。','なんさいですか。','Nan-sai desu ka.','How old are you?'],['二十八歳です。','にじゅうはっさいです。','Nijū-has-sai desu.','I am 28.']],'Risa asks お仕事は何ですか (o-shigoto wa nan desu ka). Which answer follows the pattern?',['学生です (gakusei desu)','学生ですか (gakusei desu ka)','何学生です (nan gakusei desu)'],'学生です (gakusei desu)','Replace nan with the answer and drop ka.'),
c('Polite first, casual later','Class 3','Risa said the polite -masu and desu forms are safe everywhere, and that is what you will learn first. At school and work people start polite and switch to casual only as they get close. Two polite touches: oikutsu desu ka is the polite way to ask an age (nan-sai desu ka is plainer), and a subject everyone already knows, like "you", is simply left out.','A shop owner you just met asks your age. Which question would they most likely use?',['おいくつですか (oikutsu desu ka)','何歳？ (nan-sai?)','あなたは何歳ですか (anata wa nan-sai desu ka)'],'おいくつですか (oikutsu desu ka)','Oikutsu is the polite way. Anata, "you", is usually left out.'),
q('A new classmate','In a class in Tokyo, a classmate asks: お仕事は何ですか (o-shigoto wa nan desu ka — what is your job?).','Which answer works?',[
['学生です。 (Gakusei desu.)','Your answer where nan was, plus desu: exactly the copy-paste pattern.'],
['学生さんです。 (Gakusei-san desu.)','San is a title for other people, never for yourself.'],
['お仕事は学生ですか。 (O-shigoto wa gakusei desu ka.)','This asks a question back instead of answering.']],0)
]),

lesson(6,'Class 3 · Who, when and how many','Still in class 3. Risa asks who you came with, and you count people and talk about days.','Say out loud: kinō, kyō, ashita. Then: hitori, futari, san-nin. Then: Neko ga imasu. Hon ga arimasu.',[
d('Risa',['今日は誰と来ましたか。','きょうはだれときましたか。','Kyō wa dare to kimashita ka.','Who did you come with today?']),
d('You',['友達と来ました。','ともだちときました。','Tomodachi to kimashita.','I came with a friend.']),
d('Risa',['何人いますか。','なんにんいますか。','Nan-nin imasu ka.','How many people are there?']),
d('You',['二人います。','ふたりいます。','Futari imasu.','There are two of us.'])],[
w(['今日','きょう','kyō','today'],['tomorrow','yesterday','now'],'今 (now) + 日 (day), but the pair has its own reading: kyō, not "ima-hi".'),
w(['明日','あした','ashita','tomorrow'],['today','yesterday','next week'],'Ashita = tomorrow. With kyō and kinō you have three days in a row.'),
w(['昨日','きのう','kinō','yesterday'],['tomorrow','today','last year'],'Kinō = yesterday. It goes well with -mashita: kinō ikimashita, I went yesterday.'),
w(['誰','だれ','dare','who'],['what','where','when'],'Dare = who. Dare to = with whom. To (と) after a person means "with".'),
s(['子供が何人いますか。','こどもがなんにんいますか。','Kodomo ga nan-nin imasu ka.','How many children do you have?'],[['子供','kodomo'],['が','ga'],['何人','nan-nin'],['います','imasu'],['か','ka']],[['あります','arimasu']],'People are alive, so the verb is imasu. Nan-nin asks how many people.'),
g('Imasu or arimasu, and counting people','Both mean "there is" or "I have". Imasu is for living things: people and animals. Arimasu is for things. To count people add nin, but 1 and 2 are special: hitori, futari. From 3 it is regular: san-nin, yo-nin, go-nin.',[['猫がいます。','ねこがいます。','Neko ga imasu.','There is a cat.'],['本があります。','ほんがあります。','Hon ga arimasu.','There is a book.'],['一人います。','ひとりいます。','Hitori imasu.','There is one person.'],['三人います。','さんにんいます。','San-nin imasu.','There are three people.']],'Which sentence is correct for "There are two students"?',['学生が二人います (gakusei ga futari imasu)','学生が二人あります (gakusei ga futari arimasu)','学生が二つあります (gakusei ga futatsu arimasu)'],'学生が二人います (gakusei ga futari imasu)','Students are people, so imasu, and two people is futari.'),
c('Kanji are built like Greek words','Class 3','You noticed that kanji combine meanings the way Greek roots do. 先生 (sensei, teacher) is 先 "ahead" + 生 "born": someone who came before you. 学 means study, and it appears in 学生 (gakusei, student) and 学校 (gakkō, school). Seeing kanji next to the reading, again and again, builds recognition long before you can write them.','Which word shares the kanji 学 (study) with 学生 (gakusei, student)?',['学校 (gakkō, school)','先生 (sensei, teacher)','今日 (kyō, today)'],'学校 (gakkō, school)','学 appears in both: a student is a study-person, a school is a study-place.'),
q('Who is at the table?','At a family dinner in Osaka, the host asks: 何人いますか (nan-nin imasu ka — how many people are there?). You count yourself and one friend.','What do you answer?',[
['二人います。 (Futari imasu.)','Two people is futari, and people take imasu.'],
['二人あります。 (Futari arimasu.)','Arimasu is for things. People take imasu.'],
['二つあります。 (Futatsu arimasu.)','Futatsu counts things, not people.']],0)
]),

// Class 3 extra practice · Nov 30, 2026 · numbers to 99, counting people, ages, building your own sentences.
lesson(7,'Class 3 practice · Numbers, people and ages','Extra practice after class 3. Risa asks your age, and you build numbers up to 99.','Count out loud from 10 to 30 by twos: jū, jūni, jūyon … sanjū. Then say: nijū-has-sai desu, and the people counter from hitori to jū-nin.',[
d('Risa',['おいくつですか。','おいくつですか。','Oikutsu desu ka.','How old are you? (polite)']),
d('You',['二十八歳です。','にじゅうはっさいです。','Nijū-has-sai desu.','I am 28.']),
d('Risa',['若いですね。','わかいですね。','Wakai desu ne.','You are young!'])],[
w(['二十八','にじゅうはち','nijūhachi','28'],['82','18','38'],'Two tens (nijū) and eight (hachi): 28. The tens come first, like in English.'),
w(['四人','よにん','yo-nin','four people'],['four things','the 4th','four years old'],'Four people is yo-nin, not yon-nin or shi-nin. People: hitori, futari, san-nin, yo-nin.'),
w(['二十歳','はたち','hatachi','20 years old'],['20 people','the 20th of the month','20 minutes'],'Age 20 has its own word, hatachi. In Japan it is the age of adulthood celebrations.'),
w(['歳','さい','sai','years old (age counter)'],['people (counter)','day of the month','month'],'Number + sai = an age. Nan-sai desu ka = how old are you?'),
s(['私は二十八歳です。','わたしはにじゅうはっさいです。','Watashi wa nijū-has-sai desu.','I am 28 years old.'],[['私','watashi'],['は','wa'],['二十八歳','nijū-has-sai'],['です','desu']],[['二十八人','nijūhachi-nin']],'Age uses sai, not nin. Nin counts people.'),
s(['子供が四人います。','こどもがよにんいます。','Kodomo ga yo-nin imasu.','I have four children.'],[['子供','kodomo'],['が','ga'],['四人','yo-nin'],['います','imasu']],[['あります','arimasu']],'Children are alive, so imasu. Four people is yo-nin.'),
g('Numbers up to 99','Ten is jū. For 11 to 19 say jū + the digit: jūhachi = 18. For the tens say the digit + jū: nijū = 20, sanjū = 30. Then add the last digit: nijūhachi = 28. In bigger numbers 4 is usually yon and 7 is nana: yonjū (40), nanajū (70).',[['十八','じゅうはち','jūhachi','18'],['三十八','さんじゅうはち','sanjūhachi','38'],['四十五','よんじゅうご','yonjūgo','45'],['七十一','ななじゅういち','nanajūichi','71']],'How do you write 45?',['四十五 (yonjūgo)','五十四 (gojūyon)','四五 (yon go)'],'四十五 (yonjūgo)','Four tens (yonjū), then five (go).'),
g('Ages: watch 1, 8, 10 and 20','An age is the number + sai, but some numbers change their sound: 1 is issai, 8 is hassai, 10 is jussai. The ones digit decides it, so 18 is jūhassai and 21 is nijūissai. 20 is special: hatachi.',[['一歳','いっさい','issai','one year old'],['十八歳','じゅうはっさい','jūhassai','18 years old'],['二十一歳','にじゅういっさい','nijūissai','21 years old'],['三十歳','さんじゅっさい','sanjussai','30 years old']],'How do you say "18 years old"?',['じゅうはっさい (jūhassai)','じゅうはちさい (jūhachisai)','じゅうはちにん (jūhachinin)'],'じゅうはっさい (jūhassai)','Eight + sai becomes hassai. Nin would count people.'),
q('How many children?','A neighbor in Kyoto asks: 子供が何人いますか (kodomo ga nan-nin imasu ka — how many children do you have?). Imagine you have three.','What do you answer?',[
['三人います。 (San-nin imasu.)','Three people is san-nin, and children take imasu.'],
['三人あります。 (San-nin arimasu.)','Arimasu is for things. Children take imasu.'],
['三歳です。 (San-sai desu.)','This gives an age, "three years old", not how many.']],0),
q('Asking an age politely','An older colleague at an office in Tokyo mentions her birthday is next week. You want to ask how old she will be, politely.','Which question fits?',[
['おいくつですか。 (Oikutsu desu ka.)','The polite way to ask an age, as Risa taught.'],
['何歳？ (Nan-sai?)','Casual and blunt. Fine with a child or a close friend, not an older colleague.'],
['何人ですか。 (Nan-nin desu ka.)','This asks how many people, not an age.']],0)
]),

lesson(8,'Class 3 practice · Build your own sentences','Extra practice after class 3. You put together who, when and where to talk about your days.','Say three sentences about your week: one with kinō (-mashita), one with kyō, one with ashita (-masu). Add "to" (with) to at least one.',[
d('Risa',['昨日は何をしましたか。','きのうはなにをしましたか。','Kinō wa nani o shimashita ka.','What did you do yesterday?']),
d('You',['友達と教会に行きました。','ともだちときょうかいにいきました。','Tomodachi to kyōkai ni ikimashita.','I went to church with a friend.']),
d('Risa',['明日は何をしますか。','あしたはなにをしますか。','Ashita wa nani o shimasu ka.','What will you do tomorrow?']),
d('You',['仕事をします。','しごとをします。','Shigoto o shimasu.','I will work.'])],[
w(['友達','ともだち','tomodachi','friend'],['teacher','child','neighbor'],'Tomodachi = friend. Tomodachi to = with a friend.'),
w(['と','と','to','with (a person)'],['from','to (a place)','also'],'After a person, と means "with": Risa-san to = with Risa. For "to a place" use に (ni).'),
w(['います','います','imasu','there is / I have (people, animals)'],['there is / I have (things)','to come','to work'],'Imasu is for living things: kodomo ga imasu, neko ga imasu.'),
w(['あります','あります','arimasu','there is / I have (things)'],['there is / I have (people, animals)','to go','to do'],'Arimasu is for things: bōrupen ga arimasu, hon ga arimasu.'),
s(['昨日、リサさんと教会に行きました。','きのう、リサさんときょうかいにいきました。','Kinō, Risa-san to kyōkai ni ikimashita.','Yesterday I went to church with Risa.'],[['昨日','kinō'],['リサさん','Risa-san'],['と','to'],['教会','kyōkai'],['に','ni'],['行きました','ikimashita']],[['行きます','ikimasu']],'Yesterday is finished, so -mashita. Time first, then with whom, then where, then the verb.'),
s(['明日、何をしますか。','あした、なにをしますか。','Ashita, nani o shimasu ka.','What will you do tomorrow?'],[['明日','ashita'],['何','nani'],['を','o'],['します','shimasu'],['か','ka']],[['しました','shimashita']],'Tomorrow has not happened yet, so -masu. Ka at the end makes the question.'),
s(['誰と来ましたか。','だれときましたか。','Dare to kimashita ka.','Who did you come with?'],[['誰','dare'],['と','to'],['来ました','kimashita'],['か','ka']],[['から','kara']],'Dare to = with whom. Kara would mean "from".'),
g('Time words pick the verb ending','The time word usually comes first, and it tells you which ending to use. Kinō (yesterday): -mashita or -masen deshita. Ashita (tomorrow): -masu or -masen. Kyō (today) can take either, depending on whether it already happened.',[['昨日、働きました。','きのう、はたらきました。','Kinō, hatarakimashita.','Yesterday I worked.'],['明日、働きます。','あした、はたらきます。','Ashita, hatarakimasu.','Tomorrow I will work.'],['昨日は仕事をしませんでした。','きのうはしごとをしませんでした。','Kinō wa shigoto o shimasen deshita.','Yesterday I did not work.']],'Complete: 明日、教会に＿ (ashita, kyōkai ni __, "Tomorrow I will go to church").',['行きます (ikimasu)','行きました (ikimashita)','行きませんでした (ikimasen deshita)'],'行きます (ikimasu)','Tomorrow is the future, so the -masu form.'),
q('Did you work yesterday?','A classmate asks: 昨日、仕事をしましたか (kinō, shigoto o shimashita ka — did you work yesterday?). You took the day off.','Which answer is right?',[
['いいえ、しませんでした。 (Iie, shimasen deshita.)','No, I did not: the past negative fits a question about yesterday.'],
['いいえ、しません。 (Iie, shimasen.)','This means you do not or will not work. It does not describe yesterday.'],
['はい、しました。 (Hai, shimashita.)','This says yes, you worked, but you took the day off.']],0),
q('Looking for a pen','At a shop in Tokyo you want to ask if they have ballpoint pens.','What do you ask?',[
['ボールペンがありますか。 (Bōrupen ga arimasu ka.)','A pen is a thing, so arimasu, and ka makes it a question.'],
['ボールペンがいますか。 (Bōrupen ga imasu ka.)','Imasu is for people and animals, not pens.'],
['ボールペンさんですか。 (Bōrupen-san desu ka.)','San is a title for people. This asks "Are you Mr. Ballpoint Pen?"']],0)
]),

// Class 3 · what you missed · from Risa's notes: ima, school words, anata, polite age, 8 kids.
lesson(31,'Class 3 · Missed: now, school and polite questions','From Risa\'s notes for class 3. Now (ima), school words, why Japanese avoid "anata", and asking an age politely.','Say out loud: Ima, Atene desu. Watashi wa nijūnana-sai desu. Then ask politely: O-ikutsu desu ka.',[
d('Risa',['今どこですか。','いまどこですか。','Ima doko desu ka.','Where are you now?']),
d('You',['アテネです。','アテネです。','Atene desu.','I am in Athens.']),
d('Risa',['おいくつですか。','おいくつですか。','O-ikutsu desu ka.','How old are you? (polite)']),
d('You',['二十七歳です。','にじゅうななさいです。','Nijūnana-sai desu.','I am 27.'])],[
w(['今','いま','ima','now'],['today','tomorrow','yesterday'],'Ima = now. Kyō = today. Ima doko desu ka = where are you now?'),
w(['学校','がっこう','gakkō','school'],['student','teacher','company'],'Gakkō = school (the place). Gakusei = a student. Seito = a pupil at school.'),
g('Gakusei, seito, gakkō','From Risa\'s notes: gakusei is a student, especially at university (Tōkyō daigaku no gakusei). Seito is a pupil in a school class. Gakkō is the school itself.',[['大学の学生です。','だいがくのがくせいです。','Daigaku no gakusei desu.','I am a university student.'],['子供は学校に行きました。','こどもはがっこうにいきました。','Kodomo wa gakkō ni ikimashita.','The child went to school.']],'Which word is the place?',['学校 (gakkō)','学生 (gakusei)','生徒 (seito)'],'学校 (gakkō)','Gakkō is the building. Gakusei and seito are people.'),
sp('Where are you now?',['今どこですか。','いまどこですか。','Ima doko desu ka.','Where are you now?'],'Say you are in Athens.',['アテネです。','アテネです。','Atene desu.','I am in Athens.'],'The place + desu is enough.'),
s(['子供は学校に行きました。','こどもはがっこうにいきました。','Kodomo wa gakkō ni ikimashita.','The child went to school.'],[['子供','kodomo'],['は','wa'],['学校','gakkō'],['に','ni'],['行きました','ikimashita']],[['を','o']],'Ni marks where you go. Went = ikimashita.'),
g('Two readings for 4 and 7','Risa wrote both: 4 is shi or yon, 7 is shichi or nana. For ages and most counting, use yon and nana: yon-sai (4 years old), jūnana-sai (17), nijūnana-sai (27).',[['十七歳','じゅうななさい','jūnana-sai','17 years old'],['四人','よにん','yo-nin','four people']],'How do you say 17 years old?',['じゅうななさい (jūnana-sai)','じゅうしちにち (jūshichi-nichi)','ななじゅうさい (nanajū-sai)'],'じゅうななさい (jūnana-sai)','Jū + nana + sai. Jūshichi-nichi is the 17th, and nanajū-sai is 70.'),
w(['二十七歳','にじゅうななさい','nijūnana-sai','27 years old'],['72 years old','27 people','the 27th'],'Your age until Dec 30. Then: nijūhas-sai (28).'),
sp('Your age',['おいくつですか。','おいくつですか。','O-ikutsu desu ka.','How old are you?'],'Say you are 27.',['二十七歳です。','にじゅうななさいです。','Nijūnana-sai desu.','I am 27.'],'Nijū (20) + nana (7) + sai.'),
w(['アテネ','アテネ','Atene','Athens'],['Athena (the goddess)','Greece','Austin'],'Foreign place names are katakana. Ima Atene desu = I am in Athens now.'),
g('Careful with anata','Anata means "you", but Japanese people rarely say it to someone\'s face: it can sound cold or too direct. Use the person\'s name + san instead, or leave "you" out.',[['リサさんは何をしますか。','リサさんはなにをしますか。','Risa-san wa nani o shimasu ka.','What will you (Risa) do?']],'How do you ask Risa what she is doing this weekend?',['リサさんは週末何をしますか (Risa-san wa shūmatsu nani o shimasu ka)','あなたは週末何をしますか (anata wa shūmatsu nani o shimasu ka)','あなたさんは週末何をしますか (anata-san wa ...)'],'リサさんは週末何をしますか (Risa-san wa shūmatsu nani o shimasu ka)','Name + san is the natural "you". Anata is not wrong but sounds distant.'),
q('A client\'s age','At dinner, an older Japanese client mentions his grandson\'s birthday. You want to ask the grandson\'s age.','Which question is polite?',[
['おいくつですか。 (O-ikutsu desu ka.)','The polite way to ask an age.'],
['何歳？ (Nan-sai?)','Casual; fine with friends, too short for a client.'],
['何人ですか。 (Nan-nin desu ka.)','That asks how many people.']],0),
sp('Eight kids',['何人子供がいますか。','なんにんこどもがいますか。','Nan-nin kodomo ga imasu ka.','How many children do you have?'],'Answer like the joke in class: you have eight kids.',['八人子供がいます。','はちにんこどもがいます。','Hachi-nin kodomo ga imasu.','I have eight kids.'],'Number + nin, then kodomo ga imasu: people take imasu.')
]),

// Class 4 · Dec 9, 2026 · students and jobs, の (of), も (also), weekend plans, またね.
lesson(9,'Class 4 · Students, games and weekends','Your fourth class with Risa (Dec 9), from Athens. She asks about your work, your hobbies and your weekend.','Say out loud: Tōkyō daigaku no gakusei desu. Jobu Mashīn no shain desu. Konshūmatsu nani o shimasu ka. Watashi mo gēmu o shimasu. Mata ne!',[
d('Risa',['今週末何をしますか。','こんしゅうまつなにをしますか。','Konshūmatsu nani o shimasu ka.','What are you doing this weekend?']),
d('You',['友達とゲームをします。','ともだちとゲームをします。','Tomodachi to gēmu o shimasu.','I am playing games with a friend.']),
d('Risa',['私もゲームをします。','わたしもゲームをします。','Watashi mo gēmu o shimasu.','I play games too.']),
d('You',['またね！','またね！','Mata ne!','See you soon!'])],[
w(['生徒','せいと','seito','school pupil (up to high school)'],['university student','teacher','company employee'],'Seito is a pupil at school. At university you are a gakusei, and the teacher is sensei.'),
w(['会社員','かいしゃいん','kaishain','company employee, office worker'],['university student','teacher','shop owner'],'Kaishain = a company worker in general. With a company name, say shain: Jobu Mashīn no shain.'),
w(['週末','しゅうまつ','shūmatsu','weekend'],['this week','Sunday','next month'],'週 (shū, week) + 末 (matsu, end) = weekend. Add 今 (kon, this): konshūmatsu, this weekend.'),
w(['またね','またね','mata ne','see you (casual goodbye)'],['good morning','thank you','nice to meet you'],'Mata ne = see you soon. Risa prefers it to sayōnara, which can sound like a long goodbye.'),
s(['東京大学の学生です。','とうきょうだいがくのがくせいです。','Tōkyō daigaku no gakusei desu.','I am a student at Tokyo University.'],[['東京大学','Tōkyō daigaku'],['の','no'],['学生','gakusei'],['です','desu']],[['を','o']],'The group comes first, then の, then what you are in it: Tokyo University\'s student.'),
g('の links, も adds','の (no) joins two nouns: the first one owns or contains the second. Tōkyō daigaku no gakusei = a student of Tokyo University. Nihongo no sensei = a Japanese teacher. も (mo) means "also" and replaces wa: watashi wa → watashi mo, "I too".',[['日本語の先生です。','にほんごのせんせいです。','Nihongo no sensei desu.','She is a Japanese teacher.'],['ジョブマシーンの社員です。','ジョブマシーンのしゃいんです。','Jobu Mashīn no shain desu.','I work for Job Machine.'],['私もゲームをします。','わたしもゲームをします。','Watashi mo gēmu o shimasu.','I play games too.']],'Risa says: 私はギリシャ料理が好きです (I like Greek food). You do too. Which fits?',['私もギリシャ料理が好きです。 (Watashi mo ...)','私はギリシャ料理が好きです。 (Watashi wa ...)','私のギリシャ料理が好きです。 (Watashi no ...)'],'私もギリシャ料理が好きです。 (Watashi mo ...)','も replaces は to say "me too". の would make it "my Greek food".'),
c('A different word for each student','Class 4','Japanese picks the word for "student" by school level: 生徒 (seito) for pupils up to high school, 学生 (gakusei) for university students. For work, 会社員 (kaishain) says you are a company employee in general, while 社員 (shain) goes after the company\'s name: Sony no shain. People often say where they belong before what they do, so a name, then a school or company, then the role.','You work at Job Machine. How do you name your company and role?',['ジョブマシーンの社員です (Jobu Mashīn no shain desu)','ジョブマシーンの会社員です (Jobu Mashīn no kaishain desu)','ジョブマシーンの生徒です (Jobu Mashīn no seito desu)'],'ジョブマシーンの社員です (Jobu Mashīn no shain desu)','With a company name, shain. Kaishain is the general word, and seito is a school pupil.'),
q('Me too!','At a game café in Akihabara, someone says: ゲームをします (gēmu o shimasu — I play games). You play too.','What do you say?',[
['私もゲームをします。 (Watashi mo gēmu o shimasu.)','も means "also": I play games too.'],
['私はゲームをしました。 (Watashi wa gēmu o shimashita.)','-mashita is the past: "I played games". It also misses the "too".'],
['私のゲームをします。 (Watashi no gēmu o shimasu.)','の makes it "I play my game", not "I play too".']],0)
]),

// Class 4 extra practice · Dec 13, 2026 · の (of), も (also / me neither), this and last weekend, likes, またね.
lesson(10,'Class 4 practice · Who you are, with no and mo','Extra practice after class 4. Risa asks about your job, and you answer "me too" and "me neither".','Say out loud: Jobu Mashīn no shain desu. Watashi no namae wa Ion desu. Then answer "me neither" three times: Watashi mo shimasen. Watashi mo ikimasen. Watashi mo gakusei ja arimasen.',[
d('Risa',['お仕事は何ですか。','おしごとはなんですか。','O-shigoto wa nan desu ka.','What is your job?']),
d('You',['ジョブマシーンの社員です。','ジョブマシーンのしゃいんです。','Jobu Mashīn no shain desu.','I work for Job Machine.']),
d('Risa',['私は日本語の先生です。','わたしはにほんごのせんせいです。','Watashi wa nihongo no sensei desu.','I am a Japanese teacher.'])],[
w(['社員','しゃいん','shain','employee (of a named company)'],['university student','teacher','school pupil'],'Shain goes after a company name with の: Jobu Mashīn no shain. On its own, the general word is kaishain.'),
w(['大学','だいがく','daigaku','university'],['company','church','restroom'],'Daigaku = university. Tōkyō daigaku no gakusei = a student at Tokyo University.'),
w(['日本語','にほんご','nihongo','Japanese (the language)'],['Japanese person','Japan','Greek (the language)'],'日本 (Nihon, Japan) + 語 (go, language). A Japanese person is Nihon-jin.'),
w(['私の','わたしの','watashi no','my'],['I too','with me','from me'],'Watashi + の = my. Watashi no namae = my name. Watashi mo would mean "I too".'),
s(['私はジョブマシーンの社員です。','わたしはジョブマシーンのしゃいんです。','Watashi wa Jobu Mashīn no shain desu.','I work for Job Machine.'],[['私','watashi'],['は','wa'],['ジョブマシーン','Jobu Mashīn'],['の','no'],['社員','shain'],['です','desu']],[['を','o']],'The company first, then の, then your role in it.'),
s(['リサさんは日本語の先生です。','リサさんはにほんごのせんせいです。','Risa-san wa nihongo no sensei desu.','Risa is a Japanese teacher.'],[['リサさん','Risa-san'],['は','wa'],['日本語','nihongo'],['の','no'],['先生','sensei'],['です','desu']],[['と','to']],'Nihongo no sensei: what she teaches, の, then who she is.'),
g('の: the owner comes first','In A の B, B is the main thing and A says whose it is or what kind. 私の名前 (watashi no namae) = my name. 日本語の先生 (nihongo no sensei) = a teacher of Japanese. Swap them and the meaning swaps: 先生の日本語 (sensei no nihongo) = the teacher\'s Japanese.',[['私の名前はイオンです。','わたしのなまえはイオンです。','Watashi no namae wa Ion desu.','My name is Ion.'],['友達の仕事は何ですか。','ともだちのしごとはなんですか。','Tomodachi no shigoto wa nan desu ka.','What is your friend\'s job?'],['日本語の先生はリサさんです。','にほんごのせんせいはリサさんです。','Nihongo no sensei wa Risa-san desu.','My Japanese teacher is Risa.']],'How do you say "my friend"?',['私の友達 (watashi no tomodachi)','友達の私 (tomodachi no watashi)','私も友達 (watashi mo tomodachi)'],'私の友達 (watashi no tomodachi)','The owner (watashi) comes first, then の, then the friend. Swapped, it means "the friend\'s me".'),
g('Me neither: mo with a negative','も also works with negative endings. Then it means "not ... either". If someone says 私はゲームをしません (I don\'t play games) and you don\'t either, say 私もしません (watashi mo shimasen): me neither. Keep the other person\'s ending: -masen with -masen, -mashita with -mashita, -masen deshita with -masen deshita.',[['私も行きません。','わたしもいきません。','Watashi mo ikimasen.','I am not going either.'],['私も行きました。','わたしもいきました。','Watashi mo ikimashita.','I went too.'],['私も学生じゃありません。','わたしもがくせいじゃありません。','Watashi mo gakusei ja arimasen.','I am not a student either.']],'Risa says: 昨日は働きませんでした (kinō wa hatarakimasen deshita, I didn\'t work yesterday). You didn\'t either. Which fits best?',['私も働きませんでした。 (Watashi mo hatarakimasen deshita.)','私も働きました。 (Watashi mo hatarakimashita.)','私は働きませんでした。 (Watashi wa hatarakimasen deshita.)'],'私も働きませんでした。 (Watashi mo hatarakimasen deshita.)','Mo + the same past negative = "I didn\'t either". With wa you just state it, without the "either"; -mashita would mean you did work.'),
q('What do you do?','At a meetup in Shibuya, someone asks: お仕事は何ですか (o-shigoto wa nan desu ka — what is your job?). You work at Job Machine.','What do you say?',[
['社員のジョブマシーンです。 (Shain no Jobu Mashīn desu.)','The order is flipped: it sounds like "I am the employees\' Job Machine".'],
['ジョブマシーンの社員です。 (Jobu Mashīn no shain desu.)','Company, の, then shain: I work for Job Machine.'],
['ジョブマシーンの生徒です。 (Jobu Mashīn no seito desu.)','Seito is a school pupil, not an employee.']],1),
q('Me neither','A classmate says: 週末は仕事をしません (shūmatsu wa shigoto o shimasen — I don\'t work on weekends). You don\'t either.','What do you say?',[
['私もしません。 (Watashi mo shimasen.)','Mo + the negative = me neither.'],
['私もします。 (Watashi mo shimasu.)','This says you work on weekends too, the opposite.'],
['私のしません。 (Watashi no shimasen.)','の joins two nouns; it cannot go before a verb like this.']],0)
]),

lesson(11,'Class 4 practice · This weekend, last weekend','Extra practice after class 4. Risa asks what you did last weekend and what you will do this one.','Say out loud: Senshūmatsu, tomodachi to gēmu o shimashita. Konshūmatsu, kyōkai ni ikimasu. Gēmu ga suki desu. Then end like Risa: Mata ne!',[
d('Risa',['先週末は何をしましたか。','せんしゅうまつはなにをしましたか。','Senshūmatsu wa nani o shimashita ka.','What did you do last weekend?']),
d('You',['友達とゲームをしました。','ともだちとゲームをしました。','Tomodachi to gēmu o shimashita.','I played games with a friend.']),
d('Risa',['今週末は？','こんしゅうまつは？','Konshūmatsu wa?','And this weekend?']),
d('You',['教会に行きます。','きょうかいにいきます。','Kyōkai ni ikimasu.','I am going to church.'])],[
w(['今週末','こんしゅうまつ','konshūmatsu','this weekend'],['last weekend','this week','tomorrow'],'今 (kon, this) + 週末 (shūmatsu, weekend). Usually still ahead, so -masu.'),
w(['先週末','せんしゅうまつ','senshūmatsu','last weekend'],['this weekend','next weekend','yesterday'],'先 (sen, previous) + 週末. It is over, so -mashita.'),
w(['ゲーム','ゲーム','gēmu','game(s)'],['church','barbecue','work'],'From English "game". Gēmu o shimasu = I play games (literally "do games").'),
w(['好き','すき','suki','liked (X ga suki desu = I like X)'],['want','play','know'],'X ga suki desu = I like X. The thing you like takes が (ga), not を (o).'),
s(['今週末、友達とゲームをします。','こんしゅうまつ、ともだちとゲームをします。','Konshūmatsu, tomodachi to gēmu o shimasu.','This weekend I am playing games with a friend.'],[['今週末','konshūmatsu'],['友達','tomodachi'],['と','to'],['ゲーム','gēmu'],['を','o'],['します','shimasu']],[['しました','shimashita']],'This weekend is ahead, so -masu. Time, with whom, what, then the verb.'),
s(['先週末は何をしましたか。','せんしゅうまつはなにをしましたか。','Senshūmatsu wa nani o shimashita ka.','What did you do last weekend?'],[['先週末','senshūmatsu'],['は','wa'],['何','nani'],['を','o'],['しました','shimashita'],['か','ka']],[['します','shimasu']],'Last weekend is over, so -mashita. Ka at the end makes the question.'),
g('This weekend or last weekend?','今週末 (konshūmatsu, this weekend) is usually still ahead, so -masu. 先週末 (senshūmatsu, last weekend) is over, so -mashita. Same rule as kinō and ashita in class 3: the time word comes first and picks the ending.',[['今週末、教会に行きます。','こんしゅうまつ、きょうかいにいきます。','Konshūmatsu, kyōkai ni ikimasu.','This weekend I am going to church.'],['先週末、バーベキューをしました。','せんしゅうまつ、バーベキューをしました。','Senshūmatsu, bābekyū o shimashita.','Last weekend I had a barbecue.'],['先週末は働きませんでした。','せんしゅうまつははたらきませんでした。','Senshūmatsu wa hatarakimasen deshita.','I did not work last weekend.']],'Complete: 先週末、友達とゲームを＿ (senshūmatsu, tomodachi to gēmu o __, "Last weekend I played games with a friend").',['します (shimasu)','しました (shimashita)','しません (shimasen)'],'しました (shimashita)','Last weekend is over, so the past -mashita.'),
g('Likes take ga','To say you like something: X が好きです (X ga suki desu). Suki is not a verb like shimasu, so the thing you like takes が, not を. Ask with ka: ゲームが好きですか. Say "me too" with mo: 私も好きです.',[['ゲームが好きです。','ゲームがすきです。','Gēmu ga suki desu.','I like games.'],['日本語が好きですか。','にほんごがすきですか。','Nihongo ga suki desu ka.','Do you like Japanese?'],['私も好きです。','わたしもすきです。','Watashi mo suki desu.','I like it too.']],'Fill in: ゲーム＿好きです (gēmu __ suki desu, "I like games").',['を (o)','の (no)','が (ga)'],'が (ga)','Suki takes が. を is for the object of a verb like shimasu, and の would make "the game\'s like".'),
q('Friday at the office','It is Friday. A coworker asks: 今週末何をしますか (konshūmatsu nani o shimasu ka — what are you doing this weekend?). You plan to play games with a friend.','What do you say?',[
['友達とゲームをしました。 (Tomodachi to gēmu o shimashita.)','-mashita is the past, "I played". The weekend has not happened yet.'],
['友達のゲームをします。 (Tomodachi no gēmu o shimasu.)','の makes it "I play my friend\'s game", not "with my friend".'],
['友達とゲームをします。 (Tomodachi to gēmu o shimasu.)','The weekend is ahead, so -masu, and と means with.']],2),
q('End of class','Class with Risa is over. She waves goodbye, and you will see her again next week.','What do you say?',[
['どうぞよろしくお願いします。 (Dōzo yoroshiku onegaishimasu.)','You say this when you first meet or start working together, not as a goodbye.'],
['またね！ (Mata ne!)','A warm "see you soon" for someone you will see again, the goodbye Risa uses.'],
['こんにちは。 (Konnichiwa.)','This is hello, not goodbye.']],1)
]),

// Class 4 · what you missed · from Risa's notes: isha, polite "who is that?", Saturday/Sunday + ni, yoru gohan, soshite.
lesson(32,'Class 4 · Missed: who is that, and your Saturday','From Risa\'s notes for class 4. Asking who someone is (politely or not), the weekend days, dinner, and joining two sentences with soshite.','Say Risa\'s long sentence out loud: Watashi wa doyōbi ni Nyūyōku de kazoku to yoru gohan ni ikimasu. Soshite, nichiyōbi ni kyōkai ni ikimasu.',[
d('Risa',['今週末何をしますか。','こんしゅうまつなにをしますか。','Konshūmatsu nani o shimasu ka.','What are you doing this weekend?']),
d('You',['土曜日に家族と夜ご飯に行きます。','どようびにかぞくとよるごはんにいきます。','Doyōbi ni kazoku to yoru gohan ni ikimasu.','On Saturday I am going to dinner with my family.']),
d('You',['そして、日曜日に教会に行きます。','そして、にちようびにきょうかいにいきます。','Soshite, nichiyōbi ni kyōkai ni ikimasu.','And on Sunday I am going to church.'])],[
w(['医者','いしゃ','isha','doctor'],['teacher','company employee','student'],'Isha = doctor. When talking to or about one, people say o-isha-san.'),
w(['土曜日','どようび','doyōbi','Saturday'],['Sunday','Tuesday','the weekend'],'Do (earth) + yōbi. Sunday is nichiyōbi.'),
w(['夜ご飯','よるごはん','yoru gohan','dinner'],['breakfast','lunch','a snack'],'Yoru (night) + gohan (meal, rice) = dinner. To go out for dinner: yoru gohan ni ikimasu.'),
g('Who is that person?','Risa showed two ways. Polite: Ano kata wa donata desu ka (kata = person, donata = who, both polite). Casual: Ano hito wa dare desu ka. Ano = that, over there.',[['あの方はどなたですか。','あのかたはどなたですか。','Ano kata wa donata desu ka.','Who is that person? (polite)'],['あの人はだれですか。','あのひとはだれですか。','Ano hito wa dare desu ka.','Who is that person? (casual)']],'At a business event, how do you ask who someone is?',['あの方はどなたですか (ano kata wa donata desu ka)','あの人はだれ？ (ano hito wa dare?)','あの方はだれ (ano kata wa dare)'],'あの方はどなたですか (ano kata wa donata desu ka)','Kata and donata go together for the polite version.'),
w(['あの方','あのかた','ano kata','that person (polite)'],['this person','that thing','over there'],'Kata is a polite word for person. Hito is the everyday one.'),
g('One long sentence','Risa\'s order for a long sentence: who (wa), when (ni), where (de), with whom (to), where to (ni), then the verb at the end. You can leave out pieces, but the verb stays last.',[['私は土曜日にニューヨークで家族と夜ご飯に行きます。','わたしはどようびにニューヨークでかぞくとよるごはんにいきます。','Watashi wa doyōbi ni Nyūyōku de kazoku to yoru gohan ni ikimasu.','On Saturday I will go to dinner with my family in New York.']],'Where does ikimasu go?',['At the very end','Right after watashi wa','Before kazoku to'],'At the very end','In Japanese the verb is always last.'),
s(['土曜日に家族と夜ご飯に行きます。','どようびにかぞくとよるごはんにいきます。','Doyōbi ni kazoku to yoru gohan ni ikimasu.','On Saturday I am going to dinner with my family.'],[['土曜日','doyōbi'],['に','ni'],['家族','kazoku'],['と','to'],['夜ご飯','yoru gohan'],['に','ni'],['行きます','ikimasu']],[['で','de']],'When (ni), with whom (to), what for (ni), verb last.'),
sp('Are you a doctor?',['お医者さんですか。','おいしゃさんですか。','O-isha-san desu ka.','Are you a doctor?'],'Say no, you are a software engineer.',['いいえ、ソフトウェアエンジニアです。','いいえ、ソフトウェアエンジニアです。','Iie, sofutowea enjinia desu.','No, I am a software engineer.'],'Your job, from Risa\'s notes, is a katakana word.'),
w(['そして','そして','soshite','and (starting a new sentence)'],['but','because','or'],'Soshite joins two sentences: ... ikimasu. Soshite, ... ikimasu. Sore kara means "and then", in time order.'),
q('At a conference','At a conference in Tokyo, you see an older man talking to your client. You ask your Japanese colleague who he is.','What do you ask?',[
['あの方はどなたですか。 (Ano kata wa donata desu ka.)','Polite person (kata) + polite who (donata).'],
['あなたはだれですか。 (Anata wa dare desu ka.)','That asks your colleague who they are.'],
['あの人はだれ？ (Ano hito wa dare?)','Casual. Fine with a friend, not at work.']],0),
sp('This weekend',['今週末何をしますか。','こんしゅうまつなにをしますか。','Konshūmatsu nani o shimasu ka.','What are you doing this weekend?'],'Saturday: dinner with family. Then, with soshite: Sunday, church.',['土曜日に家族と夜ご飯に行きます。そして、日曜日に教会に行きます。','どようびにかぞくとよるごはんにいきます。そして、にちようびにきょうかいにいきます。','Doyōbi ni kazoku to yoru gohan ni ikimasu. Soshite, nichiyōbi ni kyōkai ni ikimasu.','On Saturday I go to dinner with family. And on Sunday I go to church.'],'Two sentences joined with soshite, each with its day + ni.')
]),

// Class 5 · Dec 16, 2026 · 年末年始, 会います vs 見ます, で / に / と, 過ごします; then three culture lessons
// on what came up in class: where Japanese and its scripts came from, pictures, samurai and festivals,
// and fish and food in Japan and Greece. Culture facts checked against the linked sources (Dec 17).
lesson(12,'Class 5 · Year-end with the family','Your fifth class with Risa (Dec 16). She asks what you are doing over the year-end holidays.','Say out loud: Nenmatsu nenshi wa nani o shimasu ka. Sanjūichi-nichi ni kazoku ni aimasu. Ryōshin no uchi de kazoku to sugoshimasu.',[
d('Risa',['年末年始は何をしますか。','ねんまつねんしはなにをしますか。','Nenmatsu nenshi wa nani o shimasu ka.','What are you doing over the year-end holidays?']),
d('You',['三十一日に家族に会います。','さんじゅういちにちにかぞくにあいます。','Sanjūichi-nichi ni kazoku ni aimasu.','I am seeing my family on the 31st.']),
d('Risa',['どこで過ごしますか。','どこですごしますか。','Doko de sugoshimasu ka.','Where will you spend it?']),
d('You',['両親のうちで過ごします。','りょうしんのうちですごします。','Ryōshin no uchi de sugoshimasu.','At my parents\' house.'])],[
w(['年末年始','ねんまつねんし','nenmatsu nenshi','the year-end and New Year holidays'],['summer vacation','the weekend','a birthday'],'年 (nen, year) + 末 (matsu, end) + 年 + 始 (shi, beginning): the end of one year and the start of the next, about Dec 29 to Jan 3.'),
w(['会います','あいます','aimasu','meet, see (a person)'],['watch','go','spend time'],'For people, use aimasu: tomodachi ni aimasu. Mimasu is for looking at things, like a film.'),
w(['過ごします','すごします','sugoshimasu','spend (time)'],['meet','eat','return'],'Sugoshimasu = to spend time somewhere or with someone: kazoku to sugoshimasu.'),
w(['両親','りょうしん','ryōshin','(my) parents'],['family','friends','siblings'],'両 (ryō, both) + 親 (shin, parent). Kazoku (家族) is the whole family; ryōshin is just your parents.'),
s(['両親のうちで家族と過ごします。','りょうしんのうちでかぞくとすごします。','Ryōshin no uchi de kazoku to sugoshimasu.','I will spend time with my family at my parents\' house.'],[['両親','ryōshin'],['の','no'],['うち','uchi'],['で','de'],['家族','kazoku'],['と','to'],['過ごします','sugoshimasu']],[['に','ni']],'Where (with で), with whom (with と), and the verb last.'),
g('で, に and と','Three small words, three jobs. で (de) = where something happens: uchi de sugoshimasu. に (ni) = a point in time, or the person you meet: sanjūichi-nichi ni, kazoku ni aimasu. と (to) = together with: kazoku to. The verb always comes last.',[['三十一日に家族に会います。','さんじゅういちにちにかぞくにあいます。','Sanjūichi-nichi ni kazoku ni aimasu.','I am seeing my family on the 31st.'],['うちで家族と過ごします。','うちでかぞくとすごします。','Uchi de kazoku to sugoshimasu.','I spend time with my family at home.'],['東京で友達に会いました。','とうきょうでともだちにあいました。','Tōkyō de tomodachi ni aimashita.','I met a friend in Tokyo.']],'Fill in: 両親のうち＿過ごします (ryōshin no uchi __ sugoshimasu, "I will spend it at my parents\' house").',['で (de)','に (ni)','を (o)'],'で (de)','Spending time is something you do at a place, so で.'),
cs('Nenmatsu nenshi','Class 5','Japan\'s big family holiday is not Christmas but 年末年始 (nenmatsu nenshi), the turn of the year. Many companies close from about Dec 29 to Jan 3, and people travel home to their families, much like Greeks do at Easter. Christmas Eve is more a night for couples and friends.','https://en.wikipedia.org/wiki/Japanese_New_Year','When do many Japanese companies close for the holidays?',['Around Dec 29 to Jan 3','Dec 24 to 26','The whole of January'],'Around Dec 29 to Jan 3','Nenmatsu nenshi covers the last days of December and the first days of January.'),
q('Holiday plans','On Dec 20 a coworker in Tokyo asks: 年末年始は何をしますか (nenmatsu nenshi wa nani o shimasu ka — what are you doing over the holidays?). You will see your family.','What do you say?',[
['家族を見ます。 (Kazoku o mimasu.)','Mimasu is for looking at things. For meeting people, use aimasu.'],
['家族に会います。 (Kazoku ni aimasu.)','Aimasu for people, and the person you meet takes に.'],
['家族で会いました。 (Kazoku de aimashita.)','The holidays are still ahead, so -masu, and で marks a place, not a person.']],1)
]),

lesson(13,'Class 5 culture · Three scripts and the black ships','Still in class 5. You ask Risa where Japanese comes from, and she tells you about kanji, kana and Commodore Perry.','Find one word on a Japanese menu or sign in each script: a kanji, a hiragana word and a katakana loanword. Say each out loud.',[
d('You',['日本語はどこから来ましたか。','にほんごはどこからきましたか。','Nihongo wa doko kara kimashita ka.','Where did Japanese come from?']),
d('Risa',['漢字は中国から来ました。','かんじはちゅうごくからきました。','Kanji wa Chūgoku kara kimashita.','Kanji came from China.']),
d('Risa',['コーヒーはカタカナです。','コーヒーはカタカナです。','Kōhī wa katakana desu.','"Coffee" is written in katakana.'])],[
w(['漢字','かんじ','kanji','Chinese characters (used in Japanese)'],['the Japanese alphabet','a foreign word','a picture'],'漢 (kan, Han China) + 字 (ji, character). Each kanji carries a meaning, not just a sound.'),
w(['ひらがな','ひらがな','hiragana','the rounded script (grammar endings, native words)'],['the angular script for foreign words','Chinese characters','the Latin alphabet'],'Hiragana writes the small grammar parts: は, を, です, ます.'),
w(['カタカナ','カタカナ','katakana','the angular script (foreign words, names)'],['the rounded script','Chinese characters','pictographs'],'Katakana writes loanwords and foreign names: コーヒー (kōhī), ギリシャ (Girisha), イオン (Ion).'),
w(['黒船','くろふね','kurofune','the black ships (Perry\'s fleet, 1853)'],['a fishing boat','a samurai castle','a festival float'],'黒 (kuro, black) + 船 (fune, ship). Today kurofune also means a powerful outsider who shakes up a market.'),
s(['漢字は中国から来ました。','かんじはちゅうごくからきました。','Kanji wa Chūgoku kara kimashita.','Kanji came from China.'],[['漢字','kanji'],['は','wa'],['中国','Chūgoku'],['から','kara'],['来ました','kimashita']],[['で','de']],'Kara = from, as in Girisha kara kimashita (class 2).'),
g('Three scripts in one sentence','Japanese mixes three scripts, each with a job. Kanji carry meaning (私, 名前, 日本). Hiragana carry grammar (は, の, です, ます). Katakana carry foreign words and names (イオン, ギリシャ, コーヒー). Your own introduction uses all three.',[['私はイオンです。','わたしはイオンです。','Watashi wa Ion desu.','I am Ion. (kanji 私 · hiragana は, です · katakana イオン)'],['ギリシャのコーヒーが好きです。','ギリシャのコーヒーがすきです。','Girisha no kōhī ga suki desu.','I like Greek coffee.']],'Which script is ギリシャ (Girisha, Greece) written in?',['Katakana','Hiragana','Kanji'],'Katakana','Foreign place names go in katakana.'),
cs('A language with one family','Class 5','Risa said the origin of Japanese is still not settled, and linguists agree. Japanese belongs to the Japonic family, and its only proven relatives are the Ryukyuan languages of Okinawa and the nearby islands. Ideas linking it to Korean or to languages of Central Asia remain unproven. Ainu, spoken in Hokkaido, is a separate language with no known relatives.','https://en.wikipedia.org/wiki/Japonic_languages','What are Japanese\'s only proven relatives?',['The Ryukyuan languages of Okinawa','Chinese','Korean'],'The Ryukyuan languages of Okinawa','Japanese borrowed thousands of words and its kanji from Chinese, but the two are not related languages. A link to Korean is unproven.'),
cs('Kana grew out of kanji','Class 5','Kanji came to Japan from China, through Korea, starting about 1,600 to 2,000 years ago. At first Japanese was written with kanji used only for their sound (man\'yōgana, named after an 8th-century poetry collection). Around the 9th century two shortcuts grew out of them. Buddhist monks took a piece of a kanji to make katakana, and cursive brushwork gave hiragana. For example, 加 (ka) became both か and カ. In class the origin of kana came up as uncertain; this is the account most historians give.','https://en.wikipedia.org/wiki/Man%27y%C5%8Dgana','Where did hiragana and katakana come from?',['Simplified kanji, around the 9th century','The Ryukyuan languages of Okinawa','English, after Perry arrived'],'Simplified kanji, around the 9th century','Both kana are about a thousand years older than Perry; they are shortened kanji.'),
cs('Perry and the black ships','Class 5','In July 1853 US Commodore Matthew Perry sailed into Uraga, at the mouth of Tokyo Bay, with dark, smoke-belching warships the Japanese called 黒船 (kurofune). The 1854 treaty opened the ports of Shimoda and Hakodate to American ships and ended about two centuries of near-closure. Japan remembers him without bitterness: a monument stands at Kurihama, where he landed, and Shimoda holds a Black Ship Festival every May. Katakana already existed, but the flood of Western words that followed is why so much katakana fills today\'s menus: コーヒー (kōhī), ハンバーガー (hanbāgā).','https://www.nippon.com/en/japan-topics/g02197/','What does 黒船 (kurofune) mean?',['Black ships','Black tea','Samurai armor'],'Black ships','黒 (kuro) = black, 船 (fune) = ship: the name for Perry\'s fleet.'),
q('Reading the menu','At a café in Shimoda you see three words on the board: 抹茶, おにぎり and ハンバーガー.','Which one is an imported word, and how can you tell?',[
['ハンバーガー (hanbāgā), because it is written in katakana.','Katakana marks loanwords: hamburger.'],
['抹茶 (matcha), because it is written in kanji.','Kanji are Chinese in origin, but matcha is a long-established Japanese word, not a modern import.'],
['おにぎり (onigiri), because it is written in hiragana.','Hiragana marks native words. Onigiri is a rice ball, very Japanese.']],0)
]),

lesson(14,'Class 5 culture · Pictures, samurai and festivals','Still in class 5. Risa shows how kanji began as pictures, names two famous figures, and explains the festivals for girls and boys.','Draw 山, 川 and 日 and say what each one pictures. Then say: Sangatsu mikka wa Hinamatsuri desu. Gogatsu itsuka wa Kodomo no Hi desu.',[
d('Risa',['「絵文字」は日本語です。','「えもじ」はにほんごです。','"Emoji" wa nihongo desu.','"Emoji" is a Japanese word.']),
d('You',['本当ですか！','ほんとうですか！','Hontō desu ka!','Really?!'])],[
w(['絵文字','えもじ','emoji','emoji (picture + character)'],['emotion','email','animation'],'絵 (e, picture) + 文字 (moji, character). It has nothing to do with the English word "emotion".'),
w(['侍','さむらい','samurai','samurai, warrior'],['emperor','monk','merchant'],'Samurai were the warrior class. Oda Nobunaga was the most famous of them.'),
w(['ひな祭り','ひなまつり','Hinamatsuri','Girls\' Day doll festival (March 3)'],['Children\'s Day (May 5)','New Year','a summer fireworks festival'],'ひな (hina, doll) + 祭り (matsuri, festival).'),
w(['こいのぼり','こいのぼり','koinobori','carp streamers (for Children\'s Day)'],['paper lanterns','doll displays','fireworks'],'鯉 (koi, carp) + のぼり (nobori, banner). Flown over houses before May 5.'),
cs('From pictures to kanji','Class 5','Risa compared the first kanji to emoji, and she was right. The oldest kanji are 象形文字 (shōkei moji), pictographs: 山 (yama) is three peaks, 川 (kawa) is flowing water, 日 (hi) began as a circle sun, 木 (ki) is a tree. The word 絵文字 (emoji) itself comes from Japan: Shigetaka Kurita designed 176 tiny symbols for NTT Docomo phones in 1999.','https://www.sciencefriday.com/articles/the-origin-of-the-word-emoji/','What does 川 (kawa) picture?',['A river','A mountain','A tree'],'A river','Three lines of flowing water.'),
cs('Two famous names','Class 5','Oda Nobunaga (1534–1582) was the samurai lord who began uniting Japan after a century of civil war, until a betrayal at Honnō-ji temple in Kyoto ended his life in 1582. Inō Tadataka started a second career at 55: from 1800 he walked and measured Japan\'s coasts for about 17 years, counting his steps and reading the stars. He died in 1818, and his team finished the first accurate map of Japan in 1821.','https://www.nippon.com/en/japan-topics/b07210/','How did Inō Tadataka map Japan?',['On foot, counting steps and reading the stars','From a hot-air balloon','By copying Dutch maps'],'On foot, counting steps and reading the stars','He walked the coasts for about 17 years, starting at 55.'),
cs('Girls\' Day','Class 5','On March 3, 雛祭り (Hinamatsuri), families with daughters set out hina dolls: an emperor and empress at the top, with courtiers on red-carpeted steps below, to wish the girls health and happiness. A well-known superstition says that if the dolls are not put away soon after the festival, the daughter will marry late, so many families pack them up within days.','https://en.wikipedia.org/wiki/Hinamatsuri','What does the superstition say if the dolls stay out too long?',['The daughter will marry late','The dolls will break','The family will have bad luck with money'],'The daughter will marry late','So families tidy the dolls away soon after March 3.'),
cs('Children\'s Day','Class 5','May 5, こどもの日 (Kodomo no Hi), is Children\'s Day, a national holiday and part of Golden Week. Families fly こいのぼり (koinobori), carp-shaped streamers, because of an old Chinese legend: a carp that swam up a waterfall turned into a dragon, so the carp stands for strength and success. Families with boys also display a samurai helmet (兜, kabuto) or armor. The koi in koinobori is the same carp as the name of your favorite sushi place in Greece.','https://en.wikipedia.org/wiki/Children%27s_Day_(Japan)','Why are the streamers carp?',['In a legend, a carp swam up a waterfall and became a dragon','Carp is the main New Year dish','Carp were the samurai\'s pets'],'In a legend, a carp swam up a waterfall and became a dragon','The carp stands for strength and pushing through hard things.'),
s(['三月三日はひな祭りです。','さんがつみっかはひなまつりです。','Sangatsu mikka wa Hinamatsuri desu.','March 3 is Hinamatsuri.'],[['三月','sangatsu'],['三日','mikka'],['は','wa'],['ひな祭り','Hinamatsuri'],['です','desu']],[['三十日','sanjū-nichi']],'The 3rd of a month is mikka, not san-nichi: the first ten days have their own readings. May 5 is gogatsu itsuka.'),
q('Carp over the roofs','It is early May in Japan. Over a house you see big carp-shaped flags in black, red and blue, flapping in the wind.','What is the family doing?',[
['Getting ready for Children\'s Day on May 5, wishing their children strength.','Koinobori fly before Kodomo no Hi; the carp stands for strength.'],
['Advertising a fish shop.','Koinobori are family decorations, not shop signs.'],
['Celebrating Hinamatsuri.','Hinamatsuri is March 3 and uses dolls, not carp.']],0)
]),

lesson(15,'Class 5 culture · Fish, Japan and Greece','Still in class 5. You and Risa compare the fish and food of Japan and Greece.','Order three fish out loud as at a sushi counter: Saba o onegaishimasu. Sake o onegaishimasu. Iwashi o onegaishimasu. Then say: Girisha de mo sakana o tabemasu.',[
d('Risa',['日本は島国ですから、魚をよく食べます。','にほんはしまぐにですから、さかなをよくたべます。','Nihon wa shimaguni desu kara, sakana o yoku tabemasu.','Japan is an island nation, so we eat a lot of fish.']),
d('You',['ギリシャでも魚を食べます。','ギリシャでもさかなをたべます。','Girisha de mo sakana o tabemasu.','In Greece we eat fish too.'])],[
w(['魚','さかな','sakana','fish'],['meat','rice','vegetables'],'Sakana = fish. The kanji 魚 began as a picture of a fish.'),
w(['鮭','さけ','sake','salmon'],['mackerel','sardine','tuna'],'Sake (salmon) sounds like sake (rice wine) but is written differently: 鮭 vs 酒. Also read shake.'),
w(['鯖','さば','saba','mackerel'],['salmon','squid','octopus'],'Saba is a favorite for grilling and for shime-saba sushi.'),
w(['いわし','いわし','iwashi','sardine'],['whitebait','salmon','sea bream'],'Iwashi = sardine. Greeks know them as sardeles.'),
w(['しらす','しらす','shirasu','whitebait (tiny young fish)'],['sardine','octopus','squid'],'Shirasu are tiny young fish, often eaten on rice (shirasu-don). Greeks eat fried whitebait as marides.'),
s(['ギリシャでも魚を食べます。','ギリシャでもさかなをたべます。','Girisha de mo sakana o tabemasu.','In Greece we eat fish too.'],[['ギリシャ','Girisha'],['で','de'],['も','mo'],['魚','sakana'],['を','o'],['食べます','tabemasu']],[['に','ni']],'で marks where, and も adds "too": de mo = in ... too.'),
g('Particle + も','も (mo) can sit after another particle to add "too": で + も = "in ... too", に + も = "to ... too". Only は and を disappear when mo comes; the others stay.',[['ギリシャでも魚を食べます。','ギリシャでもさかなをたべます。','Girisha de mo sakana o tabemasu.','In Greece we eat fish too.'],['日本にも行きます。','にほんにもいきます。','Nihon ni mo ikimasu.','I am going to Japan too.'],['鯖も食べます。','さばもたべます。','Saba mo tabemasu.','I eat mackerel too. (を drops out)']],'How do you say "In Japan we eat octopus too"? (octopus = タコ, tako)',['日本でもタコを食べます。 (Nihon de mo ...)','日本もでタコを食べます。 (Nihon mo de ...)','日本をもタコを食べます。 (Nihon o mo ...)'],'日本でもタコを食べます。 (Nihon de mo ...)','The place particle で comes first, then も.'),
cs('An island that eats the sea','Class 5','Japan is an 島国 (shimaguni, island nation), so fish is at the center: salmon, mackerel, sardines, whitebait, shellfish, squid (イカ, ika) and octopus (タコ, tako). Away from the coast people eat 川魚 (kawazakana, river fish) and 山菜 (sansai, wild mountain vegetables). Greece shares much of that: sardines, whitebait and squid, plus tsipoura, the gilt-head bream, a cousin of Japan\'s celebration fish 鯛 (tai). Greece adds olive oil, grilled meat and potatoes; Japan adds rice, soy and dashi.','https://en.wikipedia.org/wiki/Japanese_cuisine','What are 山菜 (sansai)?',['Wild mountain vegetables','River fish','Pickled fish'],'Wild mountain vegetables','山 (yama/san, mountain) + 菜 (sai, vegetable).'),
cs('Burgers, Japanese style','Class 5','American chains are everywhere in Japan (McDonald\'s, KFC, Burger King, Shake Shack), and many people find Japan\'s McDonald\'s better than the American one. The home-grown rival is MOS Burger, founded in Tokyo in 1972. It is known for teriyaki burgers, the "rice burger" with buns made of grilled rice (since 1987), and plant-based patties made from soy.','https://en.wikipedia.org/wiki/MOS_Burger','What is special about MOS Burger\'s rice burger?',['The bun is made of grilled rice','The patty is made of fish','It is served in a bowl of rice'],'The bun is made of grilled rice','Two pressed, grilled rice patties replace the bread.'),
q('At the sushi counter','At a sushi counter in Tokyo, the chef looks at you. You want mackerel.','What do you say?',[
['鮭をお願いします。 (Sake o onegaishimasu.)','Sake is salmon, not mackerel.'],
['鯖をお願いします。 (Saba o onegaishimasu.)','Saba = mackerel, and o-negaishimasu makes it a polite request.'],
['しらすをお願いします。 (Shirasu o onegaishimasu.)','Shirasu is whitebait, the tiny young fish.']],1)
]),

// Class 5 · what you missed · from Risa's notes: で for transport, nani de, nen (year), kōritsuteki.
lesson(33,'Class 5 · Missed: by car, by plane','From Risa\'s notes for class 5. で has a second job: "by" a car, a train or a plane. Plus years, and the word for efficient.','Say out loud: Kazoku no uchi ni nani de ikimasu ka. Kuruma de ikimasu. Then: Nisen-nijūnana-nen ni Nihon ni ikimasu.',[
d('Risa',['家族のうちに何で行きますか。','かぞくのうちになにでいきますか。','Kazoku no uchi ni nani de ikimasu ka.','How are you getting to your family\'s home?']),
d('You',['車で行きます。','くるまでいきます。','Kuruma de ikimasu.','I am going by car.'])],[
w(['車','くるま','kuruma','car'],['train','plane','bicycle'],'Kuruma = car. By car = kuruma de.'),
w(['飛行機','ひこうき','hikōki','plane'],['car','train','ship'],'Hikōki = plane. By plane = hikōki de. Train is densha.'),
g('で = by (transport)','In class 5 Risa showed で doing a second job. After a place it means "at": uchi de (at home). After a vehicle it means "by": kuruma de (by car), densha de (by train). To ask how: nani de ikimasu ka?',[['車で行きます。','くるまでいきます。','Kuruma de ikimasu.','I go by car.'],['電車で行きます。','でんしゃでいきます。','Densha de ikimasu.','I go by train.']],'How do you say "I go by plane"?',['飛行機で行きます (hikōki de ikimasu)','飛行機に行きます (hikōki ni ikimasu)','飛行機を行きます (hikōki o ikimasu)'],'飛行機で行きます (hikōki de ikimasu)','The vehicle takes で. Hikōki ni ikimasu would mean going to the plane.'),
g('で twice in one day','Both jobs of で can be in one sentence: where you do something, and how you get there. Ryōshin no uchi de sugoshimasu = I spend it at my parents\' home. Kuruma de ikimasu = I go by car.',[['両親のうちで過ごします。','りょうしんのうちですごします。','Ryōshin no uchi de sugoshimasu.','I spend it at my parents\' home.']],'In 車で行きます (kuruma de ikimasu), what does で mean?',['by (the car)','at (the car)','to (the car)'],'by (the car)','After a vehicle, で means by.'),
s(['家族のうちに車で行きます。','かぞくのうちにくるまでいきます。','Kazoku no uchi ni kuruma de ikimasu.','I am going to my family\'s home by car.'],[['家族','kazoku'],['の','no'],['うち','uchi'],['に','ni'],['車','kuruma'],['で','de'],['行きます','ikimasu']],[['を','o']],'Where to (ni), how (de), verb last.'),
w(['年','ねん','nen','year'],['month','day','week'],'Nen = year. Years are number + nen: nisen-nijūnana-nen = 2027. Nenmatsu = the end of the year.'),
w(['二〇二七年','にせんにじゅうななねん','nisen-nijūnana-nen','the year 2027'],['2007','27 years old','the 27th'],'Ni-sen (2,000) + nijūnana (27) + nen. The year you plan to visit Japan.'),
w(['効率的','こうりつてき','kōritsuteki','efficient'],['expensive','difficult','polite'],'From class 5. Kōritsuteki desu = it is efficient. Handy at work.'),
q('How are you getting there?','Risa asks: 何で行きますか (nani de ikimasu ka) about your trip to Japan.','Which answer fits?',[
['飛行機で行きます。 (Hikōki de ikimasu.)','By plane: the vehicle + で.'],
['日本で行きます。 (Nihon de ikimasu.)','Nihon is where, not how. Where to would be Nihon ni.'],
['友達と行きます。 (Tomodachi to ikimasu.)','That says who with, not how.']],0),
sp('How will you get there?',['家族のうちに何で行きますか。','かぞくのうちになにでいきますか。','Kazoku no uchi ni nani de ikimasu ka.','How are you getting to your family\'s home?'],'Say by car.',['車で行きます。','くるまでいきます。','Kuruma de ikimasu.','I am going by car.'],'Swap nani for kuruma. Keep de ikimasu.'),
sp('Japan in 2027',['二〇二七年に日本に行きますか。','にせんにじゅうななねんににほんにいきますか。','Nisen-nijūnana-nen ni Nihon ni ikimasu ka.','Are you going to Japan in 2027?'],'Say yes, by plane.',['はい、飛行機で行きます。','はい、ひこうきでいきます。','Hai, hikōki de ikimasu.','Yes, I am going by plane.'],'Hai, then how (hikōki de), then the verb.'),
sh('Shadow: the holidays',['年末年始は両親のうちで過ごします。車で行きます。','ねんまつねんしはりょうしんのうちですごします。くるまでいきます。','Nenmatsu nenshi wa ryōshin no uchi de sugoshimasu. Kuruma de ikimasu.','Over the holidays I stay at my parents\' home. I am going by car.'],'Two で: at the home, and by car.')
]),

// Class 6 · Dec 22, 2026 · from the class recording and Risa's notes: kore/sore/are, kono/sono/ano, koko/soko/asoko, polite dochira, floors, first adjectives, Tokyo.
lesson(34,'Class 6 · This, that and that over there','Your sixth class with Risa (Dec 22). You are at a restaurant in Osaka and want to know what everything is.','Point at three things on your table and ask out loud: Kore wa nan desu ka. Then: Kono tabemono wa nan desu ka. Kono nomimono wa nan desu ka.',[
d('You',['すみません。この食べ物は何ですか。','すみません。このたべものはなんですか。','Sumimasen. Kono tabemono wa nan desu ka.','Excuse me. What is this food?']),
d('Risa',['これはたこ焼きです。','これはたこやきです。','Kore wa takoyaki desu.','This is takoyaki.']),
d('You',['あの飲み物は何ですか。','あののみものはなんですか。','Ano nomimono wa nan desu ka.','What is that drink over there?']),
d('Risa',['あれはお茶です。','あれはおちゃです。','Are wa ocha desu.','That is green tea.'])],[
w(['食べ物','たべもの','tabemono','food'],['a drink','a restaurant','breakfast'],'Tabe (eat) + mono (thing) = a thing to eat. The verb is tabemasu.'),
w(['飲み物','のみもの','nomimono','a drink'],['food','water','a cup'],'Nomi (drink) + mono (thing) = a thing to drink. The verb is nomimasu: no-mi, not no-me.'),
w(['お茶','おちゃ','ocha','green tea'],['water','black tea','alcohol'],'Ocha is green tea. Water is mizu, black tea is kōcha.'),
w(['水','みず','mizu','water'],['green tea','coffee','ice'],'Mizu = water. At a restaurant: Mizu o onegaishimasu.'),
g('Kore, sore, are: how far is it?','Three words by distance. これ (kore) = this, near me. それ (sore) = that, near you. あれ (are) = that over there, far from both of us. They stand alone, so wa comes right after: kore wa, sore wa, are wa.',[['これはたこ焼きです。','これはたこやきです。','Kore wa takoyaki desu.','This is takoyaki.'],['それは何ですか。','それはなんですか。','Sore wa nan desu ka.','What is that (near you)?'],['あれはコンビニです。','あれはコンビニです。','Are wa konbini desu.','That over there is a convenience store.']],'The cup is in Risa\'s hand, not yours. Which word do you use for it?',['それ (sore)','これ (kore)','あれ (are)'],'それ (sore)','Near the person you are talking to = sore.'),
g('Kono + noun','When you name the thing, kore changes to この (kono): kono tabemono = this food. In the same way sono (that, near you) and ano (that over there). Kore wa = this is. Kono tabemono wa = this food is.',[['この食べ物は何ですか。','このたべものはなんですか。','Kono tabemono wa nan desu ka.','What is this food?'],['あの人は誰ですか。','あのひとはだれですか。','Ano hito wa dare desu ka.','Who is that person?']],'Fill in: ＿飲み物は何ですか (__ nomimono wa nan desu ka, "What is this drink?").',['この (kono)','これ (kore)','ここ (koko)'],'この (kono)','A noun follows (nomimono), so kono. Kore stands alone.'),
s(['この食べ物は何ですか。','このたべものはなんですか。','Kono tabemono wa nan desu ka.','What is this food?'],[['この','kono'],['食べ物','tabemono'],['は','wa'],['何','nan'],['ですか','desu ka']],[['これ','kore']],'Do not drop nan. It is the question itself: ... wa nan desu ka.'),
w(['本日','ほんじつ','honjitsu','today (business word)'],['yesterday (business word)','now','tomorrow'],'Everyday: kyō. In formal business talk: honjitsu. Yesterday is kinō, and in business sakujitsu.'),
q('Today, yesterday, now','Risa asks how you say "today" in everyday Japanese.','Which word is it?',[
['昨日 (kinō)','Kinō is yesterday.'],
['今日 (kyō)','Kyō is today. Written "now" + "day".'],
['今 (ima)','Ima is now. Today adds "day": kyō.']],1),
q('At the restaurant','Someone at the next table, far from you and the waiter, has a dish that looks great. You want to know what it is.','What do you ask the waiter?',[
['あの食べ物は何ですか。 (Ano tabemono wa nan desu ka.)','Far from both of you = ano, and a noun follows.'],
['この食べ物は何ですか。 (Kono tabemono wa nan desu ka.)','Kono is for something near you.'],
['あれ食べ物は何ですか。 (Are tabemono wa nan desu ka.)','Are stands alone. Before a noun it becomes ano.']],0),
sp('What is this?',['これは何ですか。','これはなんですか。','Kore wa nan desu ka.','What is this?'],'It is takoyaki. Tell Risa.',['これはたこ焼きです。','これはたこやきです。','Kore wa takoyaki desu.','This is takoyaki.'],'Swap nan for the answer and drop ka.'),
sp('Ask about the drink',['どうぞ。','どうぞ。','Dōzo.','Here you are.'],'The waiter puts a drink in front of you. Ask what this drink is.',['この飲み物は何ですか。','こののみものはなんですか。','Kono nomimono wa nan desu ka.','What is this drink?'],'Kono + nomimono + wa nan desu ka.')
]),

lesson(35,'Class 6 · Where is the restroom?','Still in class 6. Risa shows you the place words, and how to ask the way politely: to a stranger, in a shop, in an office.','Say it three times, slowly: Sumimasen, o-tearai wa dochira desu ka.',[
d('You',['すみません、お手洗いはどちらですか。','すみません、おてあらいはどちらですか。','Sumimasen, o-tearai wa dochira desu ka.','Excuse me, where is the restroom?']),
d('Staff',['あちらです。','あちらです。','Achira desu.','It is over there.']),
d('You',['二階ですか。','にかいですか。','Ni-kai desu ka.','Is it on the 2nd floor?']),
d('Staff',['はい、二階です。','はい、にかいです。','Hai, ni-kai desu.','Yes, the 2nd floor.'])],[
g('Koko, soko, asoko','The same ko, so, a pattern as kore, sore, are, now for places. ここ (koko) = here. そこ (soko) = there, near you. あそこ (asoko) = over there. And どこ (doko) = where?',[['ここはレストランです。','ここはレストランです。','Koko wa resutoran desu.','This place is a restaurant.'],['コンビニはあそこです。','コンビニはあそこです。','Konbini wa asoko desu.','The convenience store is over there.']],'Which word means "over there", far from both of you?',['あそこ (asoko)','そこ (soko)','ここ (koko)'],'あそこ (asoko)','A- is the far one: are, ano, asoko.'),
w(['どちら','どちら','dochira','where, which way (polite)'],['who (polite)','when','how much'],'The polite version of doko. Staff also answer with the polite set: kochira, sochira, achira.'),
w(['こちら','こちら','kochira','here, this way (polite)'],['over there (polite)','where (polite)','there, near you (polite)'],'Koko becomes kochira. You already know it from kochira koso.'),
w(['コンビニ','コンビニ','konbini','convenience store'],['shopping mall','restroom','train station'],'Short for "convenience store". Japanese loves to cut long English words.'),
g('Four ways to ask, casual to polite','Konbini doko? = to friends only. Konbini wa doko? = casual. Konbini wa doko desu ka? = polite, fine almost anywhere. Konbini wa dochira desu ka? = formal, good for offices and strangers. Just "toire?" on its own is too rude to ask the way.',[['コンビニはどこですか。','コンビニはどこですか。','Konbini wa doko desu ka.','Where is the convenience store?'],['お手洗いはどちらですか。','おてあらいはどちらですか。','O-tearai wa dochira desu ka.','Where is the restroom? (formal)']],'You are visiting a client\'s office. Which is best?',['お手洗いはどちらですか。 (O-tearai wa dochira desu ka.)','トイレどこ？ (Toire doko?)','トイレはどこ？ (Toire wa doko?)'],'お手洗いはどちらですか。 (O-tearai wa dochira desu ka.)','O-tearai and dochira are the formal pair. Risa called this one perfect.'),
s(['コンビニはどちらですか。','コンビニはどちらですか。','Konbini wa dochira desu ka.','Where is the convenience store? (polite)'],[['コンビニ','konbini'],['は','wa'],['どちら','dochira'],['ですか','desu ka']],[['何','nan'],['こちら','kochira']],'Thing + wa + where + desu ka. The question word sits in the middle, before desu ka.'),
w(['一階','いっかい','ik-kai','1st floor (ground floor)'],['2nd floor','basement','one person'],'Floors are number + kai. The 1st squeezes: ik-kai. Then ni-kai, san-kai (many people say san-gai). In Japan the ground floor is already the 1st.'),
w(['地下','ちか','chika','underground, basement'],['the top floor','the exit','the 1st floor'],'Basement floors: chika ik-kai (B1), chika ni-kai (B2). Food halls are often there.'),
q('Asking a stranger','On a street in Tokyo you need a restroom. A man of about 40 walks past.','What do you say?',[
['トイレ？ (Toire?)','One word alone sounds rude to a stranger.'],
['すみません、お手洗いはどちらですか。 (Sumimasen, o-tearai wa dochira desu ka.)','Sumimasen first, then the formal question.'],
['すみません、お手洗いは何ですか。 (Sumimasen, o-tearai wa nan desu ka.)','Nan asks what it is, not where.']],1),
sp('Is it over there?',['お手洗いはあちらです。','おてあらいはあちらです。','O-tearai wa achira desu.','The restroom is over there.'],'You are not sure you heard. Point and check politely: is it over there?',['あちらですか。','あちらですか。','Achira desu ka.','Is it over there?'],'Just add ka.'),
sp('Which floor?',['いらっしゃいませ。','いらっしゃいませ。','Irasshaimase.','Welcome.'],'You are in a department store. Say excuse me, then politely ask where the restaurant is.',['すみません、レストランはどちらですか。','すみません、レストランはどちらですか。','Sumimasen, resutoran wa dochira desu ka.','Excuse me, where is the restaurant?'],'Sumimasen, thing + wa dochira desu ka.'),
sh('Shadow: the formal question',['すみません、お手洗いはどちらですか。','すみません、おてあらいはどちらですか。','Sumimasen, o-tearai wa dochira desu ka.','Excuse me, where is the restroom?'],'O- makes the word polite. Tearai is literally "hand washing".')
]),

lesson(36,'Class 6 · Delicious, fast, beautiful','Still in class 6. You ask Risa for describing words, and make your first sentences with "very" and "looks".','Describe three things near you out loud: Totemo oishii desu. Totemo hayai desu. Totemo kirei desu.',[
d('You',['新幹線は速いですか。','しんかんせんははやいですか。','Shinkansen wa hayai desu ka.','Is the shinkansen fast?']),
d('Risa',['はい、とても速いです。','はい、とてもはやいです。','Hai, totemo hayai desu.','Yes, it is very fast.']),
d('You',['このたこ焼きはおいしそうです。','このたこやきはおいしそうです。','Kono takoyaki wa oishisō desu.','This takoyaki looks delicious.'])],[
w(['おいしい','おいしい','oishii','delicious, tasty'],['beautiful','fast','spicy'],'Oishii desu = it is delicious. Said during the meal, it always pleases the cook.'),
w(['速い','はやい','hayai','fast'],['slow','cheap','far'],'Hayai = fast. Its opposite is osoi, slow.'),
w(['遅い','おそい','osoi','slow'],['fast','dirty','small'],'Osoi describes something slow. To ask someone to go slowly, the word is yukkuri.'),
w(['きれい','きれい','kirei','beautiful, clean'],['dirty','delicious','ugly'],'One word for both beautiful and clean. The opposite of clean is kitanai, dirty.'),
w(['とても','とても','totemo','very'],['a little','slowly','always'],'Goes right before the describing word: totemo oishii, totemo kirei.'),
s(['新幹線はとても速いです。','しんかんせんはとてもはやいです。','Shinkansen wa totemo hayai desu.','The shinkansen is very fast.'],[['新幹線','shinkansen'],['は','wa'],['とても','totemo'],['速い','hayai'],['です','desu']],[['おいしい','oishii']],'Thing + wa + totemo + describing word + desu.'),
g('Two families of describing words','Japanese has い-adjectives and な-adjectives. い-adjectives end in a written い: oishii, hayai, osoi, kitanai. きれい sounds like one, but it is a な-adjective (its kanji, 綺麗, hides the i). Before a noun: kitanai heya (a dirty room), but kirei na heya (a clean room). Risa will do more next class.',[['汚い部屋です。','きたないへやです。','Kitanai heya desu.','It is a dirty room.'],['きれいな部屋です。','きれいなへやです。','Kirei na heya desu.','It is a clean room.']],'How do you say "a clean room"?',['きれいな部屋 (kirei na heya)','きれい部屋 (kirei heya)','きれいの部屋 (kirei no heya)'],'きれいな部屋 (kirei na heya)','Kirei is a na-adjective, so na goes before the noun.'),
g('-sō: it looks...','Before you have tasted it, it only looks delicious. Take off the last い and add そう (sō): oishii → oishisō (looks delicious), hayai → hayasō (looks fast). Risa showed it with kirei too, but when you can see that something is beautiful, people simply say kirei desu.',[['おいしそうです。','おいしそうです。','Oishisō desu.','It looks delicious.'],['速そうです。','はやそうです。','Hayasō desu.','It looks fast.']],'The food arrives. You have not tried it yet. What do you say?',['おいしそう！ (Oishisō!)','おいしい！ (Oishii!)','おいしいそう！ (Oishiisō!)'],'おいしそう！ (Oishisō!)','Drop the last i, then add sō. Oishii is for when you are already eating.'),
g('Donna or nan no?','どんな (donna) asks what something is like: sweet, bitter, sparkling. なんの (nan no) asks what kind it is: cola, tea, juice. Donna nomimono desu ka? = What is this drink like?',[['どんな食べ物ですか。','どんなたべものですか。','Donna tabemono desu ka.','What is this food like?'],['なんの飲み物ですか。','なんののみものですか。','Nan no nomimono desu ka.','What kind of drink is it?']],'You want to know if a drink is sweet or bitter. What do you ask?',['どんな飲み物ですか。 (Donna nomimono desu ka.)','どこの飲み物ですか。 (Doko no nomimono desu ka.)','誰の飲み物ですか。 (Dare no nomimono desu ka.)'],'どんな飲み物ですか。 (Donna nomimono desu ka.)','Donna = what is it like. Doko no asks where it is from, dare no whose it is.'),
q('First bite','You take your first bite of takoyaki. It is great.','What do you say?',[
['とてもおいしいです。 (Totemo oishii desu.)','You are tasting it now, so oishii, with totemo for very.'],
['おいしそうです。 (Oishisō desu.)','That is for food you have not tasted yet.'],
['とても速いです。 (Totemo hayai desu.)','Hayai means fast.']],0),
sp('Is it good?',['おいしいですか。','おいしいですか。','Oishii desu ka.','Is it tasty?'],'Say yes, it is very delicious.',['はい、とてもおいしいです。','はい、とてもおいしいです。','Hai, totemo oishii desu.','Yes, it is very delicious.'],'Hai, totemo + oishii desu.'),
sp('It looks good',['これはたこ焼きです。','これはたこやきです。','Kore wa takoyaki desu.','This is takoyaki.'],'You have not tried it yet. Say it looks delicious.',['おいしそうです。','おいしそうです。','Oishisō desu.','It looks delicious.'],'Oishii loses its last i: oishi + sō.')
]),

lesson(37,'Class 6 culture · Takoyaki, Tokyo and the bullet train','Still in class 6. Risa opens the map and shows you around: her favorite food from Osaka, huge malls, Odaiba, the fish market and the shinkansen.','Pick two places from this lesson for your 2027 trip and say: Tōkyō ni ikimasu. Then ask out loud: Toyosu wa dochira desu ka.',[
d('You',['たこ焼きは何ですか。','たこやきはなんですか。','Takoyaki wa nan desu ka.','What is takoyaki?']),
d('Risa',['大阪の食べ物です。とてもおいしいです。','おおさかのたべものです。とてもおいしいです。','Ōsaka no tabemono desu. Totemo oishii desu.','It is a food from Osaka. It is very tasty.']),
d('You',['おいしそうですね。','おいしそうですね。','Oishisō desu ne.','It looks delicious.'])],[
w(['たこ焼き','たこやき','takoyaki','octopus balls (from Osaka)'],['grilled fish','a rice ball','fried noodles'],'Tako (octopus) + yaki (grilled). Batter balls with a piece of octopus inside.'),
w(['新幹線','しんかんせん','shinkansen','bullet train'],['subway','airport','bus'],'Written "new main line". By shinkansen = shinkansen de.'),
w(['部屋','へや','heya','room'],['house','floor','door'],'Kirei na heya = a clean room. Kitanai heya = a dirty room.'),
cs('Takoyaki, the taste of Osaka','Class 6','たこ焼き (takoyaki) are balls of batter with a piece of octopus inside, turned in a round-holed iron pan until crisp outside and soft inside. They are grilled in a little oil, not deep-fried. The usual story credits Endō Tomekichi, a street vendor who started selling them in Osaka in 1935. His shop, Aizuya, is still open and serves them the old way, without sauce.','https://en.wikipedia.org/wiki/Takoyaki','What is inside takoyaki?',['Octopus','Shrimp','Cheese'],'Octopus','Tako is octopus, yaki is grilled.'),
cs('A mall the size of a town','Class 6','You asked Risa about big department stores. In Saitama, just north of Tokyo, it is AEON LakeTown in Koshigaya: three connected malls with about 700 shops, often called the largest mall in Japan. It opened in 2008. In central Tokyo the shopping is spread over whole neighborhoods instead, such as Shibuya (the Hikarie tower) and Harajuku, famous for young fashion.','https://matcha-jp.com/en/25792','Where is AEON LakeTown?',['In Saitama, near Tokyo','In Osaka','In Shibuya'],'In Saitama, near Tokyo','Koshigaya is a city in Saitama, the prefecture north of Tokyo.'),
cs('Why is the Statue of Liberty in Tokyo?','Class 6','On the map you spotted a Statue of Liberty in Odaiba, the island of malls and sea views in Tokyo Bay. In class it came up as a gift from America, but the story is French. In 1998 Paris lent Tokyo its own Statue of Liberty for the Year of France in Japan. People loved it so much that a copy, about 11 meters tall, went up for good in 2000. The giant Unicorn Gundam robot Risa showed you also stood in Odaiba, from 2017 until its display ended in August 2026.','https://www.gotokyo.org/en/spot/363/index.html','Which country\'s friendship with Japan does the Odaiba statue mark?',['France','The United States','Greece'],'France','Paris lent its statue in 1998, and the copy stayed.'),
cs('Toyosu, Tokyo\'s fish market','Class 6','Risa first said Tsukiji, then corrected herself: 豊洲 (Toyosu). She was right. The famous wholesale fish market moved from Tsukiji to Toyosu in October 2018. Visitors watch the early-morning tuna auction there from behind glass or from a deck. The outer market in Tsukiji, with its small food stalls, stayed where it was.','https://en.wikipedia.org/wiki/Toyosu_Market','Where is Tokyo\'s big wholesale fish market now?',['Toyosu','Tsukiji','Harajuku'],'Toyosu','It moved from Tsukiji in October 2018.'),
cs('The shinkansen','Class 6','The first 新幹線 (shinkansen) ran between Tokyo and Osaka on October 1, 1964, days before the Tokyo Olympics. Today the fastest ones reach 320 km/h in the north of Japan. As Risa said, inside it is so quiet that you hardly notice the speed. When one passes through a station without stopping, you certainly do.','https://en.wikipedia.org/wiki/Shinkansen','Which two cities did the first shinkansen connect?',['Tokyo and Osaka','Tokyo and Sapporo','Osaka and Nagasaki'],'Tokyo and Osaka','The Tōkaidō line opened on October 1, 1964.'),
s(['新幹線で大阪に行きます。','しんかんせんでおおさかにいきます。','Shinkansen de Ōsaka ni ikimasu.','I am going to Osaka by shinkansen.'],[['新幹線','shinkansen'],['で','de'],['大阪','Ōsaka'],['に','ni'],['行きます','ikimasu']],[['を','o'],['は','wa']],'By what (de), where to (ni), verb last. These two get mixed up often, so say it twice.'),
q('Planning your trip','A friend in Tokyo asks how you are getting to Osaka: 何で行きますか (nani de ikimasu ka).','What do you say?',[
['新幹線に行きます。 (Shinkansen ni ikimasu.)','Ni marks where you are going, so this says you are going to the train.'],
['新幹線で行きます。 (Shinkansen de ikimasu.)','De after a vehicle = by.'],
['新幹線を行きます。 (Shinkansen o ikimasu.)','O marks an object, and ikimasu does not take one here.']],1)
]),

// Class 6 practice · speaking, aimed at what slipped in class (kyō/kinō, a missing nan) and in the answer log (word order, ni/de, o/ga).
lesson(38,'Class 6 practice · Say it out loud','Speaking practice on class 6, plus the small words that trip you up. Risa takes you out for food in Osaka.','Without looking: ask what a food is, ask where the restroom is, and say the food is very tasty.',[
d('Risa',['今日はどこに行きますか。','きょうはどこにいきますか。','Kyō wa doko ni ikimasu ka.','Where are you going today?']),
d('You',['今日は大阪に行きます。','きょうはおおさかにいきます。','Kyō wa Ōsaka ni ikimasu.','Today I am going to Osaka.'])],[
sp('Today',['今日はどこに行きますか。','きょうはどこにいきますか。','Kyō wa doko ni ikimasu ka.','Where are you going today?'],'Say: today I am going to Osaka.',['今日は大阪に行きます。','きょうはおおさかにいきます。','Kyō wa Ōsaka ni ikimasu.','Today I am going to Osaka.'],'Kyō is today, kinō is yesterday. Where to takes ni.'),
sp('Yesterday',['昨日は何をしましたか。','きのうはなにをしましたか。','Kinō wa nani o shimashita ka.','What did you do yesterday?'],'Say you ate takoyaki yesterday.',['昨日はたこ焼きを食べました。','きのうはたこやきをたべました。','Kinō wa takoyaki o tabemashita.','Yesterday I ate takoyaki.'],'What you eat takes o. Yesterday, so -mashita.'),
sp('By what?',['何で行きますか。','なにでいきますか。','Nani de ikimasu ka.','How are you getting there?'],'Say you are going by shinkansen.',['新幹線で行きます。','しんかんせんでいきます。','Shinkansen de ikimasu.','I am going by shinkansen.'],'Vehicle + de.'),
sp('What is that?',['どうぞ。','どうぞ。','Dōzo.','Here you are.'],'Point at the food in front of you. Ask what this food is.',['この食べ物は何ですか。','このたべものはなんですか。','Kono tabemono wa nan desu ka.','What is this food?'],'Keep the nan: wa nan desu ka.'),
sp('What is it like?',['これはコーラです。','これはコーラです。','Kore wa kōra desu.','This is cola.'],'You have never tried it. Ask what kind of drink it is like (sweet? bitter?).',['どんな飲み物ですか。','どんなのみものですか。','Donna nomimono desu ka.','What is this drink like?'],'Donna = what is it like.'),
sp('Before the first bite',['たこ焼きです。どうぞ。','たこやきです。どうぞ。','Takoyaki desu. Dōzo.','It is takoyaki. Go ahead.'],'Say it looks delicious, then the phrase before eating.',['おいしそうです。いただきます。','おいしそうです。いただきます。','Oishisō desu. Itadakimasu.','It looks delicious. Itadakimasu.'],'Looks = oishisō. Then itadakimasu.'),
sp('Do you like it?',['たこ焼きが好きですか。','たこやきがすきですか。','Takoyaki ga suki desu ka.','Do you like takoyaki?'],'Say yes, you like takoyaki. It is very tasty.',['はい、たこ焼きが好きです。とてもおいしいです。','はい、たこやきがすきです。とてもおいしいです。','Hai, takoyaki ga suki desu. Totemo oishii desu.','Yes, I like takoyaki. It is very tasty.'],'What you like takes ga, not o.'),
sp('Find the restroom',['いらっしゃいませ。','いらっしゃいませ。','Irasshaimase.','Welcome.'],'Ask politely where the restroom is.',['すみません、お手洗いはどちらですか。','すみません、おてあらいはどちらですか。','Sumimasen, o-tearai wa dochira desu ka.','Excuse me, where is the restroom?'],'Sumimasen first. Dochira is the polite doko.'),
st(['友達と新幹線で大阪に行きました。','ともだちとしんかんせんでおおさかにいきました。','Tomodachi to shinkansen de Ōsaka ni ikimashita.','I went to Osaka by shinkansen with a friend.'],[['友達','tomodachi'],['と','to'],['新幹線','shinkansen'],['で','de'],['大阪','Ōsaka'],['に','ni'],['行きました','ikimashita']],[['の','no'],['を','o']],'With whom (to), by what (de), where to (ni), verb last. No means "of", not "with".'),
q('Where did it happen?','You want to tell Risa that you ate takoyaki in Osaka.','Which sentence is right?',[
['大阪にたこ焼きを食べました。 (Ōsaka ni takoyaki o tabemashita.)','Ni is where you go to. Eating happens at a place, so de.'],
['大阪でたこ焼きを食べました。 (Ōsaka de takoyaki o tabemashita.)','De for where something happens, o for what you ate.'],
['大阪でたこ焼きが食べました。 (Ōsaka de takoyaki ga tabemashita.)','Ga would make the takoyaki do the eating.']],1),
sh('Shadow: food in Osaka',['この食べ物は何ですか。とてもおいしいです。','このたべものはなんですか。とてもおいしいです。','Kono tabemono wa nan desu ka. Totemo oishii desu.','What is this food? It is very tasty.'],'Say both in one breath. Tabemono: four short, even beats.'),
sh('Shadow: slowly, please',['すみません、ゆっくりお願いします。','すみません、ゆっくりおねがいします。','Sumimasen, yukkuri onegaishimasu.','Excuse me, slowly please.'],'Yukkuri = slowly. Hold the small pause before kuri. Useful in every class.')
]),

// Class 7 · Dec 29, 2026 · adjectives: the four endings of い-adjectives, ii → yo-, な-adjectives, adjective + noun; the soft no; New Year goodbye.
// Aimed at slips in class: kunatta for kunakatta, kunai for yokunai, kirei heya without na; and at word order and no/ni/to from the answer log.
lesson(39,'Class 7 · Christmas was fun','Your seventh class with Risa (Dec 29). Risa asks how Christmas was, and you learn to say that things were fun, good, or not so good.','Say out loud how three things were: your Christmas, your weekend, the last restaurant you tried. Use tanoshikatta desu, yokatta desu or yokunakatta desu.',[
d('Risa',['クリスマスはどうでしたか。','クリスマスはどうでしたか。','Kurisumasu wa dō deshita ka.','How was Christmas?']),
d('You',['とても楽しかったです。','とてもたのしかったです。','Totemo tanoshikatta desu.','It was a lot of fun.']),
d('Risa',['よかったですね。','よかったですね。','Yokatta desu ne.','That is great.'])],[
w(['楽しい','たのしい','tanoshii','fun, enjoyable'],['difficult','cold','new'],'It ends in a written い, so it is an い-adjective. Tanoshii desu works for "it is fun" and for "I am having fun".'),
w(['いい','いい','ii','good'],['bad','cheap','big'],'Ii desu = it is good. The opposite is warui, bad.'),
g('Four endings for い-adjectives','In English only "is" changes: it is fun, it was fun. In Japanese the describing word itself changes. Take off the last い, then add かった (katta) for was, くない (kunai) for is not, くなかった (kunakatta) for was not. Desu stays at the end to keep it polite. The future is the same as the present.',[['楽しいです。','たのしいです。','Tanoshii desu.','It is fun.'],['楽しかったです。','たのしかったです。','Tanoshikatta desu.','It was fun.'],['楽しくないです。','たのしくないです。','Tanoshikunai desu.','It is not fun.'],['楽しくなかったです。','たのしくなかったです。','Tanoshikunakatta desu.','It was not fun.']],'The party was not fun. What do you say?',['楽しくなかったです (tanoshikunakatta desu)','楽しくなったです (tanoshikunatta desu)','楽しいじゃありませんでした (tanoshii ja arimasen deshita)'],'楽しくなかったです (tanoshikunakatta desu)','An い comes off twice: tanoshii → tanoshikunai → tanoshikunakatta. Keep the ka in the middle. Ja arimasen is for nouns and な-adjectives.'),
sp('How was Christmas?',['クリスマスはどうでしたか。','クリスマスはどうでしたか。','Kurisumasu wa dō deshita ka.','How was Christmas?'],'Say it was a lot of fun.',['とても楽しかったです。','とてもたのしかったです。','Totemo tanoshikatta desu.','It was a lot of fun.'],'Dō = how. The past sits inside the word: tanoshikatta, then desu.'),
g('Ii turns into yo-','Ii is the one odd word. Only "is good" uses ii. Every other ending is built on よ (yo): yokatta = was good, yokunai = is not good, yokunakatta = was not good. Risa says students always slip here and say ikunai.',[['よかったです。','よかったです。','Yokatta desu.','It was good.'],['よくないです。','よくないです。','Yokunai desu.','It is not good.'],['よくなかったです。','よくなかったです。','Yokunakatta desu.','It was not good.']],'How do you say "it is not good"?',['よくないです (yokunai desu)','いくないです (ikunai desu)','くないです (kunai desu)'],'よくないです (yokunai desu)','Kunai is only the ending. It needs the yo- in front: yokunai.'),
s(['クリスマスはとても楽しかったです。','クリスマスはとてもたのしかったです。','Kurisumasu wa totemo tanoshikatta desu.','Christmas was a lot of fun.'],[['クリスマス','kurisumasu'],['は','wa'],['とても','totemo'],['楽しかった','tanoshikatta'],['です','desu']],[['でした','deshita'],['楽しい','tanoshii']],'Never tanoshii deshita: the word carries the past and desu stays as it is. Kurisumasu is just "Christmas" in Japanese sounds, not a haircut (κουρείο).'),
sp('How was the weekend?',['週末はどうでしたか。','しゅうまつはどうでしたか。','Shūmatsu wa dō deshita ka.','How was the weekend?'],'Say the weekend was good.',['週末はよかったです。','しゅうまつはよかったです。','Shūmatsu wa yokatta desu.','The weekend was good.'],'What you talk about + wa comes first, then yokatta desu.'),
w(['暑い','あつい','atsui','hot (weather)'],['cold (weather)','expensive','kind'],'This one is for the weather. Hot to the touch sounds the same, atsui, but has a different kanji: 熱い.'),
w(['寒い','さむい','samui','cold (weather)'],['hot (weather)','bad','small'],'This one is for the weather. Cold to the touch, like a drink, is tsumetai.'),
s(['今日は寒くないです。','きょうはさむくないです。','Kyō wa samukunai desu.','It is not cold today.'],[['今日','kyō'],['は','wa'],['寒くない','samukunai'],['です','desu']],[['じゃありません','ja arimasen'],['寒い','samui']],'Samui → samukunai. Ja arimasen goes with nouns and な-adjectives, not with samui.'),
q('The new restaurant','Yesterday you tried a new restaurant. It was not good. Today Risa asks: レストランはどうでしたか (resutoran wa dō deshita ka, how was the restaurant?).','What do you say?',[
['よくないです。 (Yokunai desu.)','This says it is not good now. Yesterday needs the past.'],
['よくなったです。 (Yokunatta desu.)','One ka is missing. Yoku natta means "got better", almost the opposite.'],
['よくなかったです。 (Yokunakatta desu.)','Ii becomes yo-, then kunakatta: it was not good.']],2),
sp('Is Greece cold?',['ギリシャは寒いですか。','ギリシャはさむいですか。','Girisha wa samui desu ka.','Is Greece cold?'],'You are talking about summer in Greece. Say: it is not cold. It is hot.',['寒くないです。暑いです。','さむくないです。あついです。','Samukunai desu. Atsui desu.','It is not cold. It is hot.'],'Samui → samukunai. Then the plain form: atsui desu.')
]),

lesson(40,'Class 7 · A new book, a clean room','Still in class 7. You put describing words in front of things, meet the な-adjectives, and say goodbye for the year.','Risa\'s homework: tell Risa about Greece or America with describing words. Say two sentences with an い-adjective and two with a な-adjective out loud.',[
d('Risa',['それは何ですか。','それはなんですか。','Sore wa nan desu ka.','What is that?']),
d('You',['これは新しい本です。','これはあたらしいほんです。','Kore wa atarashii hon desu.','This is a new book.']),
d('Risa',['素敵ですね。','すてきですね。','Suteki desu ne.','That is lovely.']),
d('You',['良いお年を。','よいおとしを。','Yoi otoshi o.','Have a good New Year.'])],[
w(['新しい','あたらしい','atarashii','new'],['old','small','bad'],'An い-adjective. The opposite is furui, old (for things, not people).'),
w(['高い','たかい','takai','expensive; high, tall'],['cheap; easy','low, short','long'],'One word, two meanings: a takai phone is expensive, a takai mountain is high. Cheap is yasui, low is hikui.'),
s(['新しい本は高かったです。','あたらしいほんはたかかったです。','Atarashii hon wa takakatta desu.','The new book was expensive.'],[['新しい','atarashii'],['本','hon'],['は','wa'],['高かった','takakatta'],['です','desu']],[['の','no'],['でした','deshita']],'An い-adjective goes straight before the noun, with nothing in between: atarashii hon. Past: takai → takakatta.'),
sp('What is that?',['それは何ですか。','それはなんですか。','Sore wa nan desu ka.','What is that?'],'Say it is a new book. It was expensive.',['新しい本です。高かったです。','あたらしいほんです。たかかったです。','Atarashii hon desu. Takakatta desu.','It is a new book. It was expensive.'],'Atarashii + hon, then takakatta with the past inside the word.'),
w(['素敵','すてき','suteki','wonderful, lovely'],['boring','noisy','difficult'],'A な-adjective. Good for a room, a present or an idea.'),
g('な-adjectives work like nouns','This family is easier: the word never changes, only desu does, the same as with Girisha-jin desu. Suteki desu, suteki deshita, suteki ja arimasen, suteki ja arimasen deshita. Right before a noun, add な (na): suteki na heya. Watch out for きれい (kirei): it sounds like an い-adjective, but it belongs here.',[['素敵でした。','すてきでした。','Suteki deshita.','It was wonderful.'],['素敵じゃありません。','すてきじゃありません。','Suteki ja arimasen.','It is not wonderful.'],['きれいな部屋です。','きれいなへやです。','Kirei na heya desu.','It is a clean room.']],'The room was clean. What do you say?',['きれいでした (kirei deshita)','きれかったです (kirekatta desu)','きれいなでした (kirei na deshita)'],'きれいでした (kirei deshita)','Kirei is a な-adjective, so only desu changes. Na appears only right before a noun.'),
s(['友達の部屋はとても素敵でした。','ともだちのへやはとてもすてきでした。','Tomodachi no heya wa totemo suteki deshita.','My friend\'s room was really wonderful.'],[['友達','tomodachi'],['の','no'],['部屋','heya'],['は','wa'],['とても','totemo'],['素敵','suteki'],['でした','deshita']],[['に','ni'],['と','to']],'Whose room? No joins the two: tomodachi no heya. To is "with" and ni is "to" a place. The describing word and deshita come last.'),
sp('How is the room?',['部屋はどうですか。','へやはどうですか。','Heya wa dō desu ka.','How is the room?'],'You open the door of your hotel room in Tokyo. Say it is a clean room. It is wonderful.',['きれいな部屋です。素敵です。','きれいなへやです。すてきです。','Kirei na heya desu. Suteki desu.','It is a clean room. It is wonderful.'],'Kirei na heya: keep the na before the noun.'),
c('Chotto... the soft no','Class 7','Risa explained how people often say no without saying it. If a friend asks you out and you are busy, you can say すみません、ちょっと… (sumimasen, chotto..., word for word "sorry, a little...") and let the sentence trail off. Your friend understands that you cannot come. A flat 行きません (ikimasen, I will not go) sounds too direct.','A friend invites you out on Saturday and you cannot go. What is the soft way to say it?',['すみません、土曜日はちょっと… (Sumimasen, doyōbi wa chotto...)','行きません。 (Ikimasen.)','土曜日はよくなかったです。 (Doyōbi wa yokunakatta desu.)'],'すみません、土曜日はちょっと… (Sumimasen, doyōbi wa chotto...)','You leave the reason out, and the other person fills in the no.'),
w(['どういたしまして','どういたしまして','dō itashimashite','you\'re welcome'],['thank you','excuse me','see you next year'],'The answer to arigatō gozaimasu. To thank someone back instead, say kochira koso, arigatō gozaimasu.'),
q('The last class of the year','It is December 29. Class is over, and you will not see Risa again before January.','How do you say goodbye?',[
['明けましておめでとうございます。 (Akemashite omedetō gozaimasu.)','This is "Happy New Year", but you say it only from January 1.'],
['良いお年を。 (Yoi otoshi o.)','Have a good New Year. You say it before the year ends. Yoi is ii with the yo- again.'],
['いただきます。 (Itadakimasu.)','You say this before eating.']],1),
sp('Thank you!',['ありがとうございます。','ありがとうございます。','Arigatō gozaimasu.','Thank you very much.'],'It is the end of December. Say you\'re welcome, then wish Risa a good New Year.',['どういたしまして。良いお年を。','どういたしまして。よいおとしを。','Dō itashimashite. Yoi otoshi o.','You\'re welcome. Have a good New Year.'],'Yoi = good, otoshi = year.')
]),

// Review exams · Dec 17, 2026 · revision of everything from classes 1–5, question-first (no new material).
lesson(16,'Exam · Classes 1 and 2','Revision exam. Risa checks what you remember from your first two classes: introductions, your birthday, verb endings and particles.','Without looking: introduce yourself in three sentences, then say ikimasu, ikimashita, ikimasen, ikimasen deshita.',[
d('Risa',['テストです。がんばって！','テストです。がんばって！','Tesuto desu. Ganbatte!','It\'s a test. Good luck!']),
d('You',['はい、がんばります。','はい、がんばります。','Hai, ganbarimasu.','Yes, I\'ll do my best.'])],[
q('Who are you?','Risa asks you to introduce yourself in one short sentence.','Which is correct?',[
['私はイオンです。 (Watashi wa Ion desu.)','Topic + wa + name + desu, with desu last.'],
['です私はイオン。 (Desu watashi wa Ion.)','Desu goes at the end, never at the start.'],
['イオン私はです。 (Ion watashi wa desu.)','The topic with wa comes first: watashi wa, then Ion.']],0),
q('Ending the introduction','You have said your name and that you are Greek. Now you close your introduction.','What do you add?',[
['さようなら。 (Sayōnara.)','That is a goodbye, not the end of an introduction.'],
['どうぞよろしくお願いします。 (Dōzo yoroshiku onegaishimasu.)','The standard close: please treat me kindly.'],
['いただきます。 (Itadakimasu.)','Said before eating, not when meeting people.']],1),
s(['誕生日は十二月三十日です。','たんじょうびはじゅうにがつさんじゅうにちです。','Tanjōbi wa jūni-gatsu sanjū-nichi desu.','My birthday is December 30th.'],[['誕生日','tanjōbi'],['は','wa'],['十二月','jūni-gatsu'],['三十日','sanjū-nichi'],['です','desu']],[['三日','mikka']],'Month before day, desu at the end.'),
w(['ギリシャ人','ギリシャじん','Girisha-jin','a Greek person'],['Greece','the Greek language','a Japanese person'],'Country + jin = a person from there. Girisha = Greece, Girisha-jin = a Greek.'),
q('Not Japanese','Someone in Tokyo asks if you are Japanese.','How do you say you are not?',[
['日本人です。 (Nihon-jin desu.)','This says you are Japanese.'],
['日本人じゃありません。 (Nihon-jin ja arimasen.)','Ja arimasen is the polite "am not".'],
['日本人でした。 (Nihon-jin deshita.)','Deshita is the past: "was Japanese".']],1),
q('Four endings: past','Risa asks what you did on Sunday. You went to church.','Which ending?',[
['教会に行きます。 (Kyōkai ni ikimasu.)','-masu is now or future.'],
['教会に行きませんでした。 (Kyōkai ni ikimasen deshita.)','This says you did not go.'],
['教会に行きました。 (Kyōkai ni ikimashita.)','-mashita = did: I went.']],2),
q('Four endings: did not','Risa asks: 昨日、働きましたか (kinō, hatarakimashita ka — did you work yesterday?). You did not.','What do you answer?',[
['いいえ、働きませんでした。 (Iie, hatarakimasen deshita.)','-masen deshita = did not.'],
['いいえ、働きません。 (Iie, hatarakimasen.)','-masen is "do not / will not", not the past.'],
['はい、働きました。 (Hai, hatarakimashita.)','This says you did work.']],0),
s(['それからバーベキューをしました。','それからバーベキューをしました。','Sore kara bābekyū o shimashita.','After that, we had a barbecue.'],[['それから','sore kara'],['バーベキュー','bābekyū'],['を','o'],['しました','shimashita']],[['に','ni']],'Sore kara links events; を marks what you did.'),
q('Where are you from?','At a café, someone asks where you come from.','Which is right?',[
['ギリシャを来ました。 (Girisha o kimashita.)','を marks an object, not a starting point.'],
['ギリシャから来ました。 (Girisha kara kimashita.)','Kara = from.'],
['ギリシャに来ました。 (Girisha ni kimashita.)','Ni marks where you arrive, so this says you came to Greece.']],1),
q('The restroom','You need the restroom in a restaurant in Kyoto.','Fill in: お手洗い＿どこですか (o-tearai __ doko desu ka).',[
['を (o)','を marks the object of a verb; there is no action verb here.'],
['は (wa)','The restroom is the topic, so は; ka makes it a question.'],
['の (no)','の joins two nouns; doko desu ka needs a topic.']],1),
w(['先生','せんせい','sensei','teacher (also a title)'],['student','classmate','doctor\'s patient'],'Risa-sensei. Also used for doctors.'),
q('San for whom?','A staff member asks your name at a hotel desk.','How do you answer?',[
['イオンさんです。 (Ion-san desu.)','Never put san on your own name.'],
['イオンです。 (Ion desu.)','Your name plus desu: polite and correct.'],
['イオン様です。 (Ion-sama desu.)','Sama is even more respectful, and also only for others.']],1)
]),

lesson(17,'Exam · Classes 3 and 4','Revision exam. Questions with nan desu ka, counting people and ages, time words, の and も, weekends and likes.','Without looking: count people from hitori to go-nin, say your age, then say one sentence each about yesterday, today and tomorrow.',[
d('Risa',['お名前は何ですか。','おなまえはなんですか。','O-namae wa nan desu ka.','What is your name?']),
d('You',['イオンです。','イオンです。','Ion desu.','I\'m Ion.'])],[
q('Swap one word','Risa asks: お仕事は何ですか (o-shigoto wa nan desu ka — what is your job?). Imagine you are a student.','What do you answer?',[
['学生です。 (Gakusei desu.)','Swap nan for the answer: gakusei desu.'],
['学生さんです。 (Gakusei-san desu.)','San is never used about yourself.'],
['何学生ですか。 (Nan gakusei desu ka.)','This is a question, not an answer.']],0),
w(['昨日','きのう','kinō','yesterday'],['today','tomorrow','last weekend'],'Kinō takes the past -mashita.'),
q('Time picks the ending','You plan to go to church tomorrow.','Complete: 明日、教会に＿ (ashita, kyōkai ni __).',[
['行きました (ikimashita)','Tomorrow has not happened: not the past.'],
['行きます (ikimasu)','Ashita is ahead, so -masu.'],
['行きませんでした (ikimasen deshita)','This is "did not go".']],1),
q('Two of you','A waiter asks how many are in your group. It is you and one friend.','How many people?',[
['ふたり (futari)','Two people is the special word futari.'],
['ひとり (hitori)','Hitori is one person.'],
['ににん (ni-nin)','The regular pattern breaks for two: futari, not ni-nin.']],0),
q('People or things?','You want to say "There is a cat."','Which verb?',[
['猫があります。 (Neko ga arimasu.)','Arimasu is for things, not animals.'],
['猫がいます。 (Neko ga imasu.)','Imasu for people and animals.'],
['猫をします。 (Neko o shimasu.)','"I do a cat" makes no sense.']],1),
s(['友達が二人います。','ともだちがふたりいます。','Tomodachi ga futari imasu.','I have two friends (here).'],[['友達','tomodachi'],['が','ga'],['二人','futari'],['います','imasu']],[['あります','arimasu']],'People take imasu, and the count goes right before the verb.'),
q('Your age','Risa asks how old you are. You are 28.','Which reading is right?',[
['にじゅうはちさい (nijū-hachi-sai)','Eight changes before sai: hassai.'],
['にじゅうはっさい (nijū-has-sai)','8 + sai becomes hassai.'],
['にじゅうはちにん (nijū-hachi-nin)','Nin counts people, not years.']],1),
q('Twenty','A friend in Tokyo says her sister just turned 20.','What is the special word for "20 years old"?',[
['はたち (hatachi)','Hatachi = 20 years old, the age of adulthood celebrations.'],
['にじゅうにち (nijū-nichi)','That is the 20th day of a month.'],
['にじゅうにん (nijū-nin)','That is 20 people.']],0),
s(['ジョブマシーンの社員です。','ジョブマシーンのしゃいんです。','Jobu Mashīn no shain desu.','I work for Job Machine.'],[['ジョブマシーン','Jobu Mashīn'],['の','no'],['社員','shain'],['です','desu']],[['も','mo']],'Company, の, then your role.'),
q('Me neither','A classmate says: 週末は働きません (shūmatsu wa hatarakimasen — I don\'t work on weekends). You don\'t either.','What do you say?',[
['私も働きます。 (Watashi mo hatarakimasu.)','This says you do work: the opposite.'],
['私の働きません。 (Watashi no hatarakimasen.)','の joins nouns; it cannot go before a verb.'],
['私も働きません。 (Watashi mo hatarakimasen.)','Mo + the same negative = me neither.']],2),
q('What you like','You want to say you like games.','Fill in: ゲーム＿好きです (gēmu __ suki desu).',[
['が (ga)','Suki takes が.'],
['を (o)','Suki is not an action verb, so not を.'],
['で (de)','で marks a place where something happens.']],0),
q('Last weekend','On Monday, a coworker asks: 先週末は何をしましたか (senshūmatsu wa nani o shimashita ka). You played games with a friend.','What do you say?',[
['友達とゲームをしました。 (Tomodachi to gēmu o shimashita.)','Last weekend is over: -mashita, and と = with.'],
['友達とゲームをします。 (Tomodachi to gēmu o shimasu.)','-masu talks about the future.'],
['友達のゲームをしました。 (Tomodachi no gēmu o shimashita.)','の makes it "my friend\'s game", not "with a friend".']],0)
]),

lesson(18,'Exam · Class 5','Revision exam. The year-end holidays, で / に / と, the three scripts, Japanese history, festivals and fish.','Without looking: say what you will do on the 31st and where, then name the three scripts and what each one writes.',[
d('Risa',['年末年始は何をしますか。','ねんまつねんしはなにをしますか。','Nenmatsu nenshi wa nani o shimasu ka.','What are you doing over the holidays?']),
d('You',['家族に会います。','かぞくにあいます。','Kazoku ni aimasu.','I\'m seeing my family.'])],[
w(['年末年始','ねんまつねんし','nenmatsu nenshi','the year-end and New Year holidays'],['summer vacation','Golden Week','a birthday'],'年 year + 末 end + 年 + 始 beginning: about Dec 29 to Jan 3.'),
q('Meet or watch?','You will see your friends in Athens on Saturday.','Which verb?',[
['友達を見ます。 (Tomodachi o mimasu.)','Mimasu is for looking at things, like films.'],
['友達に会います。 (Tomodachi ni aimasu.)','Aimasu for meeting people; the person takes に.'],
['友達で会います。 (Tomodachi de aimasu.)','で marks a place, not a person.']],1),
q('Time particle','You want to say "on the 31st".','Fill in: 三十一日＿家族に会います (sanjūichi-nichi __ kazoku ni aimasu).',[
['で (de)','で is for where an action happens.'],
['と (to)','と means with.'],
['に (ni)','A point in time takes に.']],2),
s(['うちで家族と過ごします。','うちでかぞくとすごします。','Uchi de kazoku to sugoshimasu.','I spend time with my family at home.'],[['うち','uchi'],['で','de'],['家族','kazoku'],['と','to'],['過ごします','sugoshimasu']],[['に','ni']],'Where (で), with whom (と), verb last.'),
q('Which script?','You see three words on a menu: 抹茶 (matcha), おにぎり (onigiri), コーヒー (kōhī).','Which is a loanword from a foreign language?',[
['コーヒー (kōhī)','Katakana marks loanwords: coffee.'],
['おにぎり (onigiri)','Hiragana: a native Japanese word.'],
['抹茶 (matcha)','Kanji: a long-established Japanese word.']],0),
q('Where kana came from','A friend asks where hiragana and katakana came from.','What is the usual answer historians give?',[
['From the Ryukyuan languages of Okinawa','Ryukyuan is related to Japanese, but kana did not come from it.'],
['From simplified kanji, around the 9th century','Katakana from pieces of kanji, hiragana from cursive kanji.'],
['They were made for English words after Perry arrived','Kana are about a thousand years older than Perry.']],1),
q('Language family','Someone claims Japanese is a dialect of Chinese.','What is true?',[
['Japanese and Chinese are the same family.','Japanese borrowed kanji and many words, but the languages are not related.'],
['Japanese has no relatives at all.','It does have relatives: the Ryukyuan languages.'],
['Japanese\'s only proven relatives are the Ryukyuan languages of Okinawa.','Together they form the Japonic family.']],2),
q('The black ships','In Shimoda in May you see a Black Ship Festival (黒船祭り, kurofune matsuri).','What does it remember?',[
['Commodore Perry\'s US warships, which arrived in 1853 and opened Japan to trade','Kurofune = black ships; the 1854 treaty opened Shimoda.'],
['A Chinese fleet that brought kanji to Japan','Kanji came gradually, through Korea, many centuries earlier.'],
['Samurai warships under Oda Nobunaga','Nobunaga lived in the 1500s and is not linked to the black ships.']],0),
q('Emoji','A friend says "emoji" comes from the English word "emotion".','What do you tell them?',[
['Right, it is English.','The resemblance is a coincidence.'],
['It is Japanese: 絵 (e, picture) + 文字 (moji, character).','Shigetaka Kurita made the first set for Japanese phones in 1999.'],
['It is Greek.','Not this time.']],1),
q('Walking the coast','Risa mentions Inō Tadataka.','What is he famous for?',[
['Uniting Japan as a samurai lord','That was Oda Nobunaga.'],
['Inventing katakana','Katakana grew out of monks\' shorthand centuries earlier.'],
['Walking Japan\'s coasts from age 55 to make the first accurate map','He counted steps and read the stars for about 17 years.']],2),
q('Carp in the sky','On May 5 you see carp-shaped streamers over houses.','Which day is it, and why carp?',[
['Children\'s Day; in a legend a carp swims up a waterfall and becomes a dragon','Koinobori wish children strength.'],
['Hinamatsuri; carp bring good marriages','Hinamatsuri is March 3 and uses dolls.'],
['New Year; carp is the New Year dish','The streamers belong to May 5.']],0),
q('Ordering sardines','At a sushi counter you want sardines.','What do you say?',[
['さばをお願いします。 (Saba o onegaishimasu.)','Saba is mackerel.'],
['さけをお願いします。 (Sake o onegaishimasu.)','Sake is salmon.'],
['いわしをお願いします。 (Iwashi o onegaishimasu.)','Iwashi = sardine.']],2)
]),

// Levelled exams · Dec 20, 2026 · classes 1–5 again, getting harder each level (no new material).
// Level 1 recall and matching · Level 2 particles and endings, asked before any hint ·
// Level 3 reading without romaji and spotting mistakes · Level 4 near-identical answers, several rules at once.
lesson(19,'Exam · Level 1: Warm-up','Levelled exam, level 1 of 4. Everything from classes 1 to 5, mixed together. Matching and recall to warm up.','Without looking: say the four question words (nani, doko, itsu, dare), then kinō, kyō, ashita, and your birthday.',[
d('Risa',['もう一度テストです。','もういちどテストです。','Mō ichido tesuto desu.','Another test.']),
d('You',['はい、がんばります。','はい、がんばります。','Hai, ganbarimasu.','Yes, I\'ll do my best.'])],[
q('The right phrase','Risa introduces you to her friend. You are meeting him for the first time.','What do you say first?',[
['またね。 (Mata ne.)','That is "see you soon", a goodbye.'],
['はじめまして。 (Hajimemashite.)','Said at a first meeting: nice to meet you.'],
['そうですか。 (Sō desu ka.)','"Oh, I see": a reaction, not a greeting.']],1),
wt(['いつ','いつ','itsu','when'],['where','who','what'],'Itsu = when. Doko = where, dare = who, nani = what.'),
wt(['先週末','せんしゅうまつ','senshūmatsu','last weekend'],['this weekend','yesterday','tomorrow'],'先 (sen, previous) + 週末 (shūmatsu, weekend). This weekend is konshūmatsu.'),
q('Your birthday','A new coworker asks: お誕生日はいつですか (o-tanjōbi wa itsu desu ka — when is your birthday?).','Which answer is right?',[
['十二月三十日です。 (Jūni-gatsu sanjū-nichi desu.)','Month, then day (nichi), then desu.'],
['三十日十二月です。 (Sanjū-nichi jūni-gatsu desu.)','The month comes before the day.'],
['十二月三十人です。 (Jūni-gatsu sanjū-nin desu.)','Nin counts people: "December, thirty people".']],0),
q('Tomorrow\'s plan','Risa asks what you are doing tomorrow. You have work.','Which sentence fits?',[
['明日、働きました。 (Ashita, hatarakimashita.)','-mashita is the past; tomorrow has not happened yet.'],
['明日、働きます。 (Ashita, hatarakimasu.)','Ashita is ahead, so -masu.'],
['明日、働きませんでした。 (Ashita, hatarakimasen deshita.)','This is "did not work", in the past.']],1),
s(['昨日、友達と教会に行きました。','きのう、ともだちときょうかいにいきました。','Kinō, tomodachi to kyōkai ni ikimashita.','Yesterday I went to church with a friend.'],[['昨日','kinō'],['友達','tomodachi'],['と','to'],['教会','kyōkai'],['に','ni'],['行きました','ikimashita']],[['行きます','ikimasu']],'When, with whom (と), where to (に), and the past verb last.'),
q('A table for three','At a restaurant in Osaka the waiter asks how many you are. You are three people.','What do you say?',[
['三つです。 (Mittsu desu.)','Mittsu counts things, not people.'],
['三歳です。 (San-sai desu.)','That is an age: "three years old".'],
['三人です。 (San-nin desu.)','People take nin: san-nin.']],2),
q('At a bookshop','In a bookshop in Tokyo you want to ask if they have Japanese-language books.','What do you ask?',[
['日本語の本がありますか。 (Nihongo no hon ga arimasu ka.)','Nihongo no hon = a Japanese book; books are things, so arimasu.'],
['日本語の本がいますか。 (Nihongo no hon ga imasu ka.)','Imasu is for people and animals.'],
['本の日本語がありますか。 (Hon no nihongo ga arimasu ka.)','Flipped: "the book\'s Japanese".']],0),
q('Your name on a form','A form in Japan shows your name written as イオン (Ion).','Which script is that?',[
['Hiragana','Hiragana is the rounded script for native words and grammar.'],
['Katakana','Foreign names go in katakana.'],
['Kanji','Kanji are the characters that came from China.']],1),
q('Girls\' Day','A friend asks when Hinamatsuri, the doll festival, is.','Which date?',[
['三月三日 (sangatsu mikka)','March 3: the doll festival for girls.'],
['五月五日 (gogatsu itsuka)','May 5 is Children\'s Day, with carp streamers.'],
['十二月三十一日 (jūni-gatsu sanjūichi-nichi)','Dec 31 is New Year\'s Eve.']],0),
q('How are you?','Risa starts class: お元気ですか (o-genki desu ka — how are you?).','What do you answer?',[
['元気さんです。 (Genki-san desu.)','San is a title for people, not for how you feel.'],
['はい、元気ですか。 (Hai, genki desu ka.)','Ka turns your answer back into a question.'],
['はい、元気です。 (Hai, genki desu.)','Yes, I am well.']],2)
]),

lesson(20,'Exam · Level 2: Particles and endings','Levelled exam, level 2 of 4. The small words and the verb endings. This time sentence builds come first, with no hint card before them.','Without looking: say one sentence each with に, で, と, から and も. Then say aimasu in all four endings.',[
d('Risa',['今日は助詞のテストです。','きょうはじょしのテストです。','Kyō wa joshi no tesuto desu.','Today is a particle test.']),
d('You',['はい、がんばります。','はい、がんばります。','Hai, ganbarimasu.','Yes, I\'ll do my best.'])],[
q('Imasu or arimasu?','You describe your flat: there is a cat, a book, and a friend staying with you.','Which has the right verbs?',[
['猫と本があります。友達がいます。 (Neko to hon ga arimasu. Tomodachi ga imasu.)','A cat is alive, so it takes imasu, not arimasu.'],
['猫と友達がいます。本があります。 (Neko to tomodachi ga imasu. Hon ga arimasu.)','Cat and friend are alive: imasu. The book is a thing: arimasu.'],
['猫がいます。本と友達があります。 (Neko ga imasu. Hon to tomodachi ga arimasu.)','A friend is a person, so imasu.']],1),
q('Past or future?','Today is Friday, Dec 20.','Which sentence is correct?',[
['先週末、教会に行きます。 (Senshūmatsu, kyōkai ni ikimasu.)','Last weekend is over, so it needs -mashita.'],
['三十一日に家族に会いました。 (Sanjūichi-nichi ni kazoku ni aimashita.)','On Dec 20 the 31st is still ahead, so it needs -masu.'],
['昨日、友達に会いました。 (Kinō, tomodachi ni aimashita.)','Yesterday is over: -mashita.']],2),
q('Two particles at once','You met a friend in Tokyo last weekend.','Fill in: 東京＿友達＿会いました (Tōkyō __ tomodachi __ aimashita).',[
['で … に (de … ni)','で for where it happened, に for the person you meet.'],
['に … を (ni … o)','Aimasu does not take を for the person.'],
['を … で (o … de)','を marks an object and で a place; here they are swapped and wrong.']],0),
q('From and to','You tell someone you came to Japan from Greece.','Fill in: ギリシャ＿日本＿来ました (Girisha __ Nihon __ kimashita).',[
['に … から (ni … kara)','Swapped: this says you came from Japan to Greece.'],
['から … に (kara … ni)','Kara = from, ni = to.'],
['を … で (o … de)','Neither marks a starting point or a destination.']],1),
q('Me too, with suki','Risa says: 私は魚が好きです (watashi wa sakana ga suki desu — I like fish). You do too.','What do you say?',[
['私の魚が好きです。 (Watashi no sakana ga suki desu.)','の makes it "I like my fish".'],
['私も魚を好きです。 (Watashi mo sakana o suki desu.)','The も is right, but suki takes が, not を.'],
['私も魚が好きです。 (Watashi mo sakana ga suki desu.)','も replaces は for "me too", and suki keeps が.']],2),
q('Particle plus mo','Your friend is going to Kyoto. You are going to Tokyo as well.','How do you say "I am going to Tokyo too"?',[
['東京にも行きます。 (Tōkyō ni mo ikimasu.)','に stays, and も comes after it: ni mo.'],
['東京もに行きます。 (Tōkyō mo ni ikimasu.)','The order is reversed: the particle comes first, then も.'],
['東京をも行きます。 (Tōkyō o mo ikimasu.)','You go to a place with に, not を.']],0),
st(['年末年始は誰と過ごしましたか。','ねんまつねんしはだれとすごしましたか。','Nenmatsu nenshi wa dare to sugoshimashita ka.','Who did you spend the year-end holidays with?'],[['年末年始','nenmatsu nenshi'],['は','wa'],['誰','dare'],['と','to'],['過ごしました','sugoshimashita'],['か','ka']],[['に','ni'],['過ごします','sugoshimasu']],'Dare to = with whom. The holidays are over, so -mashita.'),
st(['私も学生じゃありません。','わたしもがくせいじゃありません。','Watashi mo gakusei ja arimasen.','I am not a student either.'],[['私','watashi'],['も','mo'],['学生','gakusei'],['じゃありません','ja arimasen']],[['は','wa'],['です','desu']],'Mo with a negative = "not ... either". The negative of desu is ja arimasen.'),
q('You did too','A coworker says: 先週末、バーベキューをしました (senshūmatsu, bābekyū o shimashita — I had a barbecue last weekend). So did you.','What do you say?',[
['私もしました。 (Watashi mo shimashita.)','Mo + the same past ending: I did too.'],
['私もします。 (Watashi mo shimasu.)','-masu is now or future, not last weekend.'],
['私もしませんでした。 (Watashi mo shimasen deshita.)','This means "I didn\'t either".']],0),
q('Whose teacher?','You want to say "my friend\'s teacher".','Which is right?',[
['先生の友達 (sensei no tomodachi)','Flipped: this is "the teacher\'s friend".'],
['友達の先生 (tomodachi no sensei)','Owner first, then の, then the teacher.'],
['友達も先生 (tomodachi mo sensei)','も means "also", not "of".']],1),
q('With Risa','You will go to church with Risa on Sunday.','Which sentence says that?',[
['リサさんに教会と行きます。 (Risa-san ni kyōkai to ikimasu.)','The particles are swapped: "to Risa, with the church".'],
['リサさんの教会に行きます。 (Risa-san no kyōkai ni ikimasu.)','This says you are going to Risa\'s church, not with her.'],
['リサさんと教会に行きます。 (Risa-san to kyōkai ni ikimasu.)','と for with whom, に for where to.']],2),
q('Asking about likes','You want to ask a new friend if they like fish.','What do you ask?',[
['魚が好きですか。 (Sakana ga suki desu ka.)','Suki takes が, and ka makes it a question.'],
['魚を好きですか。 (Sakana o suki desu ka.)','Suki takes が, not を.'],
['魚が好きです。 (Sakana ga suki desu.)','Without ka this is a statement: "I like fish".']],0)
]),

lesson(21,'Exam · Level 3: Messages and mistakes','Levelled exam, level 3 of 4. Understand short messages, find the mistake in a sentence, and build longer sentences.','Say these out loud: Kinō, tomodachi to gēmu o shimashita. Konshūmatsu, ryōshin no uchi ni ikimasu.',[
d('Risa',['まちがいをさがしてください。','まちがいをさがしてください。','Machigai o sagashite kudasai.','Please find the mistakes.']),
d('You',['はい、がんばります。','はい、がんばります。','Hai, ganbarimasu.','Yes, I\'ll do my best.'])],[
wt(['両親','りょうしん','ryōshin','parents'],['family','friends','teacher'],'両 (ryō, both) + 親 (shin, parent). Family is 家族 (kazoku).'),
q('Read the counter','You see 四人 (four people) on a restaurant waiting list.','How is it read?',[
['よんにん (yon-nin)','Yon-nin: wrong. Four people has a special reading.'],
['しにん (shi-nin)','Shi-nin: wrong, and best avoided: shi can sound like "death".'],
['よにん (yo-nin)','Yo-nin: four people.']],2),
q('What do you do?','At a meetup, someone asks: おしごとは なんですか (o-shigoto wa nan desu ka — what is your job?). You work at Job Machine.','Which answer is right?',[
['ジョブマシーンの しゃいんです。 (Jobu Mashīn no shain desu.)','Jobu Mashīn no shain desu: company, の, then shain.'],
['ジョブマシーンの せいとです。 (Jobu Mashīn no seito desu.)','Jobu Mashīn no seito desu: seito is a school pupil.'],
['しゃいんの ジョブマシーンです。 (Shain no Jobu Mashīn desu.)','Shain no Jobu Mashīn desu: flipped, "the employees\' Job Machine".']],0),
q('Find the mistake','Three sentences about what someone has.','Which one has a mistake?',[
['ねこが います。 (Neko ga imasu.)','Neko ga imasu: a cat is alive, so imasu. Correct.'],
['ほんが あります。 (Hon ga arimasu.)','Hon ga arimasu: a book is a thing, so arimasu. Correct.'],
['こどもが さんにん あります。 (Kodomo ga san-nin arimasu.)','Kodomo ga san-nin arimasu: wrong. Children are people, so it should be imasu.']],2),
q('Find the wrong reading','Three ways to count people.','Which one is wrong?',[
['さんにん (san-nin)','San-nin: three people. Correct.'],
['よにん (yo-nin)','Yo-nin: four people. Correct.'],
['ににん (ni-nin)','Ni-nin: wrong. Two people is ふたり (futari).']],2),
q('A message from a friend','Your friend texts: きのう、ともだちと とうきょうで ゲームを しました。 (Kinō, tomodachi to Tōkyō de gēmu o shimashita.)','What did they do?',[
['Yesterday they played games with a friend in Tokyo.','Kinō, tomodachi to Tōkyō de gēmu o shimashita: と = with, で = where, -mashita = past.'],
['Tomorrow they will play games with a friend in Tokyo.','Kinō is yesterday, and -mashita is the past.'],
['Yesterday they played their friend\'s game at home.','Tomodachi to is "with a friend"; "a friend\'s" would be tomodachi no. で marks Tokyo.']],0),
q('Weekend plans','A coworker writes: こんしゅうまつ、りょうしんの うちに いきます。 (Konshūmatsu, ryōshin no uchi ni ikimasu.)','What are they doing?',[
['Last weekend they went to their parents\' house.','Konshūmatsu is this weekend, and ikimasu is not past.'],
['This weekend their parents are coming to their house.','The writer is the one going: ryōshin no uchi ni ikimasu.'],
['This weekend they are going to their parents\' house.','Konshūmatsu, ryōshin no uchi ni ikimasu.']],2),
st(['三十一日に両親のうちで家族と過ごします。','さんじゅういちにちにりょうしんのうちでかぞくとすごします。','Sanjūichi-nichi ni ryōshin no uchi de kazoku to sugoshimasu.','On the 31st I will spend time with my family at my parents\' house.'],[['三十一日に','sanjūichi-nichi ni'],['両親の','ryōshin no'],['うちで','uchi de'],['家族と','kazoku to'],['過ごします','sugoshimasu']],[['家族に','kazoku ni'],['うちを','uchi o']],'Each chunk carries its particle: when (に), whose (の), where (で), with whom (と), verb last.'),
st(['リサさんは子供が何人いますか。','リサさんはこどもがなんにんいますか。','Risa-san wa kodomo ga nan-nin imasu ka.','Risa, how many children do you have?'],[['リサさん','Risa-san'],['は','wa'],['子供','kodomo'],['が','ga'],['何人','nan-nin'],['います','imasu'],['か','ka']],[['あります','arimasu'],['何歳','nan-sai']],'Children are people: nan-nin and imasu. Nan-sai would ask an age.'),
q('At the hotel','You need the restroom and ask the hotel staff.','Which question fits?',[
['トイレ、どこ？ (Toire, doko?)','Toire, doko?: fine with a close friend, too casual with staff.'],
['おてあらいは どこですか。 (O-tearai wa doko desu ka.)','O-tearai wa doko desu ka: the polite question.'],
['おてあらいを どこですか。 (O-tearai o doko desu ka.)','O-tearai o doko desu ka: を needs an action verb.']],1),
q('Where kana came from','A friend asks you where the two kana scripts came from.','Which is the usual account?',[
['Hiragana grew from cursive kanji, katakana from pieces of kanji.','Both are shortened kanji from around the 9th century.'],
['Katakana grew from cursive kanji, hiragana from pieces of kanji.','Swapped: monks took pieces of kanji for katakana.'],
['Both were made in the 1850s to write English words.','Kana are about a thousand years older than Perry.']],0),
q('Two kinds of sake','On a menu in Tokyo you see さけ (sake) twice, written with two different kanji.','What two things can sake mean?',[
['Mackerel and sardine','Those are saba and iwashi.'],
['Salmon and rice wine','鮭 (sake) is salmon and 酒 (sake) is rice wine: same sound, different kanji.'],
['Fish and rice','Fish is sakana.']],1)
]),

lesson(22,'Exam · Level 4: Final challenge','Levelled exam, level 4 of 4. The wrong answers differ from the right one by a single word, and many questions need several rules at once.','Without looking: introduce yourself in four sentences (name, Greek, Job Machine, yoroshiku), then say what you did last weekend and what you will do on the 31st.',[
d('Risa',['最後のテストです。','さいごのテストです。','Saigo no tesuto desu.','This is the last test.']),
d('You',['がんばります！','がんばります！','Ganbarimasu!','I\'ll do my best!'])],[
q('Me too, or that too?','Risa says: 私は鯖が好きです (watashi wa saba ga suki desu — I like mackerel). You like mackerel as well.','Which one says "me too"?',[
['私は鯖も好きです。 (Watashi wa saba mo suki desu.)','Watashi wa saba mo suki desu: も sits on the mackerel, so it means "I like mackerel too (as well as other things)".'],
['私も鯖が好きです。 (Watashi mo saba ga suki desu.)','Watashi mo saba ga suki desu: も sits on 私, so "I like it too".'],
['私も鯖を好きです。 (Watashi mo saba o suki desu.)','Watashi mo saba o suki desu: suki takes が, not を.']],1),
q('Me neither, in the past','A friend says: 先週末、友達に会いませんでした (senshūmatsu, tomodachi ni aimasen deshita — I didn\'t see my friends last weekend). Neither did you.','What do you say?',[
['先週末、私も友達に会いませんでした。 (Senshūmatsu, watashi mo tomodachi ni aimasen deshita.)','Senshūmatsu, watashi mo tomodachi ni aimasen deshita: mo + the same past negative.'],
['先週末、私も友達を見ませんでした。 (Senshūmatsu, watashi mo tomodachi o mimasen deshita.)','Watashi mo tomodachi o mimasen deshita: mimasu is for looking at things. For people, aimasu with に.'],
['先週末、私も友達に会いません。 (Senshūmatsu, watashi mo tomodachi ni aimasen.)','Aimasen is "do not / will not meet". Last weekend needs -masen deshita.']],0),
q('Children\'s Day in Japanese','You want to say the date of Children\'s Day.','How do you say 五月五日 (May 5)?',[
['ごがつ ごにち (gogatsu go-nichi)','Gogatsu go-nichi: the first ten days have special readings.'],
['ごがつ みっか (gogatsu mikka)','Mikka is the 3rd.'],
['ごがつ いつか (gogatsu itsuka)','Gogatsu itsuka: May 5.']],2),
q('A first birthday','A friend in Kyoto says her son turns one tomorrow.','How do you say "one year old"?',[
['いっさい (issai)','Issai: one + sai changes its sound.'],
['いちさい (ichisai)','Ichi does not stay ichi before sai: it becomes issai.'],
['ひとり (hitori)','Hitori is one person, not one year old.']],0),
st(['先週末、東京で両親に会いました。','せんしゅうまつ、とうきょうでりょうしんにあいました。','Senshūmatsu, Tōkyō de ryōshin ni aimashita.','Last weekend I met my parents in Tokyo.'],[['先週末','senshūmatsu'],['東京','Tōkyō'],['で','de'],['両親','ryōshin'],['に','ni'],['会いました','aimashita']],[['を','o'],['会います','aimasu']],'Time first, where (で), whom you meet (に), and the past verb last.'),
st(['三十一日に誰に会いましたか。','さんじゅういちにちにだれにあいましたか。','Sanjūichi-nichi ni dare ni aimashita ka.','Who did you meet on the 31st?'],[['三十一日','sanjūichi-nichi'],['に','ni'],['誰','dare'],['に','ni'],['会いました','aimashita'],['か','ka']],[['で','de'],['見ました','mimashita']],'Two に with two jobs: a point in time, then the person you meet.'),
q('Answer the right question','Risa asks: 年末年始は どこで 過ごしますか (nenmatsu nenshi wa doko de sugoshimasu ka).','Which reply answers her question?',[
['家族と過ごしました。 (Kazoku to sugoshimashita.)','Kazoku to sugoshimashita: this answers "with whom", and it is in the past.'],
['両親のうちで過ごします。 (Ryōshin no uchi de sugoshimasu.)','Ryōshin no uchi de sugoshimasu: doko (where) is answered with a place + で.'],
['三十一日に過ごします。 (Sanjūichi-nichi ni sugoshimasu.)','Sanjūichi-nichi ni sugoshimasu: this answers "when", not "where".']],1),
q('Answer the right question, again','Risa asks: だれと 来ましたか (dare to kimashita ka).','Which reply answers her question?',[
['東京から来ました。 (Tōkyō kara kimashita.)','Tōkyō kara kimashita: this answers "from where".'],
['昨日来ました。 (Kinō kimashita.)','Kinō kimashita: this answers "when".'],
['友達と来ました。 (Tomodachi to kimashita.)','Tomodachi to kimashita: dare to (with whom) is answered with a person + と.']],2),
q('A full introduction','Three versions of your self-introduction.','Which one has no mistakes?',[
['私はイオンさんです。ギリシャ人です。ジョブマシーンの社員です。どうぞよろしくお願いします。 (Watashi wa Ion-san desu. Girisha-jin desu. Jobu Mashīn no shain desu. Dōzo yoroshiku onegaishimasu.)','Watashi wa Ion-san desu: never put san on your own name.'],
['私はイオンです。ギリシャ人です。ジョブマシーンの社員です。どうぞよろしくお願いします。 (Watashi wa Ion desu. Girisha-jin desu. Jobu Mashīn no shain desu. Dōzo yoroshiku onegaishimasu.)','Name, nationality, company + の + shain, then the closing phrase: all correct.'],
['私はイオンです。ギリシャ人です。社員のジョブマシーンです。どうぞよろしくお願いします。 (Watashi wa Ion desu. Girisha-jin desu. Shain no Jobu Mashīn desu. Dōzo yoroshiku onegaishimasu.)','Shain no Jobu Mashīn desu: flipped. The company comes first: Jobu Mashīn no shain.']],1),
q('Which is not true? History','Three statements about Japanese writing and history.','Which one is false?',[
['Kanji came to Japan from China, through Korea.','True: starting about 1,600 to 2,000 years ago.'],
['Perry\'s black ships arrived in 1853.','True: at Uraga, at the mouth of Tokyo Bay.'],
['Katakana was created to write English words after Perry arrived.','False: katakana is about a thousand years older. Perry only brought more loanwords to write in it.']],2),
q('Which is not true? Festivals','Three statements about Japanese festivals.','Which one is false?',[
['Hina dolls should stay out all spring to bring good luck.','False: the superstition says to put them away soon, or the daughter will marry late.'],
['Hinamatsuri is on March 3, with dolls on red steps.','True.'],
['Koinobori fly for Children\'s Day because a carp became a dragon in a legend.','True: the carp stands for strength.']],0),
q('Read the question','A Japanese friend writes: きのう、だれと きょうかいに いきましたか。 (Kinō, dare to kyōkai ni ikimashita ka.)','What are they asking?',[
['Who are you going to church with tomorrow?','Kinō is yesterday, and -mashita is the past.'],
['Who did you go to church with yesterday?','Kinō, dare to kyōkai ni ikimashita ka.'],
['Where did you go with a friend yesterday?','Kyōkai ni = to church, and dare to = with whom. They already know the place.']],1)
]),

// Talk with Risa · Dec 21, 2026 · speaking practice for classes 1–5. You answer out loud, then grade yourself.
// Every lesson mixes classes and opens with overdue cards. Extra drills on what Ion missed most:
// verb endings, particles in a sentence, numbers, dates and counters.
lesson(23,'Talk with Risa 1 · Who you are','Speaking practice. Risa asks about you, like in your first classes. Answer out loud before you look.','Answer every question out loud before you tap. Then tell Risa about yourself in five sentences: name, Greek, age, birthday, job.',[
d('Risa',['今日は話しましょう。','きょうははなしましょう。','Kyō wa hanashimashō.','Today, let\'s talk.']),
d('You',['はい、お願いします。','はい、おねがいします。','Hai, onegaishimasu.','Yes, please.'])],[
sp('Your name',['お名前は何ですか。','おなまえはなんですか。','O-namae wa nan desu ka.','What is your name?'],'Tell her your name. No san on your own name.',['イオンです。','イオンです。','Ion desu.','I am Ion.'],'Swap nan for your name and drop ka. Watashi wa is optional here.'),
sp('Where from?',['どこから来ましたか。','どこからきましたか。','Doko kara kimashita ka.','Where are you from?'],'Say you came from Greece.',['ギリシャから来ました。','ギリシャからきました。','Girisha kara kimashita.','I came from Greece.'],'Kara = from. Keep her -mashita ending.'),
sp('Japanese?',['イオンさんは日本人ですか。','イオンさんはにほんじんですか。','Ion-san wa Nihon-jin desu ka.','Ion, are you Japanese?'],'Say no, you are not Japanese. You are Greek.',['いいえ、日本人じゃありません。ギリシャ人です。','いいえ、にほんじんじゃありません。ギリシャじんです。','Iie, Nihon-jin ja arimasen. Girisha-jin desu.','No, I am not Japanese. I am Greek.'],'The negative of desu is ja arimasen.'),
sp('Your age',['おいくつですか。','おいくつですか。','Oikutsu desu ka.','How old are you?'],'Say you are 28.',['二十八歳です。','にじゅうはっさいです。','Nijū-has-sai desu.','I am 28.'],'8 + sai becomes hassai.'),
sp('Your birthday',['お誕生日はいつですか。','おたんじょうびはいつですか。','O-tanjōbi wa itsu desu ka.','When is your birthday?'],'December 30th. Month first, then the day.',['十二月三十日です。','じゅうにがつさんじゅうにちです。','Jūni-gatsu sanjū-nichi desu.','December 30th.'],'Month (gatsu), then day (nichi), then desu.'),
sp('Your job',['お仕事は何ですか。','おしごとはなんですか。','O-shigoto wa nan desu ka.','What is your job?'],'Say you work for Job Machine: the company, の, then your role.',['ジョブマシーンの社員です。','ジョブマシーンのしゃいんです。','Jobu Mashīn no shain desu.','I work for Job Machine.'],'Company + no + shain.'),
sh('Shadow: your introduction',['私はイオンです。ギリシャ人です。どうぞよろしくお願いします。','わたしはイオンです。ギリシャじんです。どうぞよろしくおねがいします。','Watashi wa Ion desu. Girisha-jin desu. Dōzo yoroshiku onegaishimasu.','I am Ion. I am Greek. Nice to meet you.'],'Say it as one smooth introduction, without long pauses between the sentences.'),
sp('How are you?',['お元気ですか。','おげんきですか。','O-genki desu ka.','How are you?'],'Say yes, you are well.',['はい、元気です。','はい、げんきです。','Hai, genki desu.','Yes, I am well.'],'Drop the o- and the ka when you answer about yourself.'),
st(['私はギリシャ人です。二十八歳です。','わたしはギリシャじんです。にじゅうはっさいです。','Watashi wa Girisha-jin desu. Nijū-has-sai desu.','I am Greek. I am 28.'],[['私','watashi'],['は','wa'],['ギリシャ人','Girisha-jin'],['です','desu'],['二十八歳','nijū-has-sai'],['です','desu']],[['二十八人','nijūhachi-nin']],'Watashi wa once, then each fact ends in desu. Age uses sai, not nin.'),
q('Your friend\'s age','Risa asks how old your friend is. He is 21.','Which answer is right?',[
['にじゅういちさいです。 (Nijū-ichi-sai desu.)','1 changes before sai: issai.'],
['にじゅういっさいです。 (Nijū-is-sai desu.)','21 ends in 1, so issai: nijū-is-sai.'],
['にじゅういちにんです。 (Nijū-ichi-nin desu.)','Nin counts people, not years.']],1),
sp('Ask her back',['私は日本語の先生です。','わたしはにほんごのせんせいです。','Watashi wa nihongo no sensei desu.','I am a Japanese teacher.'],'Ask Risa her age, politely.',['おいくつですか。','おいくつですか。','Oikutsu desu ka.','How old are you?'],'Oikutsu is the polite way. Nan-sai is plainer.'),
sp('Saying goodbye',['じゃあ、また来週。','じゃあ、またらいしゅう。','Jā, mata raishū.','Well then, see you next week.'],'Say the casual goodbye Risa likes.',['またね！','またね！','Mata ne!','See you soon!'],'Mata ne is warmer than sayōnara for someone you will see again.')
]),

lesson(24,'Talk with Risa 2 · Did, didn\'t, will','Speaking practice on the four verb endings. Risa asks about yesterday, today and the weekend.','Say ikimasu, ikimashita, ikimasen, ikimasen deshita. Then tell Risa what you did yesterday and what you will do tomorrow.',[
d('Risa',['昨日は何をしましたか。','きのうはなにをしましたか。','Kinō wa nani o shimashita ka.','What did you do yesterday?']),
d('You',['友達とゲームをしました。','ともだちとゲームをしました。','Tomodachi to gēmu o shimashita.','I played games with a friend.'])],[
sp('Yesterday',['昨日は何をしましたか。','きのうはなにをしましたか。','Kinō wa nani o shimashita ka.','What did you do yesterday?'],'Say you played games with a friend.',['友達とゲームをしました。','ともだちとゲームをしました。','Tomodachi to gēmu o shimashita.','I played games with a friend.'],'Yesterday is over: -mashita. と = with.'),
sp('Did you work?',['昨日、働きましたか。','きのう、はたらきましたか。','Kinō, hatarakimashita ka.','Did you work yesterday?'],'Say no, you did not work.',['いいえ、働きませんでした。','いいえ、はたらきませんでした。','Iie, hatarakimasen deshita.','No, I did not work.'],'Past negative: -masen deshita.'),
sp('Tomorrow',['明日は何をしますか。','あしたはなにをしますか。','Ashita wa nani o shimasu ka.','What will you do tomorrow?'],'Say you will work tomorrow.',['明日は仕事をします。','あしたはしごとをします。','Ashita wa shigoto o shimasu.','Tomorrow I will work.'],'Tomorrow is ahead: -masu. Hatarakimasu works too.'),
sp('On Sunday',['日曜日に教会に行きましたか。','にちようびにきょうかいにいきましたか。','Nichiyōbi ni kyōkai ni ikimashita ka.','Did you go to church on Sunday?'],'Say yes, you went.',['はい、行きました。','はい、いきました。','Hai, ikimashita.','Yes, I went.'],'Answer with her verb and ending: ikimashita.'),
sp('This weekend',['今週末は教会に行きますか。','こんしゅうまつはきょうかいにいきますか。','Konshūmatsu wa kyōkai ni ikimasu ka.','Are you going to church this weekend?'],'Say no, you are not going.',['いいえ、行きません。','いいえ、いきません。','Iie, ikimasen.','No, I am not going.'],'Not yet happened and not happening: -masen.'),
sp('Last weekend',['先週末は何をしましたか。','せんしゅうまつはなにをしましたか。','Senshūmatsu wa nani o shimashita ka.','What did you do last weekend?'],'Say you went to church, and after that you had a barbecue.',['教会に行きました。それからバーベキューをしました。','きょうかいにいきました。それからバーベキューをしました。','Kyōkai ni ikimashita. Sore kara bābekyū o shimashita.','I went to church. After that, I had a barbecue.'],'Two finished actions, two -mashita. Sore kara links them.'),
sh('Shadow: your weekend',['教会に行きました。それからバーベキューをしました。','きょうかいにいきました。それからバーベキューをしました。','Kyōkai ni ikimashita. Sore kara bābekyū o shimashita.','I went to church. After that, I had a barbecue.'],'Notice the small pause in ikimashita: the i in shi is almost silent.'),
sp('Me neither',['昨日は働きませんでした。','きのうははたらきませんでした。','Kinō wa hatarakimasen deshita.','I didn\'t work yesterday.'],'You didn\'t either. Say "me neither".',['私も働きませんでした。','わたしもはたらきませんでした。','Watashi mo hatarakimasen deshita.','I didn\'t either.'],'Mo + her same ending.'),
sp('Me too',['先週末、ゲームをしました。','せんしゅうまつ、ゲームをしました。','Senshūmatsu, gēmu o shimashita.','I played games last weekend.'],'You did too.',['私もしました。','わたしもしました。','Watashi mo shimashita.','I did too.'],'Mo + the same past ending.'),
st(['昨日は仕事をしませんでした。','きのうはしごとをしませんでした。','Kinō wa shigoto o shimasen deshita.','Yesterday I did not work.'],[['昨日','kinō'],['は','wa'],['仕事','shigoto'],['を','o'],['しませんでした','shimasen deshita']],[['しません','shimasen'],['に','ni']],'Yesterday + negative = -masen deshita.'),
q('Friday plans','It is Friday. Risa asks: 今週末、何をしますか (konshūmatsu, nani o shimasu ka). You will see friends.','Which answer fits?',[
['友達に会います。 (Tomodachi ni aimasu.)','Still ahead, so -masu, and the person you meet takes に.'],
['友達に会いました。 (Tomodachi ni aimashita.)','-mashita says it already happened.'],
['友達を会います。 (Tomodachi o aimasu.)','Aimasu takes に for the person, not を.']],0),
sp('Today',['今日は何をしましたか。','きょうはなにをしましたか。','Kyō wa nani o shimashita ka.','What did you do today?'],'Say you worked today, and then played games.',['今日は働きました。それからゲームをしました。','きょうははたらきました。それからゲームをしました。','Kyō wa hatarakimashita. Sore kara gēmu o shimashita.','Today I worked. Then I played games.'],'Already happened today: -mashita.')
]),

lesson(25,'Talk with Risa 3 · Who, where, with whom','Speaking practice on the small words: に, で, と, から, の, も and が. Risa asks about your holidays and your friends.','Say one sentence each with ni, de, to and mo about your year-end holidays.',[
d('Risa',['年末年始は何をしますか。','ねんまつねんしはなにをしますか。','Nenmatsu nenshi wa nani o shimasu ka.','What are you doing over the holidays?']),
d('You',['家族に会います。','かぞくにあいます。','Kazoku ni aimasu.','I\'m seeing my family.'])],[
sp('When and whom',['年末年始は何をしますか。','ねんまつねんしはなにをしますか。','Nenmatsu nenshi wa nani o shimasu ka.','What are you doing over the holidays?'],'Say you will see your family on the 31st.',['三十一日に家族に会います。','さんじゅういちにちにかぞくにあいます。','Sanjūichi-nichi ni kazoku ni aimasu.','I will see my family on the 31st.'],'Two に: a point in time, and the person you meet.'),
sp('Where',['どこで過ごしますか。','どこですごしますか。','Doko de sugoshimasu ka.','Where will you spend it?'],'At your parents\' house.',['両親のうちで過ごします。','りょうしんのうちですごします。','Ryōshin no uchi de sugoshimasu.','At my parents\' house.'],'Where something happens takes で.'),
sp('With whom',['誰と過ごしますか。','だれとすごしますか。','Dare to sugoshimasu ka.','Who will you spend it with?'],'With your family.',['家族と過ごします。','かぞくとすごします。','Kazoku to sugoshimasu.','With my family.'],'Dare to asks with whom; answer with a person + と.'),
sh('Shadow: the holidays',['三十一日に両親のうちで家族と過ごします。','さんじゅういちにちにりょうしんのうちでかぞくとすごします。','Sanjūichi-nichi ni ryōshin no uchi de kazoku to sugoshimasu.','On the 31st I will spend time with my family at my parents\' house.'],'A long one. Hear each particle: ni, no, de, to.'),
sp('Who came?',['誰と来ましたか。','だれときましたか。','Dare to kimashita ka.','Who did you come with?'],'Say you came with a friend.',['友達と来ました。','ともだちときました。','Tomodachi to kimashita.','I came with a friend.'],'Person + と.'),
sp('Me too, with suki',['私は魚が好きです。','わたしはさかながすきです。','Watashi wa sakana ga suki desu.','I like fish.'],'You like fish too. Say "me too".',['私も魚が好きです。','わたしもさかながすきです。','Watashi mo sakana ga suki desu.','I like fish too.'],'も replaces は; suki keeps が.'),
sp('Do you like games?',['ゲームが好きですか。','ゲームがすきですか。','Gēmu ga suki desu ka.','Do you like games?'],'Say yes, you like games.',['はい、ゲームが好きです。','はい、ゲームがすきです。','Hai, gēmu ga suki desu.','Yes, I like games.'],'The thing you like takes が.'),
sp('At a restaurant',['ここはレストランです。','ここはレストランです。','Koko wa resutoran desu.','We are at a restaurant.'],'Ask the staff politely where the restroom is.',['お手洗いはどこですか。','おてあらいはどこですか。','O-tearai wa doko desu ka.','Where is the restroom?'],'Polite with staff: o-tearai, wa, doko desu ka.'),
sp('My friend too',['私の友達はギリシャ人です。','わたしのともだちはギリシャじんです。','Watashi no tomodachi wa Girisha-jin desu.','My friend is Greek.'],'Say: my friend is Greek too.',['私の友達もギリシャ人です。','わたしのともだちもギリシャじんです。','Watashi no tomodachi mo Girisha-jin desu.','My friend is Greek too.'],'の for "my friend", も instead of は for "too".'),
st(['東京で友達に会いました。','とうきょうでともだちにあいました。','Tōkyō de tomodachi ni aimashita.','I met a friend in Tokyo.'],[['東京','Tōkyō'],['で','de'],['友達','tomodachi'],['に','ni'],['会いました','aimashita']],[['を','o'],['見ました','mimashita']],'Where (で), whom you meet (に), and aimasu for people.'),
q('Fish in Greece too','You want to tell Risa that in Greece you eat fish too.','Which sentence is right?',[
['ギリシャにも魚を食べます。 (Girisha ni mo sakana o tabemasu.)','に marks a destination, not where you eat.'],
['ギリシャでも魚を食べます。 (Girisha de mo sakana o tabemasu.)','で for where, then も: de mo, "in ... too".'],
['ギリシャをも魚を食べます。 (Girisha o mo sakana o tabemasu.)','を marks what you eat, and it drops out before も anyway.']],1),
sp('Going where?',['どこに行きますか。','どこにいきますか。','Doko ni ikimasu ka.','Where are you going?'],'Say you are going to Tokyo with a friend.',['友達と東京に行きます。','ともだちととうきょうにいきます。','Tomodachi to Tōkyō ni ikimasu.','I am going to Tokyo with a friend.'],'With whom (と), where to (に), verb last.')
]),

lesson(26,'Talk with Risa 4 · Numbers, dates and people','Speaking practice on the numbers that tripped you up: people, ages, and dates with special readings.','Count people out loud from hitori to jū-nin. Then say three dates: your birthday, March 3 and May 5.',[
d('Risa',['何人いますか。','なんにんいますか。','Nan-nin imasu ka.','How many people are there?']),
d('You',['二人います。','ふたりいます。','Futari imasu.','There are two of us.'])],[
sp('Two of you',['何人いますか。','なんにんいますか。','Nan-nin imasu ka.','How many people are there?'],'There are two of you.',['二人います。','ふたりいます。','Futari imasu.','There are two of us.'],'Two people is futari, and people take imasu.'),
sp('Four children',['子供が何人いますか。','こどもがなんにんいますか。','Kodomo ga nan-nin imasu ka.','How many children do you have?'],'Imagine you have four children.',['四人います。','よにんいます。','Yo-nin imasu.','I have four.'],'Four people is yo-nin, not yon-nin.'),
sp('A table for three',['何人ですか。','なんにんですか。','Nan-nin desu ka.','How many people?'],'You are three people at a restaurant.',['三人です。','さんにんです。','San-nin desu.','Three people.'],'From three on the counter is regular: san-nin.'),
sp('Your friend\'s age',['友達はおいくつですか。','ともだちはおいくつですか。','Tomodachi wa oikutsu desu ka.','How old is your friend?'],'Your friend is 21.',['二十一歳です。','にじゅういっさいです。','Nijū-is-sai desu.','21.'],'Ends in 1, so issai.'),
sp('A baby',['子供は何歳ですか。','こどもはなんさいですか。','Kodomo wa nan-sai desu ka.','How old is the child?'],'The child is one year old.',['一歳です。','いっさいです。','Is-sai desu.','One year old.'],'One + sai = issai.'),
sp('Twenty',['何歳ですか。','なんさいですか。','Nan-sai desu ka.','How old is she?'],'Your friend\'s sister just turned 20. Use the special word.',['はたちです。','はたちです。','Hatachi desu.','She is 20.'],'Twenty years old is hatachi.'),
sp('Girls\' Day',['ひな祭りはいつですか。','ひなまつりはいつですか。','Hinamatsuri wa itsu desu ka.','When is Hinamatsuri?'],'March 3rd.',['三月三日です。','さんがつみっかです。','Sangatsu mikka desu.','March 3rd.'],'The 3rd is mikka.'),
sp('Children\'s Day',['こどもの日はいつですか。','こどものひはいつですか。','Kodomo no Hi wa itsu desu ka.','When is Children\'s Day?'],'May 5th.',['五月五日です。','ごがついつかです。','Gogatsu itsuka desu.','May 5th.'],'The 5th is itsuka.'),
sh('Shadow: counting people',['一人、二人、三人、四人、五人。','ひとり、ふたり、さんにん、よにん、ごにん。','Hitori, futari, san-nin, yo-nin, go-nin.','One, two, three, four, five people.'],'The two odd ones come first: hitori, futari. Then yo-nin for four.'),
sh('Shadow: numbers',['十八、二十八、三十八、四十五、七十一。','じゅうはち、にじゅうはち、さんじゅうはち、よんじゅうご、ななじゅういち。','Jūhachi, nijūhachi, sanjūhachi, yonjūgo, nanajūichi.','18, 28, 38, 45, 71.'],'In big numbers 4 is yon and 7 is nana.'),
st(['子供が三人います。','こどもがさんにんいます。','Kodomo ga san-nin imasu.','I have three children.'],[['子供','kodomo'],['が','ga'],['三人','san-nin'],['います','imasu']],[['あります','arimasu'],['三歳','san-sai']],'People: nin and imasu.'),
q('A friend\'s birthday','Risa asks when your friend\'s birthday is. It is December 3rd.','What do you say?',[
['じゅうにがつ みっかです。 (Jūni-gatsu mikka desu.)','The 3rd is mikka.'],
['じゅうにがつ さんにちです。 (Jūni-gatsu san-nichi desu.)','The first ten days have special readings: the 3rd is mikka.'],
['みっか じゅうにがつです。 (Mikka jūni-gatsu desu.)','Month first, then the day.']],0)
]),

lesson(27,'Talk with Risa 5 · A whole conversation','Speaking practice mixing everything from classes 1 to 5, like a real class: Risa jumps from topic to topic.','Have the whole conversation out loud without looking: introduce yourself, your job, your holidays, last weekend, food.',[
d('Risa',['はじめまして。リサです。','はじめまして。リサです。','Hajimemashite. Risa desu.','Nice to meet you. I am Risa.']),
d('You',['はじめまして。イオンです。','はじめまして。イオンです。','Hajimemashite. Ion desu.','Nice to meet you. I am Ion.'])],[
sp('Introduce yourself',['はじめまして。リサです。','はじめまして。リサです。','Hajimemashite. Risa desu.','Nice to meet you. I am Risa.'],'Introduce yourself in three sentences: name, Greek, and the closing phrase.',['私はイオンです。ギリシャ人です。どうぞよろしくお願いします。','わたしはイオンです。ギリシャじんです。どうぞよろしくおねがいします。','Watashi wa Ion desu. Girisha-jin desu. Dōzo yoroshiku onegaishimasu.','I am Ion. I am Greek. Nice to meet you.'],'Watashi wa only once.'),
sp('Your job, again',['お仕事は何ですか。','おしごとはなんですか。','O-shigoto wa nan desu ka.','What is your job?'],'You work for Job Machine.',['ジョブマシーンの社員です。','ジョブマシーンのしゃいんです。','Jobu Mashīn no shain desu.','I work for Job Machine.'],'Company + no + shain.'),
sp('The holidays',['年末年始は何をしますか。','ねんまつねんしはなにをしますか。','Nenmatsu nenshi wa nani o shimasu ka.','What are you doing over the holidays?'],'Say you will spend time with your family at your parents\' house.',['両親のうちで家族と過ごします。','りょうしんのうちでかぞくとすごします。','Ryōshin no uchi de kazoku to sugoshimasu.','I will spend time with my family at my parents\' house.'],'Where (で), with whom (と).'),
sp('Last weekend',['先週末は何をしましたか。','せんしゅうまつはなにをしましたか。','Senshūmatsu wa nani o shimashita ka.','What did you do last weekend?'],'Say you did not work, and you played games with a friend.',['働きませんでした。友達とゲームをしました。','はたらきませんでした。ともだちとゲームをしました。','Hatarakimasen deshita. Tomodachi to gēmu o shimashita.','I didn\'t work. I played games with a friend.'],'Both are past: -masen deshita and -mashita.'),
sp('Children?',['子供がいますか。','こどもがいますか。','Kodomo ga imasu ka.','Do you have children?'],'Say no, you don\'t.',['いいえ、いません。','いいえ、いません。','Iie, imasen.','No, I don\'t.'],'People take imasu, so the negative is imasen.'),
sp('A pen?',['ボールペンがありますか。','ボールペンがありますか。','Bōrupen ga arimasu ka.','Do you have a ballpoint pen?'],'Say yes, you have one.',['はい、あります。','はい、あります。','Hai, arimasu.','Yes, I do.'],'Things take arimasu.'),
sp('Mackerel',['私は鯖が好きです。','わたしはさばがすきです。','Watashi wa saba ga suki desu.','I like mackerel.'],'You like mackerel too.',['私も鯖が好きです。','わたしもさばがすきです。','Watashi mo saba ga suki desu.','I like mackerel too.'],'も on 私 means "me too".'),
sp('Fish in Greece',['ギリシャでも魚を食べますか。','ギリシャでもさかなをたべますか。','Girisha de mo sakana o tabemasu ka.','Do you eat fish in Greece too?'],'Say yes, you eat sardines.',['はい、いわしを食べます。','はい、いわしをたべます。','Hai, iwashi o tabemasu.','Yes, we eat sardines.'],'Iwashi = sardine; what you eat takes を.'),
sh('Shadow: weekend plans',['今週末何をしますか。友達とゲームをします。','こんしゅうまつなにをしますか。ともだちとゲームをします。','Konshūmatsu nani o shimasu ka. Tomodachi to gēmu o shimasu.','What are you doing this weekend? I am playing games with a friend.'],'Say both parts: her question and your answer.'),
st(['先週末、友達とゲームをしました。','せんしゅうまつ、ともだちとゲームをしました。','Senshūmatsu, tomodachi to gēmu o shimashita.','Last weekend I played games with a friend.'],[['先週末','senshūmatsu'],['友達','tomodachi'],['と','to'],['ゲーム','gēmu'],['を','o'],['しました','shimashita']],[['します','shimasu'],['の','no']],'Last weekend is over: -mashita. と = with.'),
q('End of class','Risa says: 今日はありがとうございました。また来週 (kyō wa arigatō gozaimashita. Mata raishū — thank you for today, see you next week).','What do you say?',[
['ありがとうございました。またね！ (Arigatō gozaimashita. Mata ne!)','Thank her back and say see you soon.'],
['はじめまして。 (Hajimemashite.)','Only for a first meeting.'],
['いただきます。 (Itadakimasu.)','Said before eating.']],0),
sp('Going to Japan',['日本に行きますか。','にほんにいきますか。','Nihon ni ikimasu ka.','Are you going to Japan?'],'Say yes, you are going to Japan with a friend.',['はい、友達と日本に行きます。','はい、ともだちとにほんにいきます。','Hai, tomodachi to Nihon ni ikimasu.','Yes, I am going to Japan with a friend.'],'With whom (と), where to (に), -masu for the future.')
])
],assessment:[
{id:'u13-check-1',...q('Meeting Risa again','Your next class starts. Risa says こんにちは (konnichiwa — hello) and asks you to introduce yourself again, briefly.','Which introduction is best?',[
['私はイオンです。ギリシャ人です。誕生日は十二月三十日です。 (Watashi wa Ion desu. Girisha-jin desu. Tanjōbi wa jūni-gatsu sanjū-nichi desu.)','Watashi wa once, then short sentences, each ending in desu.'],
['私はイオンです。私はギリシャ人です。私は誕生日は十二月三十日です。 (Watashi wa ... watashi wa ... watashi wa ...)','Not wrong, but repeating watashi wa every time sounds unnatural, as Risa pointed out.'],
['イオン、ギリシャ人、十二月三十日。 (Ion, Girisha-jin, jūni-gatsu sanjū-nichi.)','Just a list. Without desu it is not a polite sentence.']],0)},
{id:'u13-check-2',...q('At a hotel desk in Japan','On your 2027 trip, a staff member asks for your name.','How do you give it politely?',[
['です、イオン。 (Desu, Ion.)','Desu belongs at the end, not the start.'],
['イオンです。 (Ion desu.)','Name + desu: short and polite. Watashi wa is clear from the situation.'],
['イオンを。 (Ion o.)','を (o) marks an object; it does not state who you are.']],1)}]};
// Every class lesson opens each part with a few overdue cards (warmup); the exams test only their own cards.
// Group the lessons by class for the lesson list. Each class: its own lessons, then a "Missed" lesson
// built from Risa's shared class notes (Google Doc "トライアルレッスン (Ioannisさん)"). Ids never change, so progress is kept.
const GROUPS=[['Class 1 · Nov 16',[1,2,28,29]],['Class 2 · Nov 22',[3,4,30]],['Class 3 · Nov 25',[5,6,7,8,31]],['Class 4 · Dec 9',[9,10,11,32]],['Class 5 · Dec 16',[12,13,14,15,33]],['Class 6 · Dec 22',[34,35,36,37,38]],['Class 7 · Dec 29',[39,40]],['Exams',[16,17,18,19,20,21,22]],['Talk with Risa',[23,24,25,26,27]]];
{const byN=new Map(unit.lessons.map(l=>[Number(l.id.slice(4)),l]));const out=[];for(const [group,ns] of GROUPS)for(const n of ns){const l=byN.get(n);if(!l)throw new Error('u13: no lesson '+n);l.group=group;l.warmup=group!=='Exams';out.push(l);byN.delete(n);}if(byN.size)throw new Error('u13: lesson missing from GROUPS: '+[...byN.keys()].join(', '));unit.lessons=out;}
if(typeof KOMOREBI_UNITS!=='undefined')KOMOREBI_UNITS.push(unit);if(typeof module!=='undefined')module.exports=unit;
})();
