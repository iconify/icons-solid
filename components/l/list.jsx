import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/d/dn_ip4_1p.css';
import '../../css/x/xnx-1ebne.css';
import '../../css/z/zguw-ja8o.css';
import '../../css/k/kn0s3hbso.css';
import '../../css/c/chltxwbbf.css';
import '../../css/y/yf9iuwbwm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="dn_ip4_1p"/><path class="xnx-1ebne"/><path class="zguw-ja8o"/><path class="kn0s3hbso"/><path class="chltxwbbf"/><path class="yf9iuwbwm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:list"} {...others} />);
}

export default Component;
