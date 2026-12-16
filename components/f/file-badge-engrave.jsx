import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/r/rt1xdbcbc.css';
import '../../css/g/gwmckxxys.css';
import '../../css/o/olh21jifq.css';
import '../../css/v/vp3_m3b5w.css';
import '../../css/k/kp46a-bfm.css';
import '../../css/i/ic6h_cb3e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="rt1xdbcbc wm-k"/><path class="gwmckxxys wm-a"/><path class="olh21jifq wm-shadow"/><path class="vp3_m3b5w wm-k"/><path class="kp46a-bfm wm-a"/><path class="ic6h_cb3e wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:file-badge-engrave"} {...others} />);
}

export default Component;
