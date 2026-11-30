import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/yakp_xy-o.css';
import '../../css/f/f4hczz1_x.css';
import '../../css/r/ropq4jbek.css';
import '../../css/w/wzev5bbgk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="yakp_xy-o"/><path class="f4hczz1_x"/><path class="ropq4jbek"/><path class="wzev5bbgk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:arrow-up-left-duotone"} {...others} />);
}

export default Component;
