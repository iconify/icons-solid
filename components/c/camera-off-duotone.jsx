import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pi_6gwcma.css';
import '../../css/t/tp561pbmx.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/p/p1uo4pwjj.css';
import '../../css/a/azswvzbma.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="pi_6gwcma"/><path class="tp561pbmx"/><path class="sxs-rfblv"/><path class="p1uo4pwjj"/><path class="azswvzbma"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:camera-off-duotone"} {...others} />);
}

export default Component;
