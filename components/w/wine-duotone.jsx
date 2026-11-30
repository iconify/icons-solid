import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pw_uv0bri.css';
import '../../css/f/fmma7fifq.css';
import '../../css/q/qvytntb8g.css';
import '../../css/m/m-t_dfbvg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="pw_uv0bri"/><path class="fmma7fifq"/><path class="qvytntb8g"/><path class="m-t_dfbvg"/><path class="pw_uv0bri"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:wine-duotone"} {...others} />);
}

export default Component;
