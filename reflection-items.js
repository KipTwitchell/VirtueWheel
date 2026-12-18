const positions=[
 ['Loving','Caring','#ed192c','white'],['Gentle','Meek','#ef4023','black'],['Humble','Teachable','#f16c22','black'],['Patient','Peaceful','#f99b36','black'],['Hopeful','Optimistic','#f4ec19','black'],['Joyful','Cheerful','#aecf36','black'],['Virtuous','Principled','#229347','white'],['Bold','Courageous','#298e80','white'],['Confident','Faithful','#404da5','white'],['Diligent','Responsible','#422880','white'],['Honest','Realistic','#662267','white'],['Respectful','Reverent','#c54596','white']
];
const vices=[
 ['Unstable','Lustful'],['Diffident','Shrinking'],['Subservient','Fearful'],
 ['Derelict','Callous'],['Delusional','Hollow'],['Frivolous','Gluttonous'],
 ['Prideful','Self-righteous'],['Overbearing','Despotic'],['Presumptuous','Arrogant'],
 ['Compulsive','Controlling'],['Cruel','Despairing'],['Merciless','Fanatical']
];
const beliefs = [
 ['Insufficient','I am not good enough.','My need to grow is part of being human. I can love and be loved while I grow.',"A supervisor asks you to revise one paragraph. You take it as proof that you are not good enough for the job."],
 ['Rejected','I do not belong.','I can accept correction and still belong.',"Friends get together without you. You assume there is no place for you in the group."],
 ['Worthless','I do not matter.','My weaknesses leave room to grow. My capacity for growth gives me worth.',"Your suggestion goes unnoticed at a meeting. You conclude that your presence makes no difference."],
 ['Abandoned','No one loves me.','Even when I feel cast off, I can exercise agency and grow.',"Someone close to you cancels a visit. You take it as a sign that nobody loves you."],
 ['Empty','I have nothing.','My need for replenishment gives me a reason to seek hope grounded in truth.',"You lose a job you cared about. Looking at what remains, you feel you have nothing to build on."],
 ['Broken','I will always be broken.','I can offer the Savior a broken heart and receive the possibility of becoming whole.',"You fall back into a habit you hoped to leave behind. You decide you will always be broken."],
 ['Privileged','I am right.','Privilege carries a responsibility to extend grace and care.',"A colleague points out a flaw in your plan. You dismiss it because you assume your judgment must be right."],
 ['Entitled','I deserve more.','The power to act for good brings accountability for what I do.',"Your team divides a reward evenly. You feel owed a larger share because you see your work as more deserving."],
 ['Exceptional','I am better.','I can use my particular gifts in the service of others.',"You learn a skill faster than a coworker and start thinking that makes you a better person."],
 ['Alone','It is all up to me.','I can draw strength from solitude and still call on my community.',"You face a family problem and keep it to yourself, convinced you have to handle it alone."],
 ['Dependent','I need this.','I can acknowledge what I need and build relationships of mutual support.',"A friend takes longer than usual to reply. You feel you need their reassurance before you can be okay."],
 ['Damned','Nothing will ever change.','I can turn to God and begin to change again.',"An old conflict flares up again. You decide nothing between you will ever change."]
];
const virtueNames=['Love','Meekness','Humility','Patience','Hope','Joy','Principle','Courage','Faith','Diligence','Honesty','Reverence'];
// Each row follows clockwise order. Pair rows start with the first six slices.
const practices = [
'Kind|I made time for someone who seemed left out.|Courteous|I listened without interrupting when I disagreed.|Helpful|I asked what would help before stepping in.|Compassionate|I stayed with someone in distress when I could not fix the problem.|Generous|I shared something of mine to meet a need.',
'Gentle|I kept my voice gentle when criticized.|Peacemaker|I helped people in a disagreement hear each other.|Contrite|I apologized for a hurt I caused.|Forgiving|I resisted bringing up a past wrong to win an argument.|Mild|I named a concern without belittling anyone.',
'Teachable|I changed my approach after hearing a correction.|Modest|I gave others credit for their share of a success.|Respectful|I sought advice from someone with less authority than I have.|Willing|I tried a suggestion that challenged my assumptions.|Humble|I admitted when I needed help.',
'Peaceable|I gave someone time to finish a difficult explanation.|Calm|I paused before responding to a frustrating delay.|Long-suffering|I kept treating someone kindly through repeated setbacks.|Still|I let a moment of silence stand without demanding an answer.|Waiting|I gave someone the time we agreed on before checking again.',
'Hopeful|I identified a possibility that remained after a setback.|Creative|I tried a different route when my first plan failed.|Trusting|I gave someone a fresh opportunity after seeing signs of change.|Positive|I pointed out progress during a difficult stretch.|Optimistic|I took a small step toward an uncertain but possible outcome.',
'Cheerful|I shared a moment of delight with someone.|Friendly|I welcomed someone new into a conversation.|Glad|I celebrated someone else’s success when I also wanted that opportunity.|Hospitable|I made room for someone to join an activity I enjoyed.|Joyful|I stopped to enjoy something good during a hard day.',
'Fair|I used the same standard for myself that I applied to others.|Responsible|I repaired the part of a mistake that was mine.|Proportionate|I limited my criticism to what the evidence showed.|Principled|I honored a standard when breaking it would have benefited me.|Exemplary|I practiced what I asked others to do.',
'Brave|I spoke up for someone at risk of being treated unfairly.|Bold|I raised a difficult issue despite possible disapproval.|Strong|I held a necessary boundary under pressure.|Valiant|I took a personal risk to protect something important.|Honorable|I owned a mistake even when it could cost me.',
'Faithful|I acted on a commitment before I knew the outcome.|Loyal|I stood by someone through a period of uncertainty.|Steadfast|I continued a practice grounded in my convictions during doubt.|Trusting|I relied on someone who had earned my trust.|Devoted|I gave time to something I believe in without assurance of success.',
'Responsible|I followed through on commitments even after others forgot them.|Watchful|I noticed an emerging problem before someone asked me to address it.|Industrious|I used an unexpected opening to advance important work.|Persevering|I returned to a difficult problem after an unsuccessful attempt.|Self-controlled|I kept working on a responsibility when something more appealing came along.',
'Truthful|I shared an inconvenient fact with someone affected by it.|Trustworthy|I corrected a misunderstanding that worked in my favor.|Realistic|I revised a plan when the facts changed.|Studious|I checked a claim before passing it on.|Honest|I distinguished what I knew from what I was guessing.',
'Reverent|I treated something another person held sacred with care.|Grateful|I thanked someone for a specific contribution.|Solemn|I gave a significant moment my full attention.|Sincere|I honored a confidence someone entrusted to me.|Prayerful|I made time for prayer or quiet reflection before an important choice.'
].map(row=>row.split('|'))
const together = [
'I held a fair boundary while listening to the need behind a request.|I corrected a specific mistake while showing care for the person.|I took responsibility for my part without condemning myself.',
'I raised a risky concern in a gentle voice.|I protected someone under pressure without insulting the other person.|I listened to objections while standing by a necessary boundary.',
'I revised my methods while remaining faithful to a commitment.|I admitted uncertainty while acting on justified trust.|I sought correction while pursuing something I believe in.',
'I kept preparing while giving someone time to decide.|I stopped pushing when further effort would interfere with another person’s progress.|I met my own responsibilities while waiting for circumstances to change.',
'I acknowledged a loss while looking for a realistic next step.|I described a promising possibility without overstating the evidence.|I revised an unrealistic plan while keeping a worthwhile goal in sight.',
'I welcomed a happy moment while respecting someone else’s grief.|I celebrated an achievement while honoring those who made it possible.|I shared humor while protecting something another person held sacred.'
]
const risks = [
'I withdrew care when my feelings changed.|I put my desire for closeness ahead of another person’s boundaries.',
'I kept a concern to myself because I doubted my voice mattered.|I backed away when someone needed me to speak.',
'I agreed against my judgment to keep someone’s approval.|I avoided feedback because I feared what I might hear.',
'I let an agreed deadline pass without taking my part seriously.|I dismissed another person’s distress over a delay.',
'I treated a hoped-for outcome as certain despite contrary evidence.|I offered reassurance I had no grounds to give.',
'I made light of something painful to someone else.|I pursued more pleasure at the expense of a responsibility.',
'I excused myself from a standard I expected others to meet.|I treated a disagreement as proof of someone else’s moral failure.',
'I talked over objections to get my way.|I used my authority to deny others a choice that belonged to them.',
'I assumed someone would support my plan without asking.|I dismissed a correction because I trusted my judgment more than theirs.',
'I kept working past a sensible stopping point despite the cost.|I took over someone else’s work because I wanted it done my way.',
'I used a true statement to wound someone.|I treated one disappointment as proof there was no way forward.',
'I withheld compassion when someone fell short of a value I hold sacred.|I pressured others to show devotion in exactly the way I do.'
]
const schemaItems = [
'I felt I had to earn affection by getting things right.|I read a small correction as a verdict on my worth.|I hid unfinished work to keep others from seeing my limitations.',
'I felt there was no place for me in a group.|I took a missed invitation as a sign I was unwanted.|I stayed away rather than risk being left out.',
'I felt my contribution had no value.|I took an overlooked idea as evidence that I did not matter.|I deferred a decision because I thought my view counted for nothing.',
'I felt nobody cared whether I was there.|I read a delayed reply as a loss of affection.|I withdrew to see if anyone would come looking for me.',
'I felt I had nothing left to draw on.|After a loss I struggled to see any resources remaining.|I passed up a small beginning because it seemed like nothing.',
'I felt permanently damaged by a mistake.|I saw a setback as proof that healing was impossible.|I declined an opportunity for happiness because I felt too broken.',
'I assumed my judgment deserved the last word.|I interpreted disagreement as a failure to understand me.|I ended a discussion without examining the other view.',
'I felt owed more than my agreed share.|I saw an equal division as a personal slight.|I claimed an exception without considering its cost to others.',
'I felt my abilities made me more valuable than others.|I took quick success as evidence of superiority.|I passed over someone’s help because I felt above it.',
'I felt solely responsible for making things work.|I took silence as a sign I would have to do everything myself.|I took on work others could have done because I felt I had no backup.',
'I felt I could not cope without one particular source of support.|I saw a delay in reassurance as a reason I could not proceed.|I put a decision on hold until I had someone’s approval.',
'I felt that nothing could ever change.|I saw a recurring conflict as proof that repair was impossible.|I stopped trying to make amends because I saw no possibility of change.'
]
const experiments = [
'Let someone see a work in progress and ask for one specific correction.',
'Name a concern gently and stay for the response.',
'Offer one idea and invite someone to improve it.',
'Ask for a time to reconnect and give the other person that time.',
'Take stock of one resource you still have and use it for a small next step.',
'Share a moment of joy with someone who knows what still hurts.',
'Ask how the same standard would apply if your roles were reversed.',
'Invite the other person to describe a fair share before you claim yours.',
'Use a strength to help someone carry out their own idea.',
'Agree on one task someone else will own and leave it with them until the agreed check-in.',
'Name the support you need and offer one way you can help in return.',
'Take one step toward repair while leaving the other person free to respond.'
]
