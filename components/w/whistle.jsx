import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/w/wd31hq_um.css';
import '../../css/g/g4l6lubog.css';
import '../../css/i/iyv6kyhvp.css';
import '../../css/r/rgyv51_vz.css';
import '../../css/h/h8on4ebrk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="wd31hq_um wm-shadow"/><path class="g4l6lubog"/><path class="iyv6kyhvp"/><path class="rgyv51_vz"/><path class="h8on4ebrk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:whistle"} {...others} />);
}

export default Component;
