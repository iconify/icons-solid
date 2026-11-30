import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/w/wtfu_pbcg.css';
import '../../css/j/jxj31by9m.css';
import '../../css/j/jjyz_2bvz.css';
import '../../css/i/ip_8_m38a.css';
import '../../css/x/x3_x6guoc.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGBW1IYbKr" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="wtfu_pbcg"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="jxj31by9m"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="jjyz_2bvz"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ip_8_m38a"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="x3_x6guoc"/></g></mask><rect mask="url(#SVGBW1IYbKr)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:stethoscope-filled"} {...others} />);
}

export default Component;
