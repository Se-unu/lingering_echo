# -*- coding: utf-8 -*-
"""给 data-oracle.js 的 156 句注入英文 upEn / revEn。
客观陈述式判断，与中文对应，不用第二人称。
以中文 up/rev 原文为唯一锚点。
"""
import re, io, shutil, os

SRC = r"D:/WorkBuddy/2026-12-01-17-33-46/tarot/data-oracle.js"

# (中文 up, 中文 rev, upEn, revEn)
DATA = [
# 大阿卡纳
("现在适合行动，宜果断前行。","此时宜先审慎，看清脚下再作行动。",
 "It is favorable to act now, with decisiveness.","It is better to proceed with caution, looking before stepping."),
("条件已经具备，宜付诸行动。","宜谨言，避免把话说成事实。",
 "The conditions are ready; it is favorable to act.","It is better to be careful with words, not to mistake speech for fact."),
("此时宜静听，不宜多言。","答案已了然于心，只是尚未承认。",
 "It is better to listen now, not to speak much.","The answer is already clear within; it has simply not been admitted."),
("宜先照顾基本所需。","给予过多，反致耗损。",
 "It is better to attend to basic needs first.","Giving too much brings depletion instead."),
("宜立规矩，并一视同仁。","宜适度放宽，不必过于严苛。",
 "It is favorable to set rules and apply them equally.","It is better to relax somewhat, without being too strict."),
("宜向有经验者求教。","此规则并不适用于当下处境。",
 "It is favorable to seek counsel from the experienced.","This rule does not fit the present situation."),
("宜作出选择，且不反复。","此时进退两难，两边皆无所获。",
 "It is favorable to make a choice and not waver.","One is caught between advance and retreat, gaining nothing on either side."),
("宜向前行进，不宜回头。","方向尚未明确，不宜贸然加速。",
 "It is favorable to move forward, not to look back.","The direction is not yet clear; it is better not to rush ahead."),
("宜以柔克刚，轻巧反而能成。","不宜强求，否则适得其反。",
 "It is favorable to overcome force with gentleness; lightness succeeds.","It is better not to force things, or the result will backfire."),
("宜独处静思。","宜结束独处，重新回到人群。",
 "It is favorable to be alone and reflect.","It is favorable to end the solitude and return to others."),
("时机已到，宜挺身而出。","不宜死守既有位置。",
 "The time has come; it is favorable to step forward.","It is not favorable to cling to the current position."),
("宜先权衡清楚，再作判断。","宜公平对待自己，不必一味退让。",
 "It is better to weigh things clearly before judging.","It is favorable to treat oneself fairly, not always to yield."),
("换一个角度，问题便能解开。","宜放下执念，不必继续悬着。",
 "The problem resolves when viewed from another angle.","It is better to let go of the attachment, not to keep hanging on."),
("宜了结此事，画上句点。","事已终结，不宜再作挽回。",
 "It is favorable to bring the matter to a close.","The matter is already ended; it is not favorable to try to retrieve it."),
("宜放缓步调，适度即可。","此时或过或不及，宜重新调整。",
 "It is favorable to slow the pace; moderation suffices.","It is now either too much or too little; it is better to readjust."),
("宜先正视自己的渴望。","束缚并非外在，宜自行松脱。",
 "It is better to face one's own desire first.","The bond is not external; it is better to loosen it oneself."),
("宜任其倾覆，推倒重来。","不宜久留于废墟之中。",
 "It is favorable to let it collapse and begin again.","It is not favorable to linger among the ruins."),
("境况终将好转。","希望仍在，宜抬头看见。",
 "The situation will eventually improve.","Hope remains; it is better to look up and see it."),
("看不清时，宜暂缓行动。","迷雾将散，不必恐惧。",
 "When unclear, it is better to hold off acting.","The fog will lift; there is no need for fear."),
("此时宜展露喜悦。","光仍在，只是尚未抬头。",
 "It is favorable now to show joy.","The light is still there; one has simply not looked up."),
("宜回应召唤，不宜再回避。","不宜再自我苛责。",
 "It is favorable to answer the call, not to avoid it further.","It is not favorable to keep blaming oneself."),
("此一循环已近完成。","只差最后一步，不宜就此停住。",
 "This cycle is nearly complete.","Only the last step remains; it is not favorable to stop here."),
# 权杖
("宜点燃热情，付诸行动。","火候未到，宜再等候。",
 "It is favorable to kindle passion and act.","The time is not yet ripe; it is better to wait."),
("宜放眼长远，不拘于眼前。","前景可见，出路尚未打开。",
 "It is favorable to take the long view, not to be bound by the present.","The prospect is visible; the way out is not yet open."),
("宜静候成果归来。","时机未到，不宜急于求成。",
 "It is favorable to await the return of results.","The time is not yet ripe; it is not favorable to rush for results."),
("宜稍作休整。","此地并非归处。",
 "It is favorable to rest a while.","This place is not the destination."),
("宜坦诚交锋，说开便能澄清。","彼此所言并非同一件事，不宜相争。",
 "It is favorable to confront honestly; speaking out brings clarity.","What each says is not the same thing; it is not favorable to quarrel."),
("宜接受这份认可。","掌声并非全部，宜勿执著。",
 "It is favorable to accept this recognition.","Applause is not everything; it is better not to cling to it."),
("此位置值得坚守。","宜适时撤离，不必恋战。",
 "This position is worth holding.","It is favorable to withdraw in time, not to linger in the fight."),
("事将成，宜耐心。","方向已偏，宜停步校准。",
 "The matter is nearing completion; it is favorable to be patient.","The direction has gone astray; it is better to stop and correct it."),
("宜再坚持一段。","可以放下戒备了。",
 "It is favorable to hold on a little longer.","It is now possible to lower one's guard."),
("已近终点，宜再支撑片刻。","宜卸下部分负担。",
 "The end is near; it is favorable to hold on a moment more.","It is favorable to lay down part of the burden."),
("宜亲身尝试，拙朴之法最稳。","不宜只想，宜动手实践。",
 "It is favorable to try it oneself; the plain way is the surest.","It is not favorable only to think; it is better to act."),
("宜奋力向前。","宜先停步，看清方向。",
 "It is favorable to press forward with vigor.","It is better to stop first and see the direction."),
("宜展现本色，本自明亮。","宜收敛锋芒，免伤及他人。",
 "It is favorable to show one's true colors, which are bright by nature.","It is favorable to temper one's edge, so as not to hurt others."),
("宜自行定夺。","宜先蓄力，不宜硬撑。",
 "It is favorable to decide for oneself.","It is better to gather strength first, not to force through."),
# 圣杯
("宜坦然接纳，不必过度分析。","宜暂不打开，缓一缓。",
 "It is favorable to accept openly, without over-analyzing.","It is better not to open it yet; take it slowly."),
("宜坦诚相告，对方亦有此意。","关系并不对等，早已察觉。",
 "It is favorable to speak honestly; the other feels the same.","The relationship is not equal; this was long noticed."),
("宜与朋友分担，不宜独扛。","热闹之中，也可能孤独。",
 "It is favorable to share with friends, not to bear it alone.","Even amid company, one may be lonely."),
("宜抬头看见，正有人相助。","所求就在前方，不宜视而不见。",
 "It is favorable to look up and see; someone is offering help.","What is sought lies ahead; it is not favorable to ignore it."),
("宜回顾，仍有未倾覆之物。","宜转身，不宜原地旁观。",
 "It is favorable to look back; something has not yet toppled.","It is favorable to turn around, not to stand by watching."),
("宜回望过去，并无不可。","不宜停滞于此。",
 "It is acceptable to look back at the past.","It is not favorable to remain stuck here."),
("宜择一而行。","皆是幻象，不宜轻取。",
 "It is favorable to choose one and go with it.","All are illusions; it is not favorable to grasp casually."),
("宜离去。","半走半留，最为疲惫。",
 "It is favorable to depart.","Half leaving and half staying is the most exhausting."),
("已足够，不必更多。","尚差一点，心中自知。",
 "It is already enough; no more is needed.","Something is still lacking; the heart knows it."),
("并不孤单，有人相伴。","宜把话挑明，不宜压抑。",
 "One is not alone; there is company.","It is favorable to speak plainly, not to suppress."),
("有新的念头，宜予保留。","不宜把幻想当作现实。",
 "There is a new idea; it is favorable to keep it.","It is not favorable to take fantasy for reality."),
("宜静候，来者自会到来。","言语动听，人却未至。",
 "It is favorable to wait; the one who comes will come.","The words are sweet, but the person has not arrived."),
("宜先安顿自己。","不宜盛得太满，恐有溢出。",
 "It is favorable to settle oneself first.","It is not favorable to fill too full, lest it overflow."),
("宜保持平稳。","不宜压抑，恐有渗漏。",
 "It is favorable to stay steady.","It is not favorable to suppress, lest there be leakage."),
# 宝剑
("宜一次说清。","言语宜留余地，出口难收。",
 "It is favorable to say it clearly, once.","It is better to leave room in words; once spoken they are hard to take back."),
("时机未到，宜暂不决断。","宜睁开眼睛，正视现实。",
 "The time is not yet ripe; it is better not to decide yet.","It is favorable to open one's eyes and face reality."),
("宜直面疼痛，不必强忍。","伤口会愈合，不宜反复揭开。",
 "It is favorable to face the pain, not to endure it by force.","The wound will heal; it is not favorable to reopen it."),
("宜休息，暂时无为。","不宜久卧，以免消沉。",
 "It is favorable to rest, doing nothing for now.","It is not favorable to lie long, lest one sink into apathy."),
("争胜之后，或只剩一人。","宜先行和解。",
 "After winning the contest, one may be left alone.","It is favorable to reconcile first."),
("宜前行，带着伤亦可。","不宜把过往也一并背负。",
 "It is favorable to move on, even carrying the wound.","It is not favorable to carry the past along too."),
("宜直行，绕无可绕。","已被看穿，宜坦然承认。",
 "It is favorable to go straight; there is no way around.","It has been seen through; it is favorable to admit it plainly."),
("束缚本是松的，宜自行解开。","困住自身的，始终是自己。",
 "The bonds are loose; it is favorable to untie them oneself.","What confines one has always been oneself."),
("长夜终会过去。","不宜在深夜反复思量。",
 "The long night will pass.","It is not favorable to dwell on it in the deep night."),
("已至谷底，不会再更糟。","宜起身，天将亮。",
 "It has reached the bottom; it cannot get worse.","It is favorable to rise; dawn is near."),
("宜探明实情，不宜臆测。","疑心过重。",
 "It is favorable to learn the truth, not to speculate.","The suspicion is too heavy."),
("宜直言。","话一出口，便难收回。",
 "It is favorable to speak directly.","Once words are out, they are hard to take back."),
("看清即可，不必说破。","不宜把心也一并冻结。",
 "It is enough to see clearly; there is no need to say it.","It is not favorable to freeze the heart too."),
("宜依规矩行事。","不宜过于强硬，恐有折损。",
 "It is favorable to act by the rules.","It is not favorable to be too rigid, lest there be breakage."),
# 星币
("宜播种，付诸实践。","宜先整地，不宜急于收成。",
 "It is favorable to sow and put into practice.","It is better to prepare the ground first, not to rush the harvest."),
("宜维持当前节奏。","宜择一放下，否则两头皆难顾。",
 "It is favorable to keep the current rhythm.","It is favorable to let one go, or neither can be tended."),
("宜与人合作，独力难成。","已被看见，不宜回避。",
 "It is favorable to cooperate; alone it is hard to succeed.","One has been seen; it is not favorable to avoid it."),
("宜稍作松手。","略作给予，反而轻松。",
 "It is favorable to loosen one's grip a little.","Giving a little brings ease instead."),
("宜前去叩门，门后有光。","不宜久立于风雪之中。",
 "It is favorable to go and knock; there is light behind the door.","It is not favorable to stand long in the wind and snow."),
("给或取，宜说明白。","天平已经失衡。",
 "Whether giving or taking, it is favorable to make it clear.","The balance has already tipped."),
("宜再等待，事物在生长。","它的生长慢于预期。",
 "It is favorable to wait more; the thing is growing.","Its growth is slower than expected."),
("宜持续精进，成果将成。","不宜偷工，否则有损。",
 "It is favorable to keep refining; the result will come.","It is not favorable to cut corners, or there will be loss."),
("自身已足够。","园圃虽好，无人共赏。",
 "Oneself is already sufficient.","The garden is fine, but there is no one to share it."),
("此事可望长久。","根基已断，不宜再佯装完好。",
 "This matter may last long.","The root is broken; it is not favorable to pretend wholeness."),
("宜学有所成，学至到底。","不宜只学不做。",
 "It is favorable to learn to completion, to the end.","It is not favorable to learn without doing."),
("守时即承诺。","不宜困于流程。",
 "Punctuality is a promise.","It is not favorable to be trapped in procedure."),
("宜安顿日常。","宜同时安顿自己。",
 "It is favorable to settle the daily routine.","It is favorable to settle oneself too."),
("宜使之落地。","不宜只剩数字。",
 "It is favorable to bring it to ground.","It is not favorable to leave only numbers."),
]

def main():
    with io.open(SRC, "r", encoding="utf-8") as f:
        js = f.read()

    bak = SRC + ".before_upen"
    if not os.path.exists(bak):
        shutil.copyfile(SRC, bak)

    count = 0
    for up_cn, rev_cn, upEn, revEn in DATA:
        idx = js.find('up:"%s"' % up_cn)
        if idx < 0:
            print("MISS up:", up_cn[:14]); continue
        end = js.find('"', idx + 4)
        if end < 0:
            print("MISS end up:", up_cn[:14]); continue
        if "upEn" in js[idx-20:idx]:
            print("SKIP upEn:", up_cn[:14]); continue
        js = js[:end+1] + ', upEn:"%s"' % upEn + js[end+1:]

        idx2 = js.find('rev:"%s"' % rev_cn)
        if idx2 < 0:
            print("MISS rev:", rev_cn[:14]); continue
        end2 = js.find('"', idx2 + 5)
        if end2 < 0:
            print("MISS end rev:", rev_cn[:14]); continue
        js = js[:end2+1] + ', revEn:"%s"' % revEn + js[end2+1:]
        count += 1

    with io.open(SRC, "w", encoding="utf-8") as f:
        f.write(js)
    print("injected:", count, "/", len(DATA))

if __name__ == "__main__":
    main()
