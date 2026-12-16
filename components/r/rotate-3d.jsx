import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/r/rl-htpeot.css';
import '../../css/l/la3vh--al.css';
import '../../css/d/din6_vbnq.css';
import '../../css/b/bina4xbdp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="rl-htpeot wm-shadow"/><path class="la3vh--al"/><path class="din6_vbnq"/><path class="bina4xbdp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:rotate-3d"} {...others} />);
}

export default Component;
