import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/ksiwd97cv.css';
import '../../css/r/rv_q2-zrg.css';
import '../../css/b/brjkybb4r.css';
import '../../css/o/oek55oyfz.css';
import '../../css/f/f_ow7jp9r.css';
import '../../css/e/ew6244cld.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ksiwd97cv"/><path class="rv_q2-zrg"/><path class="brjkybb4r"/><path class="oek55oyfz"/><path class="f_ow7jp9r"/><path class="ew6244cld"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:hierarchy-square-3-outline"} {...others} />);
}

export default Component;
