import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/u1j1robpz.css';
import '../../css/n/ne0e-6-7n.css';
import '../../css/j/j7pj69x0x.css';
import '../../css/z/zrsb8s31p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="u1j1robpz"/><path class="ne0e-6-7n"/><path class="j7pj69x0x"/><path class="zrsb8s31p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:receipt-text-bulk"} {...others} />);
}

export default Component;
