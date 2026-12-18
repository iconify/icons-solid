import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/z/ztequrbye.css';
import '../../css/n/np8rm6b6h.css';
import '../../css/w/wpl9bpb9y.css';
import '../../css/k/k1hf_g4on.css';
import '../../css/e/e35zdkbxc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="ztequrbye"/><path class="np8rm6b6h"/><path class="wpl9bpb9y"/><path class="k1hf_g4on"/><path class="e35zdkbxc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:element-remove"} {...others} />);
}

export default Component;
