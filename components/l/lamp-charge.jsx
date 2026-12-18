import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/w/wh63t9z2w.css';
import '../../css/i/ick8o1b-y.css';
import '../../css/o/ozb0t9vms.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="wh63t9z2w"/><path class="ick8o1b-y"/><path class="ozb0t9vms"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:lamp-charge"} {...others} />);
}

export default Component;
