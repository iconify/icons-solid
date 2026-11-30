import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/o/otmz5_bds.css';
import '../../css/k/kbt14zb4f.css';
import '../../css/m/mivel__yn.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGjajFyeMt" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="otmz5_bds"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="kbt14zb4f"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="mivel__yn"/></g></mask><rect mask="url(#SVGjajFyeMt)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:fishing-rod-filled"} {...others} />);
}

export default Component;
