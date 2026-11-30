import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vmj6z7bqh.css';
import '../../css/y/yvyd3hb-g.css';
import '../../css/d/dfnyc8x4g.css';
import '../../css/k/kwwfpvb8j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="vmj6z7bqh"/><path class="yvyd3hb-g"/><path class="dfnyc8x4g"/><path class="kwwfpvb8j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:sparkles-filled"} {...others} />);
}

export default Component;
