import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vmk7neyay.css';
import '../../css/g/g-kmxqb-l.css';
import '../../css/u/uadefenvd.css';
import '../../css/o/onqhcnh3x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="vmk7neyay"/><path class="vmk7neyay"/><path class="g-kmxqb-l"/><path class="uadefenvd"/><path class="onqhcnh3x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:webcam-duotone"} {...others} />);
}

export default Component;
