import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/t/ts706p9ql.css';
import '../../css/j/jsweps45s.css';
import '../../css/s/s2d3ko3ua.css';
import '../../css/u/uldj3g-1s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="ts706p9ql"/><path class="jsweps45s"/><path class="s2d3ko3ua"/><path class="uldj3g-1s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:case-lower-duotone"} {...others} />);
}

export default Component;
