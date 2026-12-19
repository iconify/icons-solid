import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/p/pq-p6dngu.css';
import '../../css/t/t6_9s-iot.css';
import '../../css/d/d8f19abki.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="pq-p6dngu"/><path class="t6_9s-iot"/><path class="d8f19abki"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:tag-2-broken"} {...others} />);
}

export default Component;
