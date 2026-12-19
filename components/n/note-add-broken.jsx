import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/r/ryepebbhb.css';
import '../../css/i/ib1lal6cq.css';
import '../../css/k/kwnekacnl.css';
import '../../css/o/oavnvybpd.css';
import '../../css/w/w7--b0bsu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="ryepebbhb"/><path class="ib1lal6cq"/><path class="kwnekacnl"/><path class="oavnvybpd"/><path class="w7--b0bsu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:note-add-broken"} {...others} />);
}

export default Component;
