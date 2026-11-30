import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/w/w6105m-jv.css';
import '../../css/s/slv365_-o.css';
import '../../css/f/f__nic5ty.css';
import '../../css/l/l1rrnfb8y.css';
import '../../css/h/hb2om2t_r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="w6105m-jv"/><path class="slv365_-o"/><path class="f__nic5ty"/><path class="l1rrnfb8y"/><path class="hb2om2t_r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:heading-6-duotone"} {...others} />);
}

export default Component;
