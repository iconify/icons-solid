import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ew6244cld.css';
import '../../css/d/dxw7i3bvv.css';
import '../../css/v/vmht8accz.css';
import '../../css/d/dvd9w4bpp.css';
import '../../css/v/vkr288b6v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ew6244cld"/><path class="dxw7i3bvv"/><path class="vmht8accz"/><path class="dvd9w4bpp"/><path class="vkr288b6v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:music-square-outline"} {...others} />);
}

export default Component;
