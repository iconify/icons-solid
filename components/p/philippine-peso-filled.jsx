import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/s/sxlwlmkmh.css';
import '../../css/m/m1mjigbsi.css';
import '../../css/n/nn06awcbb.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVG8hwYJeDT" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="sxlwlmkmh"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="m1mjigbsi"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="nn06awcbb"/></g></mask><rect mask="url(#SVG8hwYJeDT)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:philippine-peso-filled"} {...others} />);
}

export default Component;
