import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mjojm_lhm.css';
import '../../css/u/uupomx0xn.css';
import '../../css/p/p5yhjj79m.css';
import '../../css/t/tzlq30b-j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="mjojm_lhm"/><path class="uupomx0xn"/><path class="p5yhjj79m"/><path class="tzlq30b-j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:textalign-justifyleft-bulk"} {...others} />);
}

export default Component;
