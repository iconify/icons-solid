import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/i/i2nsdpbkq.css';
import '../../css/r/r14vd1akb.css';
import '../../css/k/kcje3abau.css';
import '../../css/x/xrwojdleb.css';
import '../../css/m/mjxr5sb_c.css';
import '../../css/x/xqr152boj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="i2nsdpbkq wm-shadow"/><path class="r14vd1akb"/><path class="kcje3abau"/><path class="xrwojdleb"/><path class="mjxr5sb_c"/><path class="xqr152boj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:flower-2"} {...others} />);
}

export default Component;
