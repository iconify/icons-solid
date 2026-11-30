import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/w/wy-snk2fw.css';
import '../../css/u/upvpclzsi.css';
import '../../css/k/k-8c-nbev.css';
import '../../css/g/g1uztu64f.css';
import '../../css/p/pjoaaiiuc.css';
import '../../css/p/p2k9g2cin.css';
import '../../css/p/prq37ibek.css';
import '../../css/n/n-1pb5b7n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGB7qNgbKT" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="wy-snk2fw"/><path class="upvpclzsi"/><path class="k-8c-nbev"/></mask><g mask="url(#SVGB7qNgbKT)"><path class="g1uztu64f"/><path class="pjoaaiiuc"/><path class="p2k9g2cin"/></g><path class="prq37ibek"/><path class="n-1pb5b7n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:trailer-filled"} {...others} />);
}

export default Component;
