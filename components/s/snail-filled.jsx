import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/w/w4ntdlb_n.css';
import '../../css/h/hgm3ozbde.css';
import '../../css/v/vpyuvuc1x.css';
import '../../css/y/yt8h8efkc.css';
import '../../css/d/dgqcg4d3a.css';
import '../../css/d/d-9gzyk3f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGT5aakdnX" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="w4ntdlb_n"/></mask><g mask="url(#SVGT5aakdnX)"><path class="hgm3ozbde"/><path class="vpyuvuc1x"/></g><path class="yt8h8efkc"/><path class="dgqcg4d3a"/><path class="d-9gzyk3f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:snail-filled"} {...others} />);
}

export default Component;
