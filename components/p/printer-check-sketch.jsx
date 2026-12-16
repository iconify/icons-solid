import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/g/g0hwxsbbm.css';
import '../../css/n/nk2vu_ber.css';
import '../../css/i/iwd_enw4w.css';
import '../../css/a/agjngnajo.css';
import '../../css/l/lfz-vwbkc.css';
import '../../css/y/ylcgmyb8s.css';
import '../../css/t/tv3dms0my.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="g0hwxsbbm"/><path class="nk2vu_ber wm-k"/><path class="iwd_enw4w wm-a"/><path class="agjngnajo wm-s"/><path class="lfz-vwbkc wm-k"/><path class="wm-a ylcgmyb8s"/><path class="tv3dms0my wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:printer-check-sketch"} {...others} />);
}

export default Component;
