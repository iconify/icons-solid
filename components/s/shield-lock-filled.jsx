import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/i965ncc6t.css';
import '../../css/q/qkw3mwbjw.css';
import '../../css/v/vpoqcueip.css';
import '../../css/m/m4d3x8bpy.css';
import '../../css/g/g9h0oxb_i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="i965ncc6t"/><path class="qkw3mwbjw"/><path class="vpoqcueip"/><path class="m4d3x8bpy"/><path class="g9h0oxb_i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:shield-lock-filled"} {...others} />);
}

export default Component;
