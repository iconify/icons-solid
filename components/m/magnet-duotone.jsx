import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/sy_9w_bug.css';
import '../../css/t/tj-9e_bwm.css';
import '../../css/f/fw3pl1bdu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="sy_9w_bug"/><path class="tj-9e_bwm"/><path class="sy_9w_bug"/><path class="fw3pl1bdu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:magnet-duotone"} {...others} />);
}

export default Component;
