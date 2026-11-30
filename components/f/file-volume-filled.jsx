import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/c/ckmuszbxy.css';
import '../../css/j/jp96ho7iw.css';
import '../../css/m/m4fgmvbpn.css';
import '../../css/r/rwmabpb2v.css';
import '../../css/m/milvkg3cv.css';
import '../../css/k/k1oyc_1rf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGPTQctblX" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ckmuszbxy"/></mask><g mask="url(#SVGPTQctblX)"><path class="jp96ho7iw"/><path class="m4fgmvbpn"/><path class="rwmabpb2v"/></g><path class="milvkg3cv"/><path class="k1oyc_1rf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:file-volume-filled"} {...others} />);
}

export default Component;
