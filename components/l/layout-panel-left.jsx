import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/q/qsswputna.css';
import '../../css/x/x3yd0zcyg.css';
import '../../css/j/j3_e5nm-v.css';
import '../../css/g/gxw17nbps.css';
import '../../css/f/fvury-90w.css';
import '../../css/f/fvo8-4uhl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="qsswputna wm-shadow"/><path class="x3yd0zcyg"/><path class="j3_e5nm-v"/><path class="gxw17nbps"/><path class="fvury-90w"/><path class="fvo8-4uhl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:layout-panel-left"} {...others} />);
}

export default Component;
