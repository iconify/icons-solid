import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/jg7ueyr1x.css';
import '../../css/z/zqjpl1b7b.css';
import '../../css/x/xfb3r5usd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="jg7ueyr1x"/><path class="zqjpl1b7b"/><path class="xfb3r5usd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:backward-10-seconds-bold"} {...others} />);
}

export default Component;
