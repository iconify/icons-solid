import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/z/zpqeanbke.css';
import '../../css/q/qglsdwbfm.css';
import '../../css/d/d1rrxjb6g.css';
import '../../css/q/q5zki7buu.css';
import '../../css/y/yppf1sb7c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="zpqeanbke"/><path class="qglsdwbfm"/><path class="d1rrxjb6g"/><path class="q5zki7buu"/><path class="yppf1sb7c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:playlist-duotone"} {...others} />);
}

export default Component;
