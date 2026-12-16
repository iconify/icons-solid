import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/l/l3usnub1z.css';
import '../../css/z/zugla8dok.css';
import '../../css/q/q73a1b-pp.css';
import '../../css/d/d222xb8sh.css';
import '../../css/i/i6kd6fg6p.css';
import '../../css/p/piq_fxbwl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="l3usnub1z wm-shadow"/><path class="zugla8dok"/><path class="q73a1b-pp"/><path class="d222xb8sh"/><path class="i6kd6fg6p"/><path class="piq_fxbwl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:pear"} {...others} />);
}

export default Component;
