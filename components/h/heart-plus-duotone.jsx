import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wq5scxqqy.css';
import '../../css/t/thj7_3vop.css';
import '../../css/t/t1h_jqbgm.css';
import '../../css/v/vdq8lyksd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="wq5scxqqy"/><path class="thj7_3vop"/><path class="t1h_jqbgm"/><path class="vdq8lyksd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:heart-plus-duotone"} {...others} />);
}

export default Component;
