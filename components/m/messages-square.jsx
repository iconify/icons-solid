import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/k/kbg1h-7oy.css';
import '../../css/r/rh13nsbaw.css';
import '../../css/n/n73_97rvu.css';
import '../../css/p/p85u0kbvc.css';
import '../../css/z/zn7q-ccnq.css';
import '../../css/q/q_44wr07s.css';
import '../../css/o/owihyqbkj.css';
import '../../css/q/q9mu5acwf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="kbg1h-7oy"/><path class="rh13nsbaw"/><path class="n73_97rvu wm-shine"/><path class="p85u0kbvc wm-k"/><path class="wm-a zn7q-ccnq"/><path class="q_44wr07s"/><path class="owihyqbkj"/><path class="q9mu5acwf wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:messages-square"} {...others} />);
}

export default Component;
