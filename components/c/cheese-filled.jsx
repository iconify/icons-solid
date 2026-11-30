import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/y/y7ifs4ald.css';
import '../../css/i/i_u4a9b6r.css';
import '../../css/l/l7s969byw.css';
import '../../css/s/sqwg60bva.css';
import '../../css/x/xmuszsdwz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGTq5Ooccb" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="y7ifs4ald"/><path class="i_u4a9b6r"/><path class="l7s969byw"/></mask><g mask="url(#SVGTq5Ooccb)"><path class="sqwg60bva"/><path class="xmuszsdwz"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:cheese-filled"} {...others} />);
}

export default Component;
