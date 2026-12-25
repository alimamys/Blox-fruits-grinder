// 5. ALL NIGHT - 12:30, 1:15...; they never shout, never break anything, they just ask. "Please. It's coming." Where's
// your mom now? "...She stopped looking." No wind behind them. The girl sings to Lily through the glass, says her name;
// Lily laughs and reaches for them. Their breath never fogs. 2:40: a heavy creak behind them - "Shh. Don't let it hear
// you." At three the girl puts her hand flat on the glass, looks behind her into the dark, and cries. "It's here." No.
import React from 'react';
import {Sarah} from '../components/characters/Cast';
import {Baby, Bouncer, Handprints, KitchenClock} from '../stick/canwe';
import {Person} from '../stick/goat';
import {clamp01, lerp, ramp, shot, Shots, useStick, type Shot} from '../stick/kit';
import {BackGlass, CloseGlass, closeHead, KIT, KN} from './common';
import {BOUNCE} from './No';

export const Night: React.FC = () => {
	const {f, t, at, end, talk} = useStick();
	const T = (id: string, k = 0) => at(id) + k * (end(id) - at(id));
	const t0 = at('time');
	const tCreak = at('creak') + 0.2;
	const tHand = at('sa_028_three') + 2.6;
	const tGone = T('sa_029_held', 0.7);
	const shots: Shot[] = [
		shot(0, 'kitchen_night', 3.4, 3.7, KN.clock, KN.clock, {tag: 'clock'}),
		shot(at('sa_020_asked'), 'kitchen_night', 1.05, 1.1, [1060, 580], [1100, 580], {tag: 'floor'}),
		shot(at('boy_004_comein'), 'glass_close', 1.15, 1.2, [900, 560], [900, 570], {tag: 'glass'}),
		shot(at('girl_004_coming'), 'glass_close', 1.2, 1.3, [1150, 560], [1180, 580], {tag: 'glass'}),
		shot(at('sa_021_threat'), 'kitchen_night', 2.0, 2.1, [900, 720], [900, 720], {tag: 'sit'}),
		shot(at('boy_005_stopped'), 'glass_close', 1.5, 1.6, [700, 600], [690, 610], {tag: 'glass'}),
		shot(at('sa_023_ear'), 'kitchen_night', 1.7, 1.8, [1500, 500], [1520, 500], {tag: 'ear'}),
		shot(at('sa_024_sang'), 'kitchen_night', 1.1, 1.15, [1150, 600], [1180, 600], {tag: 'floor'}),
		shot(at('sa_025_name'), 'kitchen_night', 2.2, 2.35, [900, 720], [900, 715], {tag: 'sit'}),
		shot(at('sa_026_laughed'), 'kitchen_night', 1.3, 1.35, [1180, 650], [1200, 650], {tag: 'floor'}),
		shot(at('sa_027_breath'), 'glass_close', 1.25, 1.4, [960, 640], [960, 660], {tag: 'glass'}),
		shot(at('creak'), 'glass_close', 1.0, 1.06, [960, 560], [960, 560], {tag: 'glass', shake: 2}),
		shot(at('sa_028_three'), 'glass_close', 1.2, 1.35, [1180, 600], [1200, 620], {tag: 'glass'}),
		shot(at('sa_029_held'), 'kitchen_night', 1.05, 1.1, [1060, 580], [1040, 580], {tag: 'floor'}),
	];
	const mins = (tt: number) => (tt < at('sa_020_asked') ? lerp(750, 795, clamp01((tt - t0) / 2.4)) : tt < tCreak ? lerp(800, 880, clamp01((tt - at('sa_020_asked')) / (tCreak - at('sa_020_asked')))) : lerp(880, 912, clamp01((tt - tCreak) / (at('quiet') + 2 - tCreak))));
	const world = (s: Shot) => {
		const sd = talk('sarah');
		const bt = talk('boy');
		const gt = talk('girl');
		const bh = closeHead('boy');
		const gh = closeHead('girl');
		if (s.tag === 'glass') {
			// after the creak both turn to look behind them, into the dark; the girl turns back to whisper
			const turnedB = t > tCreak + 0.15 && t < at('sa_028_three') - 0.2;
			const turnedG = t > tCreak + 0.15 && t < at('girl_005_shh') - 0.1;
			const lookBack = t > T('sa_028_three', 0.55) && t < at('girl_006_here');
			const handUp = t > tHand - 0.3;
			const sing = t > at('sa_024_sang') && t < end('sa_024_sang');
			return (
				<g>
					<CloseGlass
						f={f}
						id="nt_glass"
						wipe={{x: 960, y: bh.y + 10, r: 560, k: 1}}
						boy={{talk: bt.talk, viseme: bt.viseme, back: turnedB, look: t > at('boy_005_stopped') && t < end('boy_005_stopped') + 0.4 ? [-0.2, 0.7] : [0, 0], brows: 'flat'}}
						girl={{
							talk: gt.talk,
							viseme: gt.viseme,
							back: turnedG || lookBack,
							look: t > at('girl_004_coming') && t < end('girl_004_coming') ? [-1, 0] : [0, 0],
							brows: t > tCreak ? 'worried' : 'sad',
							mouth: t > at('girl_006_here') ? 'wobbly' : 'flat',
							tears: t > at('sa_028_three') ? 0.9 : 0,
							arms: t > at('girl_005_shh') && t < end('girl_005_shh') + 0.3 ? 'fingerLips' : handUp ? 'oneArmUp' : 'down',
							tilt: sing ? Math.sin(t * 2.2) * 6 : 0,
						}}
					/>
					{handUp ? <Handprints pts={[[gh.x + 190, gh.y - 40]]} s={2.2} k={ramp(t, tHand - 0.2, tHand + 0.2) * 0.9} /> : null}
				</g>
			);
		}
		const kidsGone = 1 - ramp(t, tGone, tGone + 1.2);
		const glass = <BackGlass f={f} id={`nt_${s.tag}`} wipe={{x: KN.split[0], y: 474, r: 110, k: 1}} kids={kidsGone > 0.02} boy={{opacity: kidsGone}} girl={{opacity: kidsGone, tilt: t > at('sa_024_sang') && t < end('sa_024_sang') ? Math.sin(t * 2.2) * 6 : 0}} />;
		const clock = <KitchenClock x={KN.clock[0]} y={KN.clock[1]} r={42} mins={mins(t)} frame={f} />;
		if (s.tag === 'clock') return clock;
		const cry = t > at('sa_024_sang') && t < T('sa_024_sang', 0.55) ? 1 : 0;
		const reach = s.tag === 'floor' && t > at('sa_026_laughed') && t < end('sa_026_laughed') + 0.4 ? ramp(t, T('sa_026_laughed', 0.3), T('sa_026_laughed', 0.5)) : 0;
		const holding = t > at('sa_029_held') - 0.2;
		if (s.tag === 'ear') {
			return (
				<g>
					{glass}
					{clock}
					<Bouncer x={BOUNCE.x} y={BOUNCE.y} s={1.05} frame={f} />
					<Person is={Sarah} name="sarah" x={1450} y={KIT.y} s={KIT.sarah} frame={f} turn={0.6} tilt={14} lean={6} look={[0, 0.3]} eyes="closed" brows="worried" mouth="flat" arms="down" />
				</g>
			);
		}
		// Sarah on the floor against the cupboards, beside the bouncer; at the end with Lily held tight, eyes shut
		const sx = 900;
		const close = s.tag === 'sit';
		return (
			<g>
				{glass}
				{clock}
				{!holding ? <Bouncer x={BOUNCE.x} y={BOUNCE.y} s={1.05} frame={f} cry={cry} reach={reach} /> : null}
				<Person
					is={Sarah}
					name="sarah"
					x={sx}
					y={KIT.y}
					s={KIT.sarah}
					pose="floor"
					frame={f}
					turn={0.3}
					look={holding ? [0, 0] : [1, -0.3]}
					eyes={holding ? 'closed' : 'wide'}
					brows="worried"
					mouth={holding ? 'wobbly' : 'flat'}
					tears={holding ? 0.6 : 0}
					arms={holding ? 'hug' : 'hugKnees'}
					talk={close && t > at('sa_022_mom') && t < end('sa_022_mom') ? sd.talk : holding && t < end('sa_029_held') ? sd.talk * 0.5 : 0}
					viseme={sd.viseme}
				/>
				{holding ? <Baby x={sx + 16} y={KIT.y - 110 * KIT.sarah} s={1.05} frame={f} /> : null}
			</g>
		);
	};
	return <Shots shots={shots} world={(s) => world(s)} />;
};
