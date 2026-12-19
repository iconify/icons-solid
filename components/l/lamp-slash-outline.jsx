import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qwq6f0xiz.css';
import '../../css/w/wneovebiw.css';
import '../../css/d/d-ow66bpy.css';
import '../../css/u/uzpwp6bvn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="qwq6f0xiz"/><path class="wneovebiw"/><path class="d-ow66bpy"/><path class="uzpwp6bvn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:lamp-slash-outline"} {...others} />);
}

export default Component;
