import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/t/ts706p9ql.css';
import '../../css/j/jsweps45s.css';
import '../../css/s/s2d3ko3ua.css';
import '../../css/u/uldj3g-1s.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGkBgatbpG" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ts706p9ql"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="jsweps45s"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="s2d3ko3ua"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="uldj3g-1s"/></g></mask><rect mask="url(#SVGkBgatbpG)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:case-lower-filled"} {...others} />);
}

export default Component;
