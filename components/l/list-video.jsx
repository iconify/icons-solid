import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/d/d_-5ojb1o.css';
import '../../css/e/e9r_mgvlk.css';
import '../../css/k/kcheywbbs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="d_-5ojb1o wm-shadow"/><path class="e9r_mgvlk"/><path class="kcheywbbs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:list-video"} {...others} />);
}

export default Component;
