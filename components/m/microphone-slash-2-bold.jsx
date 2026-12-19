import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/ruxu-8b3i.css';
import '../../css/x/xegngmf-j.css';
import '../../css/y/y0_7zj91s.css';
import '../../css/p/p_h1oo3py.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ruxu-8b3i"/><path class="xegngmf-j"/><path class="y0_7zj91s"/><path class="p_h1oo3py"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:microphone-slash-2-bold"} {...others} />);
}

export default Component;
