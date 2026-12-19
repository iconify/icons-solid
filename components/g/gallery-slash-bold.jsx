import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/i58vyeb_g.css';
import '../../css/b/beene2b4z.css';
import '../../css/g/g4ox2kago.css';
import '../../css/b/beubnmyra.css';
import '../../css/s/s_u_-1b9j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="i58vyeb_g"/><path class="beene2b4z"/><path class="g4ox2kago"/><path class="beubnmyra"/><path class="s_u_-1b9j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:gallery-slash-bold"} {...others} />);
}

export default Component;
