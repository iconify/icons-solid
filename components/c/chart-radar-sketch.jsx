import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/z/z2q1vhbwe.css';
import '../../css/u/u6jrgjbul.css';
import '../../css/l/l7v3uobdf.css';
import '../../css/s/s2j4s8a0a.css';
import '../../css/k/k2nb37__c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="z2q1vhbwe"/><path class="u6jrgjbul wm-k"/><path class="l7v3uobdf wm-a"/><path class="s2j4s8a0a wm-k"/><path class="k2nb37__c wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:chart-radar-sketch"} {...others} />);
}

export default Component;
