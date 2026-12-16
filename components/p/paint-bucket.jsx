import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/v/vpuldxigw.css';
import '../../css/z/zakmr8mop.css';
import '../../css/e/er-r6nuju.css';
import '../../css/s/so0tbbqoq.css';
import '../../css/t/tpzr9niym.css';
import '../../css/r/rh__nvb6g.css';
import '../../css/y/yn092yn3x.css';
import '../../css/k/k05r_f6wh.css';
import '../../css/o/oa99wsbmp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="vpuldxigw wm-shadow"/><path class="wm-s zakmr8mop"/><path class="er-r6nuju wm-shadow"/><path class="so0tbbqoq"/><path class="tpzr9niym"/><path class="rh__nvb6g"/><path class="wm-s yn092yn3x"/><path class="k05r_f6wh wm-s"/><path class="oa99wsbmp wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:paint-bucket"} {...others} />);
}

export default Component;
