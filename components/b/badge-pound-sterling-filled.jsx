import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/v/vimnkxbcj.css';
import '../../css/x/x2ot_zbus.css';
import '../../css/y/ysfjjoc5p.css';
import '../../css/a/a6154nbnf.css';
import '../../css/n/n8j4qgbdl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGAJ7LEb7H" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="vimnkxbcj"/><path class="x2ot_zbus"/><path class="ysfjjoc5p"/></mask><g mask="url(#SVGAJ7LEb7H)"><path class="a6154nbnf"/><path class="n8j4qgbdl"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:badge-pound-sterling-filled"} {...others} />);
}

export default Component;
