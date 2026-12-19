import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ew6244cld.css';
import '../../css/m/m5y5yle_s.css';
import '../../css/q/qdt906byc.css';
import '../../css/d/dm07vbbxq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ew6244cld"/><path class="m5y5yle_s"/><path class="qdt906byc"/><path class="dm07vbbxq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:emoji-sad-outline"} {...others} />);
}

export default Component;
