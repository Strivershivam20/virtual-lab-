const $=id=>document.getElementById(id),svg=$('labScene');
const ns='http://www.w3.org/2000/svg';
function node(tag,props){const e=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(props))e.setAttribute(k,v);return e}
for(let i=0;i<=40;i++){let y=28+i*4;$('ticks').append(node('path',{d:'M277 '+y+'h-'+(i%4?5:10),stroke:'#1c3845','stroke-width':i%4?.8:1.3}));if(i%8===0){const t=node('text',{x:290,y:y+3,class:'scale'});t.textContent=i/4;$('ticks').append(t)}}
/* ---------- text in both languages ---------- */
const TEXT={
en:{
 main:'Water hardness & ion exchange',
 sub:'Compare water hardness before and after resin treatment using EDTA titration.',
 theory:'Theory',safety:'Safety',reset:'↻ Reset',other:'हिंदी',
 startSound:'▶ Start with sound',startSilent:'Start silently',
 ready:'Before you start: goggles, gloves and lab coat on.',
 nav1:'01　Hard water',nav2:'02　Ion exchange',nav3:'03　Treated water',
 lFlask:'Titration flask',lWater:'Hard water',lBuffer:'Buffer',lInd:'Indicator',lFil:'Filtrate',lCol:'Resin column',tap:'TAP',
 aTap:'Dispense EDTA from burette',aCol:'Run the ion exchange column',aWater:'Pipette hard water from the bottle',aBuf:'Add pH 10 buffer',aInd:'Add EBT indicator',aFil:'Pipette treated water from the beaker',aLab:'Interactive laboratory bench',
 live:'LIVE READINGS',rSample:'Water sample',rEdta:'EDTA delivered',rCol:'Flask colour',rRead:'Recorded readings',
 replay:'↻ Replay voice',sOn:'🔊 Sound: on',sOff:'🔇 Sound: off',
 obs:'OBSERVATIONS',removed:'Hardness removed',calcBtn:'Calculation',
 foot:'Teaching simulation • Every run gives a new water sample • Volumes and colours are modelled for teaching',
 step:(a,b)=>`STEP ${a} / ${b}`,done:'COMPLETE',working:'Working…',
 perStep:'EDTA per tap',record:'✓ Record reading',add:x=>`Add ${x} mL EDTA`,run:x=>`Run in ${x} mL quickly`,full:'Burette empty',
 s:[
  ['Measure hard water','Tap the hard-water bottle. A pipette transfers exactly 25 mL into the flask.','Pipette 25 mL'],
  ['Adjust the pH','Tap the buffer bottle to bring the flask to pH 10. This ammonia buffer irritates eyes and nose, so use it in a fume hood.','Add buffer'],
  ['Add indicator','Tap the EBT dropper to add two drops of Eriochrome Black T. Watch the solution turn wine red.','Add EBT'],
  ['Titrate: reading 1','Add EDTA 1 mL at a time. When the red starts turning purple, switch to 0.1 mL. Stop at the first clear blue and record the reading.',''],
  ['Titrate: reading 2','Confirm your result with a fresh 25 mL portion. Run in most of the EDTA quickly, then finish in 0.1 mL steps.',''],
  ['Soften the water','Tap the column or the hard-water bottle. Hard water passes through the sodium-form resin and collects below.','Run column'],
  ['Measure treated water','Tap the collected filtrate. A clean pipette transfers 25 mL into a fresh flask. The burette is back at zero.','Pipette 25 mL'],
  ['Adjust the pH','Tap the buffer bottle to bring the treated sample to pH 10.','Add buffer'],
  ['Add indicator','Tap the EBT dropper to add two drops of indicator. A little hardness is left, so it still turns wine red.','Add EBT'],
  ['Titrate: reading 1','Treated water needs very little EDTA. Which step size will you choose? Stop at the first clear blue and record.',''],
  ['Titrate: reading 2','Repeat with a fresh 25 mL portion to confirm the reading.',''],
  ['Work out the result','You have four readings. Now calculate the hardness yourself, then try the quiz.','']
 ],
 toCalc:'Open calculation',toQuiz:'Take the quiz',again:'New experiment',
 clear:'Colourless',wine:'Wine red',reddish:'Reddish purple',purple:'Purple',blue:'Blue',
 nIdle:'Tap the highlighted apparatus or use the action button',nTit:'Add EDTA and watch the flask colour',nReddish:'The red is fading • Switch to 0.1 mL steps',nPurple:'Almost there • One 0.1 mL step at a time',nBlue:'The flask is blue • Record the reading',nDone:'All readings recorded',nNext:'Next step • ',nErr:'Animation was interrupted. Reset to repeat the experiment.',
 cap:'Opening the bottle…',beaker:'Moving the beaker clear of the column…',pipIn:'Filling the pipette to the 25 mL mark with a pipette filler…',pipOut:'Draining 25 mL into the flask…',capOn:'Replacing the cap…',
 upBuffer:'Lifting the buffer bottle…',pourBuffer:'Pouring pH 10 buffer…',upEbt:'Lifting the indicator dropper…',pourEbt:'Adding two drops of EBT…',upWater:'Picking up the hard-water bottle…',overCol:'Positioning the bottle above the column…',fillCol:'Filling the column with fresh hard water…',exch:'Ca²⁺ and Mg²⁺ ions are exchanged for Na⁺. Collecting softened water…',swap:'Replacing the used flask and resetting the burette…',fresh:'Preparing a fresh 25 mL portion with buffer and EBT…',open:'Opening the burette stopcock…',
 fbZero:'Add some EDTA first.',fbNot:'Not at the endpoint yet. Keep adding EDTA until the flask is blue.',
 fbOver:x=>`Too much EDTA. The flask had already turned blue about ${x} mL earlier, so this reading is not valid. A fresh portion is ready: use 0.1 mL steps near the endpoint.`,
 fbOk:x=>`Reading recorded: ${x} mL.`,fbPair:(a,b)=>`Readings ${a} and ${b} mL agree within 0.1 mL.`,
 noVoice:'This device has no Hindi voice installed. Please follow the text on screen.',noAudio:'Audio is unavailable. Tap Sound to retry, or continue silently.',
 say:{4:'Fresh portion ready. Run in most of the EDTA quickly, then finish in small steps.',10:'Fresh portion ready. Repeat the titration in small steps.',over:'Too much E D T A. A fresh portion is ready. Try again with smaller steps near the endpoint.'},
 thH:'PRINCIPLE',thT:'What changes in the column?',th1:'Calcium and magnesium ions cause hardness. Sodium-form resin captures each divalent ion and releases two sodium ions.',th2:'At pH 10, Eriochrome Black T (EBT) forms a wine-red complex with metal ions. EDTA binds the metal ions in a 1:1 ratio. The free indicator is blue at the endpoint. Less EDTA for the same sample volume means lower hardness.',back:'Back to lab',
 sfH:'SAFETY',sfT:'Working safely in a real lab',sf:['Wear goggles, gloves and a lab coat.','The pH 10 buffer contains ammonia. Use it in a fume hood and do not breathe the vapour.','Never pipette by mouth. Always use a pipette filler.','EBT stains skin and clothes. Wash splashes at once with plenty of water.','Follow your teacher’s instructions for waste, and wash your hands at the end.'],
 caH:'CALCULATION',caT:'Work out the hardness as CaCO₃',ca1:'For 0.010 M EDTA, 1 mL corresponds to about 1 mg of CaCO₃. Each water sample is 25 mL.',caF:'Hardness (mg/L) = mean EDTA (mL) × 1000 ÷ 25',
 q1:'Hard water',q2:'Treated water',q3:'Hardness removed',mean:(a,b,m)=>`Readings ${a} and ${b} mL, mean ${m} mL`,lockA:'Record both hard-water readings first.',lockB:'Record both treated-water readings first.',lockC:'Work out both hardness values first.',check:'Check',show:'Show working',right:'Correct',
 hint12:'Not quite. Multiply the mean by 1000, then divide by 25.',hint3:'Not quite. (hard − treated) ÷ hard × 100',nan:'Type a number.',
 qzH:'QUIZ',qn:(a,b)=>`Question ${a} of ${b}`,next:'Next question',finish:'See score',score:(a,b)=>`You got ${a} out of ${b}`,retry:'Try again',yes:'Correct. ',no:'Not quite. ',
 quiz:[
  ['Which ions make water hard?',['Calcium and magnesium ions','Sodium and potassium ions','Chloride and sulfate ions'],'Ca²⁺ and Mg²⁺ cause hardness.'],
  ['Why is a pH 10 buffer added?',['So EDTA binds the metals well and the colour change is sharp','So the resin releases sodium ions faster into the flask','So the calcium settles out before the EDTA is added'],'At pH 10 EDTA binds Ca²⁺ and Mg²⁺ strongly, and EBT changes clearly from red to blue.'],
  ['Why does the flask turn blue at the endpoint?',['EDTA has taken the metal ions away from EBT','EDTA itself is a blue-coloured solution','The buffer has reacted with all the EBT'],'EBT is wine red when bound to metal ions and blue when free.'],
  ['The resin captures one Ca²⁺ ion. What does it release?',['Two Na⁺ ions','One Na⁺ ion','One Mg²⁺ ion'],'The charges must balance: one 2+ ion is replaced by two 1+ ions.'],
  ['You add too much EDTA and record that reading. The calculated hardness will be…',['Too high','Too low','Unchanged'],'Hardness is calculated from the EDTA volume, so extra EDTA gives a higher answer.']
 ]},
hi:{
 main:'पानी की कठोरता और आयन विनिमय',
 sub:'EDTA टाइट्रेशन से रेज़िन उपचार के पहले और बाद में पानी की कठोरता की तुलना करें।',
 theory:'सिद्धांत',safety:'सुरक्षा',reset:'↻ फिर से',other:'English',
 startSound:'▶ आवाज़ के साथ शुरू करें',startSilent:'बिना आवाज़ शुरू करें',
 ready:'शुरू करने से पहले: चश्मा, दस्ताने और लैब कोट पहनें।',
 nav1:'01　कठोर पानी',nav2:'02　आयन विनिमय',nav3:'03　उपचारित पानी',
 lFlask:'टाइट्रेशन फ्लास्क',lWater:'कठोर पानी',lBuffer:'बफ़र',lInd:'सूचक',lFil:'छनित पानी',lCol:'रेज़िन कॉलम',tap:'दबाएँ',
 aTap:'ब्यूरेट से EDTA डालें',aCol:'आयन विनिमय कॉलम चलाएँ',aWater:'बोतल से कठोर पानी पिपेट करें',aBuf:'pH 10 बफ़र डालें',aInd:'EBT सूचक डालें',aFil:'बीकर से उपचारित पानी पिपेट करें',aLab:'इंटरैक्टिव प्रयोगशाला',
 live:'अभी की रीडिंग',rSample:'पानी का सैंपल',rEdta:'डाला गया EDTA',rCol:'फ्लास्क का रंग',rRead:'दर्ज रीडिंग',
 replay:'↻ फिर सुनें',sOn:'🔊 आवाज़: चालू',sOff:'🔇 आवाज़: बंद',
 obs:'प्रेक्षण',removed:'हटी हुई कठोरता',calcBtn:'गणना',
 foot:'शिक्षण सिमुलेशन • हर बार पानी का नया सैंपल मिलता है • आयतन और रंग पढ़ाने के लिए मॉडल किए गए हैं',
 step:(a,b)=>`चरण ${a} / ${b}`,done:'पूरा हुआ',working:'चल रहा है…',
 perStep:'हर बार कितना EDTA',record:'✓ रीडिंग दर्ज करें',add:x=>`${x} mL EDTA डालें`,run:x=>`${x} mL एक साथ डालें`,full:'ब्यूरेट खाली है',
 s:[
  ['कठोर पानी नापें','कठोर पानी की बोतल दबाएँ। पिपेट ठीक 25 mL पानी फ्लास्क में डालेगा।','25 mL पिपेट करें'],
  ['pH ठीक करें','फ्लास्क को pH 10 पर लाने के लिए बफ़र की बोतल दबाएँ। अमोनिया वाला यह बफ़र आँख और नाक में जलन करता है, इसलिए इसे फ्यूम हुड में इस्तेमाल करें।','बफ़र डालें'],
  ['सूचक डालें','EBT ड्रॉपर दबाकर एरियोक्रोम ब्लैक T की दो बूँदें डालें। घोल को वाइन जैसा लाल होते देखें।','EBT डालें'],
  ['टाइट्रेशन: रीडिंग 1','EDTA 1-1 mL करके डालें। लाल रंग बैंगनी होने लगे तो 0.1 mL पर आ जाएँ। पहली बार साफ़ नीला दिखते ही रुकें और रीडिंग दर्ज करें।',''],
  ['टाइट्रेशन: रीडिंग 2','ताज़े 25 mL सैंपल से नतीजा पक्का करें। ज़्यादातर EDTA एक साथ डालें, फिर 0.1 mL करके पूरा करें।',''],
  ['पानी को मृदु बनाएँ','कॉलम या कठोर पानी की बोतल दबाएँ। कठोर पानी सोडियम वाले रेज़िन से गुज़रकर नीचे जमा होगा।','कॉलम चलाएँ'],
  ['उपचारित पानी नापें','जमा हुआ पानी दबाएँ। साफ़ पिपेट 25 mL पानी नए फ्लास्क में डालेगा। ब्यूरेट फिर शून्य पर है।','25 mL पिपेट करें'],
  ['pH ठीक करें','उपचारित सैंपल को pH 10 पर लाने के लिए बफ़र की बोतल दबाएँ।','बफ़र डालें'],
  ['सूचक डालें','EBT की दो बूँदें डालें। थोड़ी कठोरता बची है, इसलिए घोल अब भी लाल होगा।','EBT डालें'],
  ['टाइट्रेशन: रीडिंग 1','उपचारित पानी को बहुत कम EDTA चाहिए। आप कितनी मात्रा चुनेंगे? पहली बार साफ़ नीला दिखते ही रुकें और दर्ज करें।',''],
  ['टाइट्रेशन: रीडिंग 2','रीडिंग पक्की करने के लिए ताज़े 25 mL सैंपल से दोहराएँ।',''],
  ['नतीजा निकालें','आपके पास चार रीडिंग हैं। अब कठोरता खुद निकालें, फिर क्विज़ करें।','']
 ],
 toCalc:'गणना खोलें',toQuiz:'क्विज़ करें',again:'नया प्रयोग',
 clear:'रंगहीन',wine:'वाइन लाल',reddish:'लाल-बैंगनी',purple:'बैंगनी',blue:'नीला',
 nIdle:'चमकता हुआ उपकरण दबाएँ या बटन इस्तेमाल करें',nTit:'EDTA डालें और फ्लास्क का रंग देखें',nReddish:'लाल रंग हल्का हो रहा है • 0.1 mL पर आ जाएँ',nPurple:'बस पहुँच गए • एक बार में 0.1 mL ही डालें',nBlue:'फ्लास्क नीला है • रीडिंग दर्ज करें',nDone:'सभी रीडिंग दर्ज हो गईं',nNext:'अगला चरण • ',nErr:'एनिमेशन रुक गया। दोबारा करने के लिए "फिर से" दबाएँ।',
 cap:'बोतल खोली जा रही है…',beaker:'बीकर को कॉलम के नीचे से हटाया जा रहा है…',pipIn:'पिपेट फ़िलर से 25 mL के निशान तक भरा जा रहा है…',pipOut:'25 mL पानी फ्लास्क में डाला जा रहा है…',capOn:'ढक्कन लगाया जा रहा है…',
 upBuffer:'बफ़र की बोतल उठाई जा रही है…',pourBuffer:'pH 10 बफ़र डाला जा रहा है…',upEbt:'सूचक का ड्रॉपर उठाया जा रहा है…',pourEbt:'EBT की दो बूँदें डाली जा रही हैं…',upWater:'कठोर पानी की बोतल उठाई जा रही है…',overCol:'बोतल को कॉलम के ऊपर लाया जा रहा है…',fillCol:'कॉलम में कठोर पानी डाला जा रहा है…',exch:'Ca²⁺ और Mg²⁺ की जगह Na⁺ आ रहे हैं। मृदु पानी जमा हो रहा है…',swap:'फ्लास्क बदला जा रहा है और ब्यूरेट शून्य पर लाया जा रहा है…',fresh:'बफ़र और EBT के साथ ताज़ा 25 mL सैंपल तैयार हो रहा है…',open:'ब्यूरेट का वाल्व खोला जा रहा है…',
 fbZero:'पहले थोड़ा EDTA डालें।',fbNot:'अभी अंतिम बिंदु नहीं आया। फ्लास्क नीला होने तक EDTA डालते रहें।',
 fbOver:x=>`EDTA ज़्यादा हो गया। फ्लास्क करीब ${x} mL पहले ही नीला हो चुका था, इसलिए यह रीडिंग मान्य नहीं है। ताज़ा सैंपल तैयार है: अंतिम बिंदु के पास 0.1 mL ही डालें।`,
 fbOk:x=>`रीडिंग दर्ज हुई: ${x} mL`,fbPair:(a,b)=>`रीडिंग ${a} और ${b} mL में 0.1 mL से ज़्यादा फ़र्क नहीं है।`,
 noVoice:'इस डिवाइस में हिंदी आवाज़ नहीं है। कृपया स्क्रीन पर लिखे निर्देश देखें।',noAudio:'आवाज़ नहीं चल पाई। दोबारा कोशिश के लिए आवाज़ वाला बटन दबाएँ।',
 say:{over:'ई डी टी ए ज़्यादा हो गया। ताज़ा सैंपल तैयार है। अंतिम बिंदु के पास थोड़ा थोड़ा डालें।',0:'पिपेट से पच्चीस मिलीलीटर कठोर पानी फ्लास्क में डालें।',1:'पी एच दस रखने के लिए बफ़र डालें।',2:'ई बी टी सूचक की दो बूँदें डालें और लाल रंग देखें।',3:'एक एक मिलीलीटर करके ई डी टी ए डालें।',4:'ताज़ा सैंपल तैयार है। ज़्यादातर ई डी टी ए एक साथ डालें, फिर थोड़ा थोड़ा डालें।',5:'अब कठोर पानी को रेज़िन कॉलम से गुज़ारें।',6:'उपचारित पानी के पच्चीस मिलीलीटर साफ़ फ्लास्क में डालें।',7:'पी एच दस रखने के लिए बफ़र डालें।',8:'ई बी टी सूचक की दो बूँदें डालें।',9:'उपचारित पानी को बहुत कम ई डी टी ए चाहिए। थोड़ा थोड़ा डालें।',10:'ताज़ा सैंपल तैयार है। टाइट्रेशन दोहराएँ।',11:'सभी रीडिंग हो गईं। अब गणना खोलकर कठोरता निकालें।',near:'रंग बैंगनी हो रहा है। अब थोड़ा थोड़ा डालें, जब तक नीला न हो जाए।',blue:'फ्लास्क नीला हो गया। रीडिंग दर्ज करें।'},
 thH:'सिद्धांत',thT:'कॉलम में क्या बदलता है?',th1:'कैल्शियम और मैग्नीशियम आयन पानी को कठोर बनाते हैं। सोडियम वाला रेज़िन हर द्विसंयोजी आयन को पकड़ता है और बदले में दो सोडियम आयन छोड़ता है।',th2:'pH 10 पर एरियोक्रोम ब्लैक T (EBT) धातु आयनों के साथ वाइन जैसा लाल यौगिक बनाता है। EDTA धातु आयनों को 1:1 अनुपात में बाँधता है। अंतिम बिंदु पर मुक्त सूचक नीला होता है। उतने ही सैंपल के लिए कम EDTA लगे तो कठोरता कम है।',back:'लैब में लौटें',
 sfH:'सुरक्षा',sfT:'असली लैब में सावधानियाँ',sf:['चश्मा, दस्ताने और लैब कोट पहनें।','pH 10 बफ़र में अमोनिया होता है। इसे फ्यूम हुड में इस्तेमाल करें और इसकी भाप में साँस न लें।','मुँह से कभी पिपेट न करें। हमेशा पिपेट फ़िलर लगाएँ।','EBT से त्वचा और कपड़ों पर दाग लगता है। छींटे पड़ें तो तुरंत खूब पानी से धोएँ।','बचे घोल फेंकने के लिए शिक्षक के निर्देश मानें और अंत में हाथ धोएँ।'],
 caH:'गणना',caT:'CaCO₃ के रूप में कठोरता निकालें',ca1:'0.010 M EDTA का 1 mL लगभग 1 mg CaCO₃ के बराबर है। हर सैंपल 25 mL का है।',caF:'कठोरता (mg/L) = औसत EDTA (mL) × 1000 ÷ 25',
 q1:'कठोर पानी',q2:'उपचारित पानी',q3:'हटी हुई कठोरता',mean:(a,b,m)=>`रीडिंग ${a} और ${b} mL, औसत ${m} mL`,lockA:'पहले कठोर पानी की दोनों रीडिंग दर्ज करें।',lockB:'पहले उपचारित पानी की दोनों रीडिंग दर्ज करें।',lockC:'पहले दोनों कठोरता निकालें।',check:'जाँचें',show:'हल देखें',right:'सही',
 hint12:'सही नहीं है। औसत को 1000 से गुणा करें, फिर 25 से भाग दें।',hint3:'सही नहीं है। (कठोर − उपचारित) ÷ कठोर × 100',nan:'कोई संख्या लिखें।',
 qzH:'क्विज़',qn:(a,b)=>`प्रश्न ${a} / ${b}`,next:'अगला प्रश्न',finish:'अंक देखें',score:(a,b)=>`${b} में से ${a} सही`,retry:'फिर कोशिश करें',yes:'सही। ',no:'सही नहीं है। ',
 quiz:[
  ['पानी को कौन से आयन कठोर बनाते हैं?',['कैल्शियम और मैग्नीशियम आयन','सोडियम और पोटैशियम आयन','क्लोराइड और सल्फ़ेट आयन'],'Ca²⁺ और Mg²⁺ से कठोरता होती है।'],
  ['pH 10 का बफ़र क्यों डाला जाता है?',['ताकि EDTA धातु को अच्छी तरह बाँधे और रंग साफ़ बदले','ताकि रेज़िन फ्लास्क में सोडियम आयन जल्दी छोड़े','ताकि EDTA डालने से पहले कैल्शियम नीचे बैठ जाए'],'pH 10 पर EDTA, Ca²⁺ और Mg²⁺ को मज़बूती से बाँधता है और EBT साफ़ तौर पर लाल से नीला होता है।'],
  ['अंतिम बिंदु पर फ्लास्क नीला क्यों होता है?',['EDTA ने EBT से धातु आयन ले लिए हैं','EDTA का घोल खुद नीले रंग का होता है','बफ़र ने सारे EBT से क्रिया कर ली है'],'EBT धातु आयनों से जुड़ा हो तो लाल और मुक्त हो तो नीला होता है।'],
  ['रेज़िन एक Ca²⁺ आयन पकड़ता है। बदले में क्या छोड़ता है?',['दो Na⁺ आयन','एक Na⁺ आयन','एक Mg²⁺ आयन'],'आवेश बराबर रहना चाहिए: एक 2+ आयन की जगह दो 1+ आयन आते हैं।'],
  ['EDTA ज़्यादा डल गया और वही रीडिंग लिख दी। निकली हुई कठोरता कैसी होगी?',['असल से ज़्यादा','असल से कम','बिल्कुल सही'],'कठोरता EDTA के आयतन से निकलती है, इसलिए ज़्यादा EDTA से उत्तर ज़्यादा आता है।']
 ]}
};
const store={get(k){try{return sessionStorage.getItem(k)}catch{return null}},set(k,v){try{sessionStorage.setItem(k,v)}catch{}}};
let lang=store.get('waterlab-lang')==='hi'?'hi':'en',T=TEXT[lang];

/* ---------- experiment state (EDTA is counted in tenths of a mL) ---------- */
const kinds=['water','buffer','ebt','tap','tap','column','filtrate','buffer','ebt','tap','tap','end'];
const pointerAt={water:[415,280],buffer:[520,280],ebt:[625,280],tap:[322,238],column:[744,75],filtrate:[744,280]};
const LAST=11,CLEAR='#dcebf0',WINE='#a91949';
const pick=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const endpoint={hard:pick(45,85),treated:pick(3,8)};
const reads={hard:[],treated:[]},solved={};
let s=0,v=0,dose=10,busy=false,flaskVol=0,flaskColor=CLEAR,quizDone=false,feedback=null;
const sample=()=>s<=5?'hard':'treated';
const mL=n=>(n/10).toFixed(2);
function stage(n=v){const r=endpoint[sample()]-n;return r<=0?'blue':n===0?'wine':r<=3?'purple':r<=12?'reddish':'wine'}
const stageColor={wine:WINE,reddish:'#97297c',purple:'#8647af',blue:'#316dff'};
/* a repeat titration may start with one fast addition that stops 0.5 mL short of reading 1 */
function amount(){const first=reads[sample()][0];if((s===4||s===10)&&v===0&&first>=15)return first-5;return Math.min(dose,100-v)}

const wait=t=>new Promise(r=>setTimeout(r,t));
const ease=t=>t*t*(3-2*t),lerp=(a,b,t)=>a+(b-a)*t;
const colorMix=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(lerp(parseInt(a.slice(i,i+2),16),parseInt(b.slice(i,i+2),16),t)).toString(16).padStart(2,'0')).join('');
function tween(ms,draw){return new Promise(resolve=>{const begin=performance.now();function frame(now){const t=Math.max(0,Math.min(1,(now-begin)/ms));draw(ease(t),t);if(t<1)requestAnimationFrame(frame);else resolve()}requestAnimationFrame(frame)})}
const points={
 beaker:[[-35,0],[35,0],[34,118],[30,126],[23,130],[-23,130],[-30,126],[-35,118]],
 buffer:[[-17,0],[17,0],[17,20],[29,30],[34,43],[34,119],[30,128],[25,131],[-25,131],[-30,128],[-34,119],[-34,43],[-29,30],[-17,20]],
 ebt:[[-5,0],[5,0],[10,24],[16,39],[25,51],[27,60],[27,118],[19,130],[-19,130],[-27,118],[-27,60],[-25,51],[-16,39],[-10,24]]
};
const vessel={
 water:{x:415,y:303,a:0,f:.83,poly:[[-15,0],[15,0],[15,18],[32,31],[37,44],[37,119],[31,129],[-31,129],[-37,119],[-37,44],[-32,31],[-15,18]]},
 buffer:{x:520,y:302,a:0,f:.66,poly:points.buffer},
 ebt:{x:625,y:303,a:0,f:.48,poly:points.ebt},
 filtrate:{x:744,y:303,a:0,f:0,poly:points.beaker}
};
function area(p){return Math.abs(p.reduce((a,q,i)=>{let r=p[(i+1)%p.length];return a+q[0]*r[1]-q[1]*r[0]},0))/2}
function clipY(p,h){let out=[];for(let i=0;i<p.length;i++){let a=p[i],b=p[(i+1)%p.length],inside=a[1]>=h,next=b[1]>=h;if(inside)out.push(a);if(inside!==next){let t=(h-a[1])/(b[1]-a[1]);out.push([lerp(a[0],b[0],t),h])}}return out}
function positionLiquid(id,a,f){const obj=vessel[id],l=$(id+'Liquid'),rad=a*Math.PI/180,c=Math.cos(rad),sn=Math.sin(rad);const p=obj.poly.map(([x,y])=>[x*c-y*sn,x*sn+y*c]);let lo=Math.min(...p.map(q=>q[1])),hi=Math.max(...p.map(q=>q[1])),target=area(p)*f;for(let i=0;i<15;i++){let mid=(lo+hi)/2;if(area(clipY(p,mid))>target)lo=mid;else hi=mid}const h=(lo+hi)/2;l.setAttribute('transform','rotate('+(-a)+') translate(0 '+h+')');l.setAttribute('opacity',f>.001?1:0)}
function move(id,x,y,a,f){let o=vessel[id];Object.assign(o,{x,y,a,f});$(id).setAttribute('transform','translate('+x+' '+y+') rotate('+a+')');positionLiquid(id,a,f)}
for(let id in vessel){let o=vessel[id];move(id,o.x,o.y,o.a,o.f)}
async function motion(id,x,y,a,ms){const {x:X,y:Y,a:A,f}=vessel[id];await tween(ms,t=>move(id,lerp(X,x,t),lerp(Y,y,t),lerp(A,a,t),f))}

function drawFlask(vol,col){
 flaskVol=vol;flaskColor=col;const h=vol>0?Math.max(40,147-39*Math.sqrt(vol/25)):147;
 const c=[1,3,5].map(i=>parseInt(col.slice(i,i+2),16)),tint=Math.min(1,(Math.max(...c)-Math.min(...c))/110);
 $('fluid').setAttribute('y',h);$('fluid').setAttribute('fill',col);$('fluid').setAttribute('opacity',lerp(.3,.87,tint));
 $('flaskSurface').setAttribute('cy',h);$('flaskSurface').setAttribute('rx',Math.min(53,18+Math.max(0,h-42)*.5));$('flaskSurface').setAttribute('fill',colorMix(col,'#ffffff',.4));$('flaskSurface').setAttribute('opacity',vol>0?.7:0);
 return 286+h
}
function ripple(x,y,t){let r=$('ripple'),rx=5+30*t,ry=1.8+6*t;r.setAttribute('d','M '+(x-rx)+' '+y+' a '+rx+' '+ry+' 0 1 0 '+(2*rx)+' 0 a '+rx+' '+ry+' 0 1 0 '+(-2*rx)+' 0');r.setAttribute('opacity',.8*(1-t))}
function setStream(x,y,X,Y,t,col){const d='M'+x+' '+y+' Q'+lerp(x,X,.32)+' '+lerp(y,Y,.60)+' '+X+' '+Y;for(let id of ['stream','streamCore']){$(id).setAttribute('d',d);$(id).setAttribute('opacity',Math.min(1,t*9,(1-t)*9))}$('stream').setAttribute('stroke',col)}
function stopFX(){for(let id of ['stream','streamCore','streamInside','ripple','drop'])$(id).setAttribute('opacity',0)}
async function drop(x,y,X,Y,col,ms){const d=$('drop');d.setAttribute('fill',col);await tween(ms,(_,t)=>{d.setAttribute('cx',lerp(x,X,t));d.setAttribute('cy',lerp(y,Y,t*t));d.setAttribute('opacity',.98)});d.setAttribute('opacity',0);if(Y>300)fx('drop');ripple(X,Y,.15)}

function note(t){$('note').textContent=t}
function level(n){$('level').setAttribute('y',28+n*1.6);$('level').setAttribute('height',Math.max(0,167-n*1.6))}
function setBusy(on){busy=on;$('action').disabled=on;$('record').disabled=on;svg.classList.toggle('pouring',on);$('pointer').style.display=on?'none':'';$('action').classList.toggle('busy',on);if(on)$('action').textContent=T.working}
const isTap=()=>kinds[s]==='tap';
function isActive(id){return s<LAST&&(kinds[s]===id||(s===5&&id==='water'))}
function say(kind,...args){feedback=kind?{kind,args}:null}

function render(){
 const id=kinds[s],[name,help,label]=T.s[s],tit=isTap(),st=tit?stage():null;
 svg.querySelectorAll('.hot').forEach(el=>el.classList.remove('hot'));
 for(const k of ['water','buffer','ebt','tap','column','filtrate']){$(k).setAttribute('aria-disabled',!isActive(k));if(isActive(k))$(k).classList.add('hot')}
 const at=pointerAt[id];$('pointer').style.display=at&&!busy?'':'none';if(at)$('pointer').setAttribute('transform','translate('+at+')');
 $('step').textContent=s===LAST?T.done:T.step(String(s+1).padStart(2,'0'),LAST);$('bar').value=s+1;
 document.querySelectorAll('nav span').forEach((e,i)=>e.classList.toggle('selected',i===(s<5?0:s===5?1:2)));
 $('title').textContent=name;$('hint').textContent=help;
 $('dose').hidden=$('record').hidden=!tit;
 if(tit){const a=amount();$('action').textContent=v>=100?T.full:(a>10?T.run:T.add)((a/10).toFixed(1));$('action').disabled=busy||v>=100;$('record').classList.toggle('go',st==='blue')}
 else $('action').textContent=busy?T.working:s===LAST?(!solved.removed?T.toCalc:quizDone?T.again:T.toQuiz):label;
 for(const n of [10,1])$('dose'+n).setAttribute('aria-pressed',dose===n);
 $('colour').textContent=s===0||s===6?'—':s===5||s===LAST?T.blue:tit?T[st]:T.clear;
 $('sample').textContent=s===0||s===6?'—':'25.00 mL';$('reading').textContent=mL(v)+' mL';level(v);
 $('reads').textContent=reads[sample()].map(mL).join(', ')||'—';
 const fb=$('feedback');fb.className=feedback&&feedback.kind.startsWith('fbOk')||feedback?.kind==='fbPair'?'ok':'warn';fb.textContent=feedback?[T[feedback.kind]].map(f=>typeof f==='function'?f(...feedback.args):f)[0]:'';
 if(!busy)note(s===LAST?T.nDone:tit?{wine:T.nTit,reddish:T.nReddish,purple:T.nPurple,blue:T.nBlue}[st]:T.nIdle);
 for(const [el,k,unit] of [['before','hard',' mg/L'],['after','treated',' mg/L'],['removed','removed','%']])$(el).textContent=solved[k]!==undefined?solved[k]+unit:reads[k]?.length?reads[k].map(mL).join(' / ')+' mL':'—';
}
function applyLang(){
 T=TEXT[lang];document.documentElement.lang=lang;store.set('waterlab-lang',lang);
 document.querySelectorAll('[data-t]').forEach(e=>e.textContent=T[e.dataset.t]);
 document.querySelectorAll('[data-a]').forEach(e=>e.setAttribute('aria-label',T[e.dataset.a]));
 $('safeList').replaceChildren(...T.sf.map(t=>{const li=document.createElement('li');li.textContent=t;return li}));
 render();updateSoundControls();drawCalc();if(quiz.open)drawQuiz()
}
/* ---------- sound: recorded English guide, device voice for Hindi ---------- */
let context,decoded,enabled=false,initialized=false,sequence=0;
const activeSounds=new Set(),synth=window.speechSynthesis;
/* where each English line sits in the recording */
const clip={0:[[0,3.96]],1:[[4.85,8.54]],2:[[9.28,13.88]],3:[[14.82,18.46]],5:[[33,36.71]],6:[[37.78,43]],7:[[4.85,8.54]],8:[[9.28,13.88]],9:[[19.3,23.56]],11:[[45.4,49.8]],near:[[24.4,29.77]],blue:[[30.9,32.6]]};
function quiet(){
 sequence++;synth?.cancel();
 for(const sound of activeSounds){try{sound.stop()}catch{}}
 activeSounds.clear()
}
function updateSoundControls(){
 $('startAudio').hidden=initialized;
 $('soundState').textContent=enabled?T.sOn:T.sOff;
 $('again').disabled=busy||!enabled;$('lang').disabled=busy
}
function audioFail(){quiet();enabled=false;updateSoundControls();$('audioStatus').textContent=T.noAudio}
function enableSound(){
 try{
  if(!context)context=new (window.AudioContext||window.webkitAudioContext)();
  const resume=context.resume();
  if(!decoded)decoded=Promise.all(audioData.map(str=>context.decodeAudioData(Uint8Array.from(atob(str),c=>c.charCodeAt(0)).buffer))).catch(e=>{decoded=null;throw e});
  enabled=true;initialized=true;$('audioStatus').textContent='';updateSoundControls();
  return Promise.all([resume,decoded]).then(a=>a[1])
 }catch(e){return Promise.reject(e)}
}
function playPart(buffer,start,length,volume=1,rate=1,delay=0){
 const source=context.createBufferSource(),gain=context.createGain(),now=context.currentTime+delay,end=now+length/rate;
 source.buffer=buffer;source.playbackRate.value=rate;source.connect(gain);gain.connect(context.destination);
 gain.gain.setValueAtTime(0,now);gain.gain.linearRampToValueAtTime(volume,now+.009);
 gain.gain.setValueAtTime(volume,end-Math.min(.045,length/rate*.27));gain.gain.linearRampToValueAtTime(0,end);
 source.onended=()=>{activeSounds.delete(source);gain.disconnect();source.disconnect()};
 activeSounds.add(source);source.start(now,start,length);return length/rate
}
function speak(text){
 const voice=synth?.getVoices().find(x=>x.lang.toLowerCase().startsWith(lang));
 if(!voice){$('audioStatus').textContent=lang==='hi'?T.noVoice:'';return}
 $('audioStatus').textContent='';const u=new SpeechSynthesisUtterance(text);u.voice=voice;u.lang=voice.lang;u.rate=.95;synth.speak(u)
}
function guideKey(){if(isTap()&&v>0){const st=stage();if(st==='blue')return 'blue';if(st!=='wine')return 'near'}return s}
function guide(unlock=false,key=guideKey()){
 if(busy||(!enabled&&!unlock))return;
 quiet();const token=sequence,ready=unlock?enableSound():decoded;if(!ready)return;
 if(lang==='hi'||!clip[key]){speak(T.say[key]||'');ready.catch(audioFail);return}
 ready.then(([voice])=>{
  if(!enabled||busy||token!==sequence)return;
  let delay=0;for(const [a,b] of clip[key])delay+=playPart(voice,a,b-a,1,1,delay)+.12
 }).catch(audioFail)
}
function fx(kind){
 if(!enabled||!decoded)return;const token=sequence;
 decoded.then(([,water])=>{
  if(!enabled||token!==sequence)return;
  if(kind==='drop')playPart(water,.57,.135,.4,1.2);
  if(kind==='column')playPart(water,0,2.8,.9,2.8/3);
  if(kind==='pipette')playPart(water,0,2.8,.45,2.8/1.8);
  if(kind==='buffer')playPart(water,.18,1.12,.5,1.12/1.05)
 }).catch(audioFail)
}
synth?.getVoices();
$('startVoice').onclick=()=>guide(true);
$('silent').onclick=()=>{initialized=true;updateSoundControls()};
$('again').onclick=()=>guide(true);
$('soundState').onclick=()=>{if(enabled){enabled=false;quiet();updateSoundControls()}else if(busy)enableSound().catch(audioFail);else guide(true)};
document.addEventListener('visibilitychange',()=>{if(document.hidden)quiet()});

/* ---------- animations ---------- */
function cap(x,y,t=0){
 $('lid').setAttribute('transform','translate('+x+' '+y+')');
 $('ribs').setAttribute('patternTransform','translate('+(-t*65)+' 0)');
 $('lidMark').setAttribute('cx',15*Math.sin(t*4*Math.PI));
 $('lidMark').setAttribute('opacity',Math.max(0,Math.cos(t*4*Math.PI)));
}
function sampleAngle(f){
 let low=0,high=142;
 for(let k=0;k<20;k++){
  const a=(low+high)/2,c=Math.cos(a*Math.PI/180),sn=Math.sin(a*Math.PI/180);
  const p=vessel.water.poly.map(([x,y])=>[x*c-y*sn,x*sn+y*c]);
  if(area(clipY(p,15*sn))>area(p)*f)low=a;else high=a
 }
 return (low+high)/2
}
/* zoom towards x,y and slide the burette stand aside so the flask is free */
function focusLab(t,x,y,w){
 const width=lerp(830,w,t);svg.setAttribute('viewBox',[x*t,y*t,width,width*500/830].join(' '));
 $('stand').setAttribute('transform','translate('+(-82*t)+' 0)');
 $('labels').setAttribute('opacity',1-t);$('resinTitle').setAttribute('opacity',1-t)
}
const PIP=[[1.4,0],[3,-13],[3,-98],[9.5,-109],[9.5,-141],[3,-152],[3,-204]];
function pipettePose(x,y,fill){$('pipette').setAttribute('transform','translate('+x+' '+y+')');const h=176*fill;$('pipLiquid').setAttribute('y',-h);$('pipLiquid').setAttribute('height',h);$('filler').setAttribute('transform','translate(0 -204) scale('+(1-.22*(1-fill))+' 1)')}
async function pipette(id){
 const water=id==='water',f0=vessel[id].f,f1=water?Math.max(.42,f0-.08):Math.max(.05,f0-.17),home=vessel[id],hx=home.x,hy=home.y;
 const X=water?415:688,Y=water?303:317,view=[water?60:150,45,680],up=274,low=Y+(water?117:118);
 $(id).classList.remove('hot');
 if(water){
  note(T.cap);
  await tween(700,(t,u)=>{focusLab(t,...view);cap(415,303-12*t,u)});
  await tween(600,t=>{cap(415-66*t,291-34*Math.sin(Math.PI*t)+122*t,1);$('lidShadow').setAttribute('opacity',t*t)});
 }else{
  note(T.beaker);$('vessels').append($(id));
  await tween(700,t=>{focusLab(t,...view);move(id,lerp(hx,X,t),lerp(hy,Y,t),0,f0)});
 }
 note(T.pipIn);
 await tween(350,t=>{pipettePose(X,up,0);$('pipette').setAttribute('opacity',t)});
 await tween(550,t=>pipettePose(X,lerp(up,low,t),0));
 await tween(1200,t=>{pipettePose(X,low,t);move(id,X,Y,0,lerp(f0,f1,t))});
 await tween(500,t=>pipettePose(X,lerp(low,up,t),1));
 await tween(650,t=>pipettePose(lerp(X,266,t),up,1));
 await tween(350,t=>pipettePose(266,lerp(up,345,t),1));
 note(T.pipOut);fx('pipette');
 await tween(1800,(t,u)=>{
  pipettePose(266,345,1-t);const y=drawFlask(25*t,CLEAR);
  for(const k of ['stream','streamCore']){$(k).setAttribute('d','M266 345V'+Math.max(346,y));$(k).setAttribute('opacity',Math.min(1,u*12,(1-u)*12)*.9)}
  $('stream').setAttribute('stroke','#c9e4ec');$('stream').setAttribute('stroke-width',2.6);
  $('sample').textContent=(25*t).toFixed(2)+' mL';if(t>.02)ripple(266,y,u*4%1)
 });
 stopFX();$('stream').setAttribute('stroke-width',5.5);
 await tween(450,t=>{pipettePose(266,lerp(345,up,t),0);$('pipette').setAttribute('opacity',1-t)});
 if(water){
  note(T.capOn);
  await tween(500,t=>{cap(349+66*t,413-122*t-34*Math.sin(Math.PI*t),1);$('lidShadow').setAttribute('opacity',1-t)});
  await tween(550,(t,u)=>{cap(415,291+12*t,1-u);focusLab(1-t,...view)});
 }else await tween(600,t=>{focusLab(1-t,...view);move(id,lerp(X,hx,t),lerp(Y,hy,t),0,f1)});
}
async function columnPour(){
 const f0=vessel.water.f,used=.3,X=739,Y=73,view=t=>focusLab(t,335,0,495);
 function pose(a,f,t=1){const rad=a*Math.PI/180;move('water',lerp(415,X-15*Math.cos(rad),t),lerp(208,Y-15*Math.sin(rad),t)-36*Math.sin(Math.PI*t),a,f)}
 $('vessels').append($('water'));$('water').classList.remove('hot');note(T.upWater);
 await tween(600,t=>{const y=303-95*t;move('water',415,y,0,f0);cap(415,y);$('bottleShadow').setAttribute('opacity',1-.8*t)});
 await tween(700,t=>cap(415,208-12*t,t));
 await tween(700,t=>{cap(415-66*t,196-44*Math.sin(Math.PI*t)+217*t,1);$('lidShadow').setAttribute('opacity',t*t)});
 note(T.overCol);const first=sampleAngle(f0);
 await tween(1100,t=>{view(t);pose(first*t,f0,t)});
 note(T.fillCol);fx('column');$('stream').setAttribute('stroke','#c3e0ea');
 await tween(3000,(_,u)=>{
  const q=Math.min(1,u/.91),p=Math.min(1,Math.max(0,(u-.09)/.91)),f=f0-used*ease(q);pose(sampleAngle(f),f);
  const head=Math.min(1,u/.09),tail=Math.max(0,(u-.91)/.09),at=k=>[X+6*(1-(1-k)**3)+.7*Math.sin(36*u+6*k)*k,Y+(100-Y)*k];
  const path=Array.from({length:22},(_,j)=>(j?'L':'M')+at(lerp(tail*tail,head*head,j/21)).join(' ')).join(' ');
  for(const k of ['stream','streamCore']){$(k).setAttribute('d',path);$(k).setAttribute('opacity',u>=1?0:.94)}
  $('stream').setAttribute('stroke-width',3+4*Math.sin(Math.PI*u));$('columnWet').setAttribute('opacity',.55*p);$('resinWet').setAttribute('height',138*p)
 });
 stopFX();$('stream').setAttribute('stroke-width',5.5);const last=sampleAngle(f0-used);
 await tween(850,t=>{pose(last*(1-t),f0-used,1-t);view(1-t)});
 note(T.capOn);
 await tween(550,t=>{cap(349+66*t,413-217*t-44*Math.sin(Math.PI*t),1);$('lidShadow').setAttribute('opacity',1-t)});
 await tween(550,t=>cap(415,196+12*t,1-t));
 await tween(500,t=>{const y=208+95*t;move('water',415,y,0,f0-used);cap(415,y);$('bottleShadow').setAttribute('opacity',.2+.8*t)});
}
async function pour(id){
 const drops=id==='ebt',home={x:vessel[id].x,y:vessel[id].y},f0=vessel[id].f,used=drops?.006:.04,vol0=flaskVol,col0=flaskColor;
 const angle=drops?-142:-102,rad=angle*Math.PI/180,lip=drops?0:-18,spout=drops?[302,246]:[300,244];
 const gx=spout[0]-lip*Math.cos(rad),gy=spout[1]-lip*Math.sin(rad);
 $('vessels').append($(id));$(id).classList.remove('hot');note(drops?T.upEbt:T.upBuffer);
 await motion(id,home.x,home.y-126,0,460);await motion(id,gx+112,gy+5,0,430);await motion(id,gx,gy,angle,420);
 if(drops){note(T.pourEbt);for(let i=1;i<=2;i++){await drop(...spout,266,286,'#d93a73',370);await drop(266,290,266,drawFlask(flaskVol,flaskColor)-2,'#d93a73',210);drawFlask(vol0+.05*i,colorMix(col0,WINE,i/2));move(id,gx,gy,angle,f0-used*i/2);await wait(170)}}
 else{note(T.pourBuffer);fx('buffer');await tween(1050,(t,u)=>{move(id,gx,gy,angle,f0-used*t);const y=drawFlask(vol0+2*t,col0);setStream(...spout,266,286,u,'#d3e8e4');$('streamInside').setAttribute('d','M266 287V'+y);$('streamInside').setAttribute('opacity',.55*Math.min(1,u*10,(1-u)*10));ripple(266,y,u*3%1)})}
 stopFX();
 await motion(id,gx+112,Math.min(home.y-90,gy+25),0,410);await motion(id,home.x,home.y-100,0,370);await motion(id,home.x,home.y,0,360);
}
async function newFlask(ready){
 note(ready?T.fresh:T.swap);const v0=v;
 await tween(400,t=>{$('titration').setAttribute('transform','translate('+lerp(266,70,t)+' 286)');$('titration').setAttribute('opacity',1-t);level(v0*(1-t))});
 v=0;if(ready){drawFlask(27.1,WINE);const id=sample()==='hard'?'water':'filtrate',o=vessel[id];move(id,o.x,o.y,0,id==='water'?Math.max(.42,o.f-.08):Math.max(.05,o.f-.17))}else drawFlask(0,CLEAR);
 await tween(470,t=>{$('titration').setAttribute('transform','translate('+lerp(70,266,t)+' 286)');$('titration').setAttribute('opacity',t)});
}
async function runColumn(){
 await columnPour();note(T.exch);
 $('columnValve').setAttribute('transform','rotate(90 0 215)');
 for(let i=1;i<=9;i++){const y=429-i*7;await drop(744,290,744,y,'#d3ebf2',160);move('filtrate',744,303,0,.55*i/9);ripple(744,y,.2)}
 $('columnValve').setAttribute('transform','');$('columnWet').setAttribute('opacity',.08);stopFX();
 await newFlask(false)
}
async function titrate(){
 const add=amount(),next=v+add,from=v,before=flaskColor,target=stageColor[stage(next)],vol=flaskVol,turn=t=>$('valve').setAttribute('transform','rotate('+90*t+' 266 222)');
 const show=t=>{level(lerp(from,next,t));$('reading').textContent=mL(lerp(from,next,t))+' mL';return drawFlask(vol+add/10*t,colorMix(before,target,t))};
 note(T.open);await tween(160,turn);
 if(add>10){fx('buffer');$('stream').setAttribute('stroke','#cfe8f0');$('stream').setAttribute('stroke-width',2.4);await tween(1700,(t,u)=>{const y=show(t);for(const k of ['stream','streamCore']){$(k).setAttribute('d','M266 259V'+y);$(k).setAttribute('opacity',Math.min(1,u*12,(1-u)*12)*.85)}ripple(266,y,u*5%1)});$('stream').setAttribute('stroke-width',5.5)}
 else{const n=add>3?3:1;for(let i=1;i<=n;i++){await drop(266,259,266,286,'#d6eef5',160);await drop(266,287,266,drawFlask(flaskVol,flaskColor)-1,'#d6eef5',170);show(i/n);await wait(50)}}
 await tween(160,t=>turn(1-t));stopFX();v=next
}
/* ---------- actions ---------- */
async function perform(work){
 quiet();if(enabled&&context?.state==='suspended')context.resume().catch(audioFail);
 setBusy(true);say();$('feedback').textContent='';updateSoundControls();let ok=true;
 try{await work()}catch(err){console.error(err);ok=false}
 finally{setBusy(false);render();updateSoundControls();if(!ok)note(T.nErr)}
 return ok
}
async function act(){
 if(busy)return;
 if(!initialized){guide(true);return}
 if(s===LAST){if(!solved.removed)openCalc();else if(quizDone)location.reload();else openQuiz();return}
 const id=kinds[s];
 if(id==='tap'){if(v>=100)return;const was=stage(),from=v;if(await perform(titrate)&&(stage()!==was||(from===0&&stage()!=='wine')))guide();return}
 if(await perform(async()=>{if(id==='column')await runColumn();else if(id==='water'||id==='filtrate')await pipette(id);else await pour(id);s++;if(isTap())dose=s===9?1:10}))guide()
}
async function record(){
 if(busy||!isTap())return;if(!initialized){guide(true);return}
 const end=endpoint[sample()],list=reads[sample()];
 if(v<end){say(v===0?'fbZero':'fbNot');render();return}
 if(v>end+1){const extra=((v-end)/10).toFixed(1);if(await perform(()=>newFlask(true))){say('fbOver',extra);render();guide(false,'over')}return}
 const kept=v;list.push(kept);
 if(list.length===1){if(await perform(async()=>{await newFlask(true);s++;dose=1})){say('fbOk',mL(kept));render();guide()}}
 else{s++;say('fbPair',...list.map(mL));render();drawCalc();guide()}
}
for(const id of ['water','buffer','ebt','tap','column','filtrate']){
 const el=$(id);
 el.addEventListener('click',()=>{if(isActive(id))act();else if(!busy&&s<LAST)note(T.nNext+T.s[s][0])});
 el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();if(isActive(id))act()}})
}
$('lid').onclick=()=>{if(isActive('water'))act()};$('action').onclick=act;$('record').onclick=record;
for(const n of [10,1])$('dose'+n).onclick=()=>{if(!busy){dose=n;render()}};
$('lang').onclick=()=>{if(busy)return;lang=lang==='en'?'hi':'en';quiet();applyLang();if(initialized)guide()};
/* ---------- calculation the learner fills in ---------- */
const el=(tag,props={},...kids)=>{const e=Object.assign(document.createElement(tag),props);e.append(...kids);return e};
const sum=k=>reads[k][0]+reads[k][1];
const tries={};
function tasks(){
 const both=k=>reads[k].length===2,H=both('hard')?2*sum('hard'):null,R=both('treated')?2*sum('treated'):null,mean=k=>(sum(k)/20).toFixed(2);
 return [
  {key:'hard',name:T.q1,unit:'mg/L',lock:H===null&&T.lockA,info:()=>T.mean(...reads.hard.map(mL),mean('hard')),answer:H,tol:1,hint:T.hint12,work:()=>`${mean('hard')} × 1000 ÷ 25 = ${H} mg/L`},
  {key:'treated',name:T.q2,unit:'mg/L',lock:R===null&&T.lockB,info:()=>T.mean(...reads.treated.map(mL),mean('treated')),answer:R,tol:.5,hint:T.hint12,work:()=>`${mean('treated')} × 1000 ÷ 25 = ${R} mg/L`},
  {key:'removed',name:T.q3,unit:'%',lock:(solved.hard===undefined||solved.treated===undefined)&&T.lockC,info:()=>'',answer:H&&R?+((H-R)/H*100).toFixed(1):null,tol:.5,hint:T.hint3,work:()=>`(${H} − ${R}) ÷ ${H} × 100 = ${((H-R)/H*100).toFixed(1)}%`}
 ]
}
const number=t=>{const c=t.trim().replace(/[०-९]/g,d=>'०१२३४५६७८९'.indexOf(d)).replace(',','.').replace(/\s*(mg\/L|%)$/i,'');return c===''?NaN:Number(c)};
function drawCalc(focusKey){
 const box=$('tasks');box.replaceChildren(...tasks().map((q,i)=>{
  const card=el('div',{className:'task'},el('b',{textContent:(i+1)+'. '+q.name}));
  if(q.lock){card.append(el('p',{textContent:q.lock}));return card}
  if(q.info())card.append(el('p',{textContent:q.info()}));
  if(solved[q.key]!==undefined){card.append(el('p',{className:'ok',textContent:'✓ '+T.right+': '+q.work()}));return card}
  const input=el('input',{type:'text',inputMode:'decimal',id:'in-'+q.key,autocomplete:'off'}),msg=el('p',{className:'warn'});input.setAttribute('aria-label',q.name+' '+q.unit);msg.setAttribute('role','status');
  const done=()=>{solved[q.key]=q.key==='removed'?q.answer.toFixed(1):q.answer;render();drawCalc(true)};
  const row=el('form',{className:'answer'},input,el('span',{textContent:q.unit}),el('button',{textContent:T.check}));
  const reveal=el('button',{type:'button',textContent:T.show,hidden:(tries[q.key]||0)<2,onclick:done});row.append(reveal);
  row.onsubmit=e=>{e.preventDefault();const n=number(input.value);if(Number.isNaN(n)){msg.textContent=T.nan;return}
   if(Math.abs(n-q.answer)<=q.tol+1e-9)return done();
   tries[q.key]=(tries[q.key]||0)+1;msg.textContent=q.hint;reveal.hidden=tries[q.key]<2;input.select()};
  card.append(row,msg);return card}));
 $('calcQuiz').hidden=s!==LAST||solved.removed===undefined;
 if(focusKey)(box.querySelector('input')||$('calcQuiz')).focus()
}
function openCalc(){drawCalc();calc.showModal()}
$('openCalc').onclick=openCalc;$('calcQuiz').onclick=()=>{calc.close();openQuiz()};
/* ---------- quiz ---------- */
let qi=0,score=0,chosen=null,order=[];
const shuffle=()=>{order=TEXT.en.quiz.map(()=>{const a=[0,1,2];for(let i=2;i>0;i--){const j=pick(0,i);[a[i],a[j]]=[a[j],a[i]]}return a})};
function openQuiz(){qi=0;score=0;chosen=null;shuffle();drawQuiz();if(!quiz.open)quiz.showModal()}
function drawQuiz(){
 const box=$('quizBody'),all=T.quiz,n=all.length;
 if(qi>=n){box.replaceChildren(el('h2',{textContent:T.score(score,n)}),el('div',{className:'answer'},el('button',{textContent:T.retry,onclick:openQuiz}),el('button',{className:'main',textContent:T.back,onclick:()=>quiz.close()})));return}
 const [q,opts,why]=all[qi];
 const buttons=order[qi].map(i=>{const b=el('button',{className:'option',textContent:opts[i],disabled:chosen!==null,onclick:()=>{chosen=i;if(i===0)score++;drawQuiz();$('quizNext').focus()}});if(chosen!==null&&i===0){b.classList.add('good');b.textContent='✓ '+opts[i]}else if(chosen===i){b.classList.add('bad');b.textContent='✗ '+opts[i]}return b});
 box.replaceChildren(el('p',{textContent:T.qn(qi+1,n)}),el('h2',{textContent:q}),...buttons);
 if(chosen!==null)box.append(el('p',{className:chosen===0?'ok':'warn',textContent:(chosen===0?T.yes:T.no)+why}),el('button',{id:'quizNext',className:'main',textContent:qi===n-1?T.finish:T.next,onclick:()=>{qi++;chosen=null;if(qi===n){quizDone=true;render()}drawQuiz()}}))
}
drawFlask(0,CLEAR);applyLang();
