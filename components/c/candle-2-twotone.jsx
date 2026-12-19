import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/u/uu81dhbja.css';
import '../../css/g/gc8vv6zwq.css';
import '../../css/k/kcsqmbixy.css';
import '../../css/e/e3u4wuvky.css';
import '../../css/f/f8_uontbz.css';
import '../../css/k/kg_no3bzw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="uu81dhbja"/><path class="gc8vv6zwq"/><path class="kcsqmbixy"/><path class="e3u4wuvky"/><path class="f8_uontbz"/><path class="kg_no3bzw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:candle-2-twotone"} {...others} />);
}

export default Component;
