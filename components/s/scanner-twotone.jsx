import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/o/og7b3lb1j.css';
import '../../css/r/rtehg9b0m.css';
import '../../css/m/m2--cwbwo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="og7b3lb1j"/><path class="rtehg9b0m"/><path class="m2--cwbwo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:scanner-twotone"} {...others} />);
}

export default Component;
