import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/w40t9b6gy.css';
import '../../css/t/tvth8cdaz.css';
import '../../css/h/hctgzi56e.css';
import '../../css/a/ah22z-bzy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="w40t9b6gy"/><path class="tvth8cdaz"/><path class="w40t9b6gy"/><path class="hctgzi56e"/><path class="ah22z-bzy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:drive-duotone"} {...others} />);
}

export default Component;
