import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/w/w5apq8bgz.css';
import '../../css/l/la_2_6vuw.css';
import '../../css/p/pw_uv0bri.css';
import '../../css/f/fmma7fifq.css';
import '../../css/m/m-t_dfbvg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGRoTZ1Tmy" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="w5apq8bgz"/></mask><g mask="url(#SVGRoTZ1Tmy)"><path class="la_2_6vuw"/><path class="pw_uv0bri"/></g><path class="fmma7fifq"/><path class="m-t_dfbvg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:wine-filled"} {...others} />);
}

export default Component;
