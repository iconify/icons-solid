import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/yz5t_lfzs.css';
import '../../css/z/z46hwabmi.css';
import '../../css/h/hooc3vbcx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="wm-k yz5t_lfzs"/><path class="wm-a z46hwabmi"/><path class="hooc3vbcx wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:badge-info-duo"} {...others} />);
}

export default Component;
