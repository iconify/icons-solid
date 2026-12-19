import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/kwpyttb9p.css';
import '../../css/k/k2gutwb8u.css';
import '../../css/v/vlve1cb0x.css';
import '../../css/p/pnji960tr.css';
import '../../css/w/w40s51f_p.css';
import '../../css/x/x8gk90bok.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="kwpyttb9p"/><path class="k2gutwb8u"/><path class="vlve1cb0x"/><path class="pnji960tr"/><path class="w40s51f_p"/><path class="x8gk90bok"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:gameboy-outline"} {...others} />);
}

export default Component;
