// © 2010–2026 Kip M. Twitchell and Abby Twitchell Platt. All rights reserved. See ../LICENSE.md.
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
