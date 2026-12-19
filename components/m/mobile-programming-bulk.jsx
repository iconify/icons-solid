import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qgm4uab3x.css';
import '../../css/p/p9c16nh-b.css';
import '../../css/d/dikuhx-ch.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="qgm4uab3x"/><path class="p9c16nh-b"/><path class="dikuhx-ch"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:mobile-programming-bulk"} {...others} />);
}

export default Component;
