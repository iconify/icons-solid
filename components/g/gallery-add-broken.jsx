import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/s/s-f-rdbpt.css';
import '../../css/d/deay8pb2b.css';
import '../../css/o/offx78oxu.css';
import '../../css/y/ykt6fnble.css';
import '../../css/i/inxqpbcjq.css';
import '../../css/w/wf8cid3hv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="s-f-rdbpt"/><path class="deay8pb2b"/><path class="offx78oxu"/><path class="ykt6fnble"/><path class="inxqpbcjq"/><path class="wf8cid3hv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:gallery-add-broken"} {...others} />);
}

export default Component;
