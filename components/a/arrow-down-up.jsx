import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/l/lr0dixpwg.css';
import '../../css/n/nwzterxfr.css';
import '../../css/k/kf3rm-bjg.css';
import '../../css/t/t2hi95bef.css';
import '../../css/c/c5i2w1b_a.css';
import '../../css/a/aexe23bqk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="lr0dixpwg wm-shadow"/><path class="nwzterxfr"/><path class="kf3rm-bjg"/><path class="t2hi95bef"/><path class="c5i2w1b_a wm-shine"/><path class="aexe23bqk wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:arrow-down-up"} {...others} />);
}

export default Component;
