import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zxymiqw1x.css';
import '../../css/d/dvcea3bee.css';
import '../../css/w/wuus676cp.css';
import '../../css/k/k6eu-hsqd.css';
import '../../css/l/l8464acbv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="zxymiqw1x"/><path class="dvcea3bee"/><path class="wuus676cp"/><path class="k6eu-hsqd"/><path class="l8464acbv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:battery-full-outline"} {...others} />);
}

export default Component;
