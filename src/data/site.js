export const nav = ['About','Programs','Trainers','Membership','Schedule','Gallery','Blog','Tools','Contact']
export const notice = 'Concept project by MANI10X. Fictional gym, created to showcase our work.'
const p = (name,cat,level,style,who,text) => ({name,cat,level,style,who,text})
export const programs = [
 p('Strength','Strength','All levels','Coached small group','Anyone who wants to get stronger','Learn the main lifts with patient, technique-first coaching.'),
 p('Cardio','Cardio','Beginner','Steady intervals','People building stamina','Bikes, rowers and treadmills at a pace you set.'),
 p('HIIT','Cardio','Intermediate','Timed circuits','Those who like short, hard sessions','Work and rest blocks that keep you moving.'),
 p('Yoga','Mind & Body','All levels','Guided flow','Anyone seeking balance','Breath-led movement to slow down and stretch out.'),
 p('Mobility','Mind & Body','All levels','Slow guided drills','Desk workers and lifters','Practise comfortable, controlled range of motion.'),
 p('Boxing','Cardio','Beginner','Pad and bag rounds','People who want a skill','Footwork and combinations, no sparring required.'),
 p('Functional Training','Strength','Intermediate','Circuit stations','People who want all-round fitness','Practical movement patterns trained together.'),
 p('Beginner Foundations','Strength','Beginner','Guided small group','First-time gym goers','A calm introduction to the gym.')]
export const slug = n => n.toLowerCase().replace(/ /g,'-')
export const plans = [
 {name:'Starter',monthly:999,quarterly:2699,features:['Gym floor access','Intro session']},
 {name:'Active',monthly:1699,quarterly:4599,features:['Gym floor access','Intro session','Group classes','Personal plan']},
 {name:'Complete',monthly:2699,quarterly:7299,features:['Gym floor access','Intro session','Group classes','Personal plan','1:1 coaching']},
 {name:'Total',monthly:3499,quarterly:9499,features:['Gym floor access','Intro session','Group classes','Personal plan','1:1 coaching','Monthly guest pass']}]
export const trainers = [['Aarav','Strength','Sample coach who keeps cues simple.'],['Meera','Yoga and mobility','Sample coach with a calm, steady style.'],['Kabir','Boxing','Sample coach who makes drills fun.'],['Isha','HIIT and cardio','Sample coach who scales every circuit.'],['Rohan','Foundations','Sample coach who enjoys first sessions.'],['Sana','Mobility','Sample coach who focuses on control.']]
export const days = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun']
export const timetable = days.map((d,i)=>({day:d,morning:['Strength','Yoga','HIIT','Mobility','Functional Training','Boxing','Yoga'][i],evening:['Boxing','Cardio','Beginner Foundations','HIIT','Strength','Cardio','Mobility'][i]}))
export const faqs = [['Can beginners join?','Yes. Every program can be adjusted to where you are now.'],['Can I try before joining?','Use the Contact page to request a free trial (concept demo).'],['What should I bring?','Comfortable clothes, clean training shoes, water and a towel.'],['Are these prices real?','No. All pricing is sample content.'],['Are timings flexible?','The sample schedule has morning and evening classes.'],['Do I need a personal plan?','No, but it helps you train with a clear direction.']]
export const posts = [
 {slug:'first-week',title:'Your first week at a gym',body:['Start lighter than you think you need to. Learn the movements first.','Pick days you can actually keep, and leave rest days between harder sessions.']},
 {slug:'warm-up',title:'A simple warm-up habit',body:['Begin with a few minutes of easy movement.','Then rehearse your first exercise with little or no weight.']},
 {slug:'consistency',title:'Making training a routine',body:['Put sessions in your calendar like any other appointment.','Write down what you did so the next visit has a starting point.']}]
