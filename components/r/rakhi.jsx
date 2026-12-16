import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/k/ke1k15bnr.css';
import '../../css/f/fm5sh1_5k.css';
import '../../css/a/aqrkij9bu.css';
import '../../css/r/rt_dpkn_x.css';
import '../../css/x/x8e_6omoj.css';
import '../../css/y/y70825xhb.css';
import '../../css/j/jhrmmthap.css';
import '../../css/f/fqn861bcw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="ke1k15bnr wm-shadow"/><path class="fm5sh1_5k"/><path class="aqrkij9bu"/><path class="rt_dpkn_x"/><path class="x8e_6omoj"/><path class="wm-s y70825xhb"/><path class="jhrmmthap wm-shine"/><path class="fqn861bcw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:rakhi"} {...others} />);
}

export default Component;
