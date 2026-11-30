import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/x_9l2gbxf.css';
import '../../css/x/xi8bb8bzp.css';
import '../../css/m/m-74qt9ow.css';
import '../../css/z/z_a_9ibpc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="x_9l2gbxf"/><path class="xi8bb8bzp"/><path class="m-74qt9ow"/><path class="z_a_9ibpc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:trending-up-duotone"} {...others} />);
}

export default Component;
