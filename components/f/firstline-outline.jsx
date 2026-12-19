import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/avpsljb6n.css';
import '../../css/h/h77wl3btc.css';
import '../../css/p/p5yhjj79m.css';
import '../../css/c/cse3kpz6v.css';
import '../../css/q/q5xptrbes.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="avpsljb6n"/><path class="h77wl3btc"/><path class="p5yhjj79m"/><path class="cse3kpz6v"/><path class="q5xptrbes"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:firstline-outline"} {...others} />);
}

export default Component;
