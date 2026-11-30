import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/tj-gxvbnz.css';
import '../../css/k/kmu3imdzh.css';
import '../../css/v/v-yh1jesg.css';
import '../../css/w/wthp1nbxj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="tj-gxvbnz"/><path class="kmu3imdzh"/><path class="tj-gxvbnz"/><path class="v-yh1jesg"/><path class="wthp1nbxj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:kayak-duotone"} {...others} />);
}

export default Component;
