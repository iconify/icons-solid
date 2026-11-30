import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/y/y_t62euka.css';
import '../../css/b/bufs04j3y.css';
import '../../css/r/rk3ymjbce.css';
import '../../css/h/h6_thjblr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="y_t62euka"/><path class="bufs04j3y"/><path class="rk3ymjbce"/><path class="h6_thjblr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:plug-power-duotone"} {...others} />);
}

export default Component;
