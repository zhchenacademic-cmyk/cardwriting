// The five templates shortened to 三幕劇 (T1–T3) and 故事山 (M1–M5), built from the 英雄旅程 main-pattern sentences:
// 三幕劇 = 1+2 | 4+5 | 6+7, 故事山 = 1+2 | 4 | 5 | 6 | 7 三幕劇 has no 使者, 智者 or 守衛 and 故事山 no 使者 or 智者: nobody brings the news, and 三幕劇's 發展 starts with a hardship instead of a guard.
// 三幕劇: {A} 主角, {E} 夥伴, {F} 魔王; 故事山: {A} 主角, {D} 守衛, {E} 夥伴, {F} 魔王, {A} 主角.
// The [slot] words are the same as in templates.js, so a word the student picks
// stays the same in every structure. index.html merges these into TEMPLATES[theme].stages.
const SHORT_STAGES = {
  "航海冒險": {
    T1: ["在[home]，住著一隻愛[hobby]的{A}。大家都很勇敢，{A}卻有一個說不出口的秘密：他[fear]。有一天，[disaster]！要解決這件事，{A}必須到[danger]找到[treasure]。"],
    T2: ["{A}來到[dplace]，遇上了可怕的大風浪，船差一點就翻了。就在這時候，{A}遇見了{E}。{E}用[skill]的本領幫助他，大家一起找到了[stuff]，調製出[breaker]。"],
    T3: ["到了[danger]，{F}用[barrier]擋住大家。{A}拿出[breaker]，破解了幻術。原來{F}[truth]，願意把[treasure]送給他。{A}帶著[treasure]回到[home]，大家修好了一切，大海又恢復平靜。他說：「[thanks]。」"],
    M1: ["在[home]，住著一隻愛[hobby]的{A}。大家都很勇敢，{A}卻有一個說不出口的秘密：他[fear]。有一天，[disaster]！要解決這件事，{A}必須到[danger]找到[treasure]。"],
    M2: ["{A}來到[dplace]，海怪{D}突然出現，擋住去路，大喊：「[dsay]！」{A}[dsolveM]，才通過了這一關。"],
    M3: ["就在這時候，{A}遇見了{E}。{E}用[skill]的本領幫助他，大家一起找到了[stuff]，調製出[breaker]。"],
    M4: ["到了[danger]，{F}用[barrier]擋住大家。{A}拿出[breaker]，破解了幻術。原來{F}[truth]，願意把[treasure]送給他。"],
    M5: ["{A}帶著[treasure]回到[home]，大家修好了一切，大海又恢復平靜。他說：「[thanks]。」"],
  },
  "偵察辦案": {
    T1: ["在[home]，住著一隻又瘦又小、卻[good]的{A}。大家都很佩服他，{A}卻有一個大缺點：他[flaw]。有一天，[sign]，[lost]被偷走了！要解決這件事，{A}必須追到天邊，找回[lost]。"],
    T2: ["{A}獨自闖進[dplace]，差一點就被打倒了。危險的時候，[save]。就在這時候，{A}和{E}成了好夥伴。{E}教他[eskill]，大家一起學會了合作。{E}說：「[elesson]。」"],
    T3: ["到了[fplace]，{F}用法術擋住大家。{A}靠著[fclue]，識破了{F}的真面目，大家[fwin]。原來{F}[fwant]。{A}帶著[lost]回到[home]，女王送給他[medal]。他說：「[thanks]。」"],
    M1: ["在[home]，住著一隻又瘦又小、卻[good]的{A}。大家都很佩服他，{A}卻有一個大缺點：他[flaw]。有一天，[sign]，[lost]被偷走了！要解決這件事，{A}必須追到天邊，找回[lost]。"],
    M2: ["{A}來到[dplace]，{D}突然出現，[dattack]，大喊：「誰都不准過！」幸好[save]，{A}才通過了這一關。"],
    M3: ["就在這時候，{A}和{E}成了好夥伴。{E}教他[eskill]，大家一起學會了合作。{E}說：「[elesson]。」"],
    M4: ["到了[fplace]，{F}用法術擋住大家。{A}靠著[fclue]，識破了{F}的真面目，大家[fwin]。原來{F}[fwant]。"],
    M5: ["{A}帶著[lost]回到[home]，女王送給他[medal]。他說：「[thanks]。」"],
  },
  "夢境解謎": {
    T1: ["在[home]，住著一隻[power]的{A}。大家都很信任他，{A}卻有一個說不出口的缺點：他[flaw]。有一天，神廟裡的[treasure]不見了！要解決這件事，{A}必須到夢境裡找線索。"],
    T2: ["{A}來到[dream]，看見了[shadow]，接著[collapse]，{A}趕快逃出夢境。就在這時候，{A}遇見了{E}。{E}用[eskill]幫助他，大家一起找到了[found]。"],
    T3: ["到了[fplace]，{F}用黑暗的力量擋住大家。{A}和夥伴[fwin]，打敗了{F}。原來{F}[fwhy]。{A}帶著[treasure]回到[home]，大家開心地歡呼。他說：「[thanks]。」"],
    M1: ["在[home]，住著一隻[power]的{A}。大家都很信任他，{A}卻有一個說不出口的缺點：他[flaw]。有一天，神廟裡的[treasure]不見了！要解決這件事，{A}必須到夢境裡找線索。"],
    M2: ["{A}來到[dream]，看見了[shadow]。被控制的{D}突然出現，擋住去路，接著[collapse]，{A}趕快逃出夢境，才躲過了這一關。"],
    M3: ["就在這時候，{A}遇見了{E}。{E}用[eskill]幫助他，大家一起找到了[found]。"],
    M4: ["到了[fplace]，{F}用黑暗的力量擋住大家。{A}和夥伴[fwin]，打敗了{F}。原來{F}[fwhy]。"],
    M5: ["{A}帶著[treasure]回到[home]，大家開心地歡呼。他說：「[thanks]。」"],
  },
  "武俠奇遇": {
    T1: ["在[home]，住著一隻被叫做「[nick]」的{A}。大家都不看好他，{A}卻有一個說不出口的煩惱：他[lonely]。有一天，[danger]！要解決這件事，{A}必須到靈山找到[mission]。"],
    T2: ["{A}來到[dplace]，遇到了重重考驗，他[dsolve]，才通過了關卡。就在這時候，{A}遇見了{E}。{E}用[eskill]幫助他，還教他把招式練得更強。{E}說：「[elesson]。」"],
    T3: ["到了[fplace]，{F}用四把刀擋住大家。{A}使出[fmove]，打敗了{F}。原來{F}[fwant]。{A}帶著勇者的自信回到[home]，大家再也不叫他「[nick]」了。他說：「[thanks]。」"],
    M1: ["在[home]，住著一隻被叫做「[nick]」的{A}。大家都不看好他，{A}卻有一個說不出口的煩惱：他[lonely]。有一天，[danger]！要解決這件事，{A}必須到靈山找到[mission]。"],
    M2: ["{A}來到[dplace]，{D}突然出現，[dtrick]，大喊：「拿出真本事來！」{A}[dsolve]，才通過了這一關。"],
    M3: ["就在這時候，{A}遇見了{E}。{E}用[eskill]幫助他，還教他把招式練得更強。{E}說：「[elesson]。」"],
    M4: ["到了[fplace]，{F}用四把刀擋住大家。{A}使出[fmove]，打敗了{F}。原來{F}[fwant]。"],
    M5: ["{A}帶著勇者的自信回到[home]，大家再也不叫他「[nick]」了。他說：「[thanks]。」"],
  },
  "穿越時空": {
    T1: ["在[home]，住著一隻雪白的{A}，他[power]。大家都很喜歡他，{A}卻有一個說不出口的煩惱：他[worry]。有一天，[rift]，[disaster]！要解決這件事，{A}必須前往[place]。"],
    T2: ["{A}來到雪地，遇上了可怕的暴風雪，差一點就倒下了。就在這時候，{A}遇見了{E}。{E}用[eskill]救了他，大家一起吃了[food]，{A}又充滿了力量。"],
    T3: ["到了[place]，{F}用冰雪困住大家。原來{F}[ffear]。{A}[fwin]，雪族恢復了平靜，可是[price]。{A}帶著滿滿的勇氣回到[home]，大家衝上來抱住他。他說：「[thanks]。」"],
    M1: ["在[home]，住著一隻雪白的{A}，他[power]。大家都很喜歡他，{A}卻有一個說不出口的煩惱：他[worry]。有一天，[rift]，[disaster]！要解決這件事，{A}必須前往[place]。"],
    M2: ["{A}來到雪地，{D}突然出現，[dtrick]，說：「[dsay]。」{A}差一點就被騙了。"],
    M3: ["就在這時候，{A}遇見了{E}。{E}用[eskill]救了他，大家一起吃了[food]，{A}又充滿了力量。"],
    M4: ["到了[place]，{F}用冰雪困住大家。原來{F}[ffear]。{A}[fwin]，雪族恢復了平靜，可是[price]。"],
    M5: ["{A}帶著滿滿的勇氣回到[home]，大家衝上來抱住他。他說：「[thanks]。」"],
  },
};
