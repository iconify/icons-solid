import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/h/hhwr3x3gm.css';
import '../../css/u/u294s3_yz.css';
import '../../css/x/xyoa0cx9l.css';
import '../../css/g/gxyeshsqf.css';
import '../../css/p/p8mxsp04z.css';
import '../../css/h/h5hal3bfr.css';
import '../../css/i/iot1csbdy.css';
import '../../css/e/e2xb6zbfy.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGkUo0Zbmi" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="hhwr3x3gm"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="u294s3_yz"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="xyoa0cx9l"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="gxyeshsqf"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="p8mxsp04z"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="h5hal3bfr"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="iot1csbdy"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="e2xb6zbfy"/></g></mask><rect mask="url(#SVGkUo0Zbmi)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:brain-filled"} {...others} />);
}

export default Component;
