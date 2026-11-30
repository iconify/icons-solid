import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hhwr3x3gm.css';
import '../../css/u/u294s3_yz.css';
import '../../css/x/xyoa0cx9l.css';
import '../../css/g/gxyeshsqf.css';
import '../../css/p/p8mxsp04z.css';
import '../../css/h/h5hal3bfr.css';
import '../../css/i/iot1csbdy.css';
import '../../css/e/e2xb6zbfy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="hhwr3x3gm"/><path class="u294s3_yz"/><path class="xyoa0cx9l"/><path class="gxyeshsqf"/><path class="p8mxsp04z"/><path class="h5hal3bfr"/><path class="iot1csbdy"/><path class="e2xb6zbfy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:brain"} {...others} />);
}

export default Component;
