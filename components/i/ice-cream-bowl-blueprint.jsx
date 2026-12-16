import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/h/hmgg1r5du.css';
import '../../css/a/al1-8xbyf.css';
import '../../css/b/bxjv56brc.css';
import '../../css/u/uocltjbkr.css';
import '../../css/q/qc7q5acno.css';
import '../../css/a/a_-ks4-gq.css';
import '../../css/m/mavb6z2ut.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="hmgg1r5du wm-deco"/><path class="al1-8xbyf wm-deco"/><path class="bxjv56brc wm-deco"/><path class="uocltjbkr wm-k"/><path class="qc7q5acno wm-a"/><path class="a_-ks4-gq wm-k"/><path class="mavb6z2ut wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:ice-cream-bowl-blueprint"} {...others} />);
}

export default Component;
