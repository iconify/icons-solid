import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/s/swn42ob8m.css';
import '../../css/i/ick8o1b-y.css';
import '../../css/w/wun_56ctm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="swn42ob8m"/><path class="ick8o1b-y"/><path class="wun_56ctm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:lamp-off"} {...others} />);
}

export default Component;
