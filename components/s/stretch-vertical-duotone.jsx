import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kwxigrrhn.css';
import '../../css/t/t80m7ybvg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="kwxigrrhn"/><path class="t80m7ybvg"/><path class="kwxigrrhn"/><path class="t80m7ybvg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:stretch-vertical-duotone"} {...others} />);
}

export default Component;
