import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/l/ls5x64ivf.css';
import '../../css/t/t1100-szw.css';
import '../../css/k/kvltzobod.css';
import '../../css/b/br86_r39r.css';
import '../../css/d/d8abqfbpc.css';
import '../../css/q/qrf-xln3k.css';
import '../../css/o/oaub4n-vv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="ls5x64ivf wm-k"/><path class="t1100-szw wm-a"/><path class="kvltzobod wm-shadow"/><path class="br86_r39r wm-k"/><path class="d8abqfbpc wm-a"/><path class="qrf-xln3k wm-k"/><path class="oaub4n-vv wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:blinds-engrave"} {...others} />);
}

export default Component;
