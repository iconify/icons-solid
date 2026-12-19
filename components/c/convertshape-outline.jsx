import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/j3phezbfd.css';
import '../../css/g/g5nx_0xfa.css';
import '../../css/u/uuk-cabfr.css';
import '../../css/l/lp_adybjq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="j3phezbfd"/><path class="g5nx_0xfa"/><path class="uuk-cabfr"/><path class="lp_adybjq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:convertshape-outline"} {...others} />);
}

export default Component;
