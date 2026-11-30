import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/tqdg0bb8g.css';
import '../../css/x/x-4aotbhf.css';
import '../../css/d/dtxmn883s.css';
import '../../css/p/p90856ghl.css';
import '../../css/r/ranoiac5n.css';
import '../../css/d/dnw73eb5q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="tqdg0bb8g"/><path class="x-4aotbhf"/><path class="dtxmn883s"/><path class="p90856ghl"/><path class="ranoiac5n"/><path class="dnw73eb5q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:chess-king-filled"} {...others} />);
}

export default Component;
