import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zmc71og7o.css';
import '../../css/i/im2vqcb6g.css';
import '../../css/q/qyuhzbcuf.css';
import '../../css/u/u0fpp1_xh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="zmc71og7o"/><path class="im2vqcb6g"/><path class="qyuhzbcuf"/><path class="u0fpp1_xh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:cloud-fog-bulk"} {...others} />);
}

export default Component;
