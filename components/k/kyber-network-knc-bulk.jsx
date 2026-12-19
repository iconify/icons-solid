import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/yny0wmb8a.css';
import '../../css/g/ghw3uvlev.css';
import '../../css/j/j2r5nh_vc.css';
import '../../css/t/t79bx8bnq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="yny0wmb8a"/><path class="ghw3uvlev"/><path class="j2r5nh_vc"/><path class="t79bx8bnq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:kyber-network-knc-bulk"} {...others} />);
}

export default Component;
