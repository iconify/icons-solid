import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/h/hyqqsbm6p.css';
import '../../css/y/y0_15_1dp.css';
import '../../css/w/wyjg3j7an.css';
import '../../css/g/g4l3scc8i.css';
import '../../css/o/ot8yzyb7e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGXE3XRcGb" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="hyqqsbm6p"/></mask><g mask="url(#SVGXE3XRcGb)"><path class="y0_15_1dp"/><path class="wyjg3j7an"/><path class="g4l3scc8i"/></g><path class="ot8yzyb7e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:book-image-filled"} {...others} />);
}

export default Component;
