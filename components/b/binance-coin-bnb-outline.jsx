import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/ik-lf3bxx.css';
import '../../css/e/e6bmx7b-f.css';
import '../../css/v/vk07pobiv.css';
import '../../css/a/azuepnb0x.css';
import '../../css/r/r5h6cvbsq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ik-lf3bxx"/><path class="e6bmx7b-f"/><path class="vk07pobiv"/><path class="azuepnb0x"/><path class="r5h6cvbsq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:binance-coin-bnb-outline"} {...others} />);
}

export default Component;
