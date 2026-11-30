import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/t/ty5g8sb5v.css';
import '../../css/y/y2ss8f8hr.css';
import '../../css/p/p_rhvsitm.css';
import '../../css/r/rwtelcbiy.css';
import '../../css/x/xbpvh2b_f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="ty5g8sb5v"/><path class="y2ss8f8hr"/><path class="p_rhvsitm"/><path class="rwtelcbiy"/><path class="xbpvh2b_f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:picture-in-picture-arrow-duotone"} {...others} />);
}

export default Component;
