import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/ydbyibrrn.css';
import '../../css/y/y8koknbkr.css';
import '../../css/i/is8r5ibtx.css';
import '../../css/v/vk4fh1ivk.css';
import '../../css/r/rqzfqob2l.css';
import '../../css/e/en26gwbbd.css';
import '../../css/h/hcaqd3ruc.css';
import '../../css/u/uofh2rblg.css';
import '../../css/m/mfcu6cbcw.css';
import '../../css/g/gnabonamx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ydbyibrrn"/><path class="y8koknbkr"/><path class="is8r5ibtx"/><path class="vk4fh1ivk"/><path class="rqzfqob2l"/><path class="en26gwbbd"/><path class="hcaqd3ruc"/><path class="uofh2rblg"/><path class="mfcu6cbcw"/><path class="gnabonamx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bitcoin-card-outline"} {...others} />);
}

export default Component;
