import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/dzqp9qbun.css';
import '../../css/f/fvp0h1bsk.css';
import '../../css/m/miknsv_yb.css';
import '../../css/r/ribztnbaj.css';
import '../../css/u/uo0rbsb3s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="dzqp9qbun"/><path class="fvp0h1bsk wm-s"/><path class="miknsv_yb wm-s"/><path class="ribztnbaj"/><path class="uo0rbsb3s wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:camera-plus-duo"} {...others} />);
}

export default Component;
