import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/c/ckmuszbxy.css';
import '../../css/c/c509xyb1b.css';
import '../../css/g/goxzp07td.css';
import '../../css/x/xrv76xb4w.css';
import '../../css/k/ka0oydbdt.css';
import '../../css/o/oge_lhbou.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGcuJlgcxP" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ckmuszbxy"/><path class="c509xyb1b"/><path class="goxzp07td"/><path class="xrv76xb4w"/></mask><g mask="url(#SVGcuJlgcxP)"><path class="ka0oydbdt"/><path class="oge_lhbou"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:file-signal-filled"} {...others} />);
}

export default Component;
