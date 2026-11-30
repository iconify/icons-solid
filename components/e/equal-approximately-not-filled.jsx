import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/t/tvc7l19uz.css';
import '../../css/t/tnqvncb2o.css';
import '../../css/e/ey1undbcc.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGIy4abdhX" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="tvc7l19uz"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="tnqvncb2o"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ey1undbcc"/></g></mask><rect mask="url(#SVGIy4abdhX)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:equal-approximately-not-filled"} {...others} />);
}

export default Component;
