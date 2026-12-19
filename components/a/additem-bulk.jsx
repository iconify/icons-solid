import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qcsabrskz.css';
import '../../css/t/tjwfc4pxc.css';
import '../../css/f/fo40ceb0x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="qcsabrskz"/><path class="tjwfc4pxc"/><path class="fo40ceb0x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:additem-bulk"} {...others} />);
}

export default Component;
