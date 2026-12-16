import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/v/vadsp4h0s.css';
import '../../css/z/z07van32d.css';
import '../../css/k/k_m9oub7s.css';
import '../../css/l/lqeobcbek.css';
import '../../css/g/g6ezscumt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="vadsp4h0s"/><path class="wm-k z07van32d"/><path class="k_m9oub7s wm-a"/><path class="lqeobcbek wm-k"/><path class="g6ezscumt wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:snail-sketch"} {...others} />);
}

export default Component;
