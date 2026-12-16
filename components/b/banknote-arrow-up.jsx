import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/h/h7o2-2b9v.css';
import '../../css/t/tsh9w6_5h.css';
import '../../css/b/ba7ul3yvx.css';
import '../../css/q/q_d61ccmu.css';
import '../../css/r/r6tnracaw.css';
import '../../css/l/lzvkpou_b.css';
import '../../css/j/j0cinvrkl.css';
import '../../css/e/e1ev-2b-y.css';
import '../../css/q/qef_sobyj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="h7o2-2b9v wm-shadow"/><path class="tsh9w6_5h"/><path class="ba7ul3yvx"/><path class="q_d61ccmu"/><path class="r6tnracaw wm-shine"/><path class="lzvkpou_b wm-s"/><path class="j0cinvrkl wm-s"/><path class="e1ev-2b-y wm-s"/><path class="qef_sobyj wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:banknote-arrow-up"} {...others} />);
}

export default Component;
