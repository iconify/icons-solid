import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/ribztnbaj.css';
import '../../css/u/uo0rbsb3s.css';
import '../../css/m/miknsv_yb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ribztnbaj"/><path class="uo0rbsb3s wm-a"/><path class="miknsv_yb wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:camera-plus"} {...others} />);
}

export default Component;
