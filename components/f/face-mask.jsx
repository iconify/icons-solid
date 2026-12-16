import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/e/eryoh7a9q.css';
import '../../css/z/z_xwp4b_j.css';
import '../../css/b/b8vz0r0ll.css';
import '../../css/c/ctsc7lboo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="eryoh7a9q wm-shadow"/><path class="z_xwp4b_j"/><path class="b8vz0r0ll wm-shine"/><path class="ctsc7lboo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:face-mask"} {...others} />);
}

export default Component;
