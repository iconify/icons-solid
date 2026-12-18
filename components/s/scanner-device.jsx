import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/f/f0iv6m67t.css';
import '../../css/h/hhp-nkbrh.css';
import '../../css/x/xk5-zisvb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="f0iv6m67t"/><path class="hhp-nkbrh"/><path class="xk5-zisvb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:scanner-device"} {...others} />);
}

export default Component;
