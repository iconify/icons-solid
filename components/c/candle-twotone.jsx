import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/h/hkm9oz3ng.css';
import '../../css/p/p0x81tbce.css';
import '../../css/c/ctk2cab9z.css';
import '../../css/j/jkansir4v.css';
import '../../css/y/ynw7wbbza.css';
import '../../css/l/l67jiab4n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="hkm9oz3ng"/><path class="p0x81tbce"/><path class="ctk2cab9z"/><path class="jkansir4v"/><path class="ynw7wbbza"/><path class="l67jiab4n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:candle-twotone"} {...others} />);
}

export default Component;
