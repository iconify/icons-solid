import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/c/ckmuszbxy.css';
import '../../css/v/vcup60bsv.css';
import '../../css/o/ojcn4ydsh.css';
import '../../css/y/yow6km0pw.css';
import '../../css/k/ka0oydbdt.css';
import '../../css/o/oge_lhbou.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGVJq0LzZc" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ckmuszbxy"/><path class="vcup60bsv"/><path class="ojcn4ydsh"/><path class="yow6km0pw"/></mask><g mask="url(#SVGVJq0LzZc)"><path class="ka0oydbdt"/><path class="oge_lhbou"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:file-chart-column-increasing-filled"} {...others} />);
}

export default Component;
