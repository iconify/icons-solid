import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/fua_1ybal.css';
import '../../css/t/tx6p2zbba.css';
import '../../css/k/k_z3qnjgm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="fua_1ybal"/><path class="tx6p2zbba wm-a"/><path class="k_z3qnjgm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:signal-high-duo"} {...others} />);
}

export default Component;
