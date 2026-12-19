import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mcsdwobde.css';
import '../../css/w/w-21en70v.css';
import '../../css/l/l8d3x4bez.css';
import '../../css/n/nx-znmb4a.css';
import '../../css/q/qi80wxxfq.css';
import '../../css/t/tjgw4qb5o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="mcsdwobde"/><path class="w-21en70v"/><path class="l8d3x4bez"/><path class="nx-znmb4a"/><path class="qi80wxxfq"/><path class="tjgw4qb5o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:keyboard-open-outline"} {...others} />);
}

export default Component;
