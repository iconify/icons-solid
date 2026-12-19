import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mcwg0kv9p.css';
import '../../css/w/w5g8wcctw.css';
import '../../css/o/ofaiakbaq.css';
import '../../css/q/qsgt1tvoq.css';
import '../../css/p/p_6cfacgg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="mcwg0kv9p"/><path class="w5g8wcctw"/><path class="ofaiakbaq"/><path class="qsgt1tvoq"/><path class="p_6cfacgg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:card-tick-outline"} {...others} />);
}

export default Component;
