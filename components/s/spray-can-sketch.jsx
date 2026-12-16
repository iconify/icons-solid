import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/k/kfxz1y15u.css';
import '../../css/d/dt3-1ac_g.css';
import '../../css/m/mby9ktkvt.css';
import '../../css/j/j3_5ebcny.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="kfxz1y15u"/><path class="dt3-1ac_g wm-k"/><path class="mby9ktkvt wm-a"/><path class="j3_5ebcny wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:spray-can-sketch"} {...others} />);
}

export default Component;
