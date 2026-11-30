import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/y/y4zq59dkx.css';
import '../../css/o/ofnvzuaub.css';
import '../../css/l/l7tz4wtzp.css';
import '../../css/y/yvvughe_s.css';
import '../../css/e/eyag5ccvo.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGV2UavW1g" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="y4zq59dkx"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ofnvzuaub"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="l7tz4wtzp"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="yvvughe_s"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="eyag5ccvo"/></g></mask><rect mask="url(#SVGV2UavW1g)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:switch-camera-filled"} {...others} />);
}

export default Component;
