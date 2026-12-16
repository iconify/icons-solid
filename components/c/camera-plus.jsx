import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/o/oyuypxszm.css';
import '../../css/c/c6iqdwb7j.css';
import '../../css/b/bglb_-bwd.css';
import '../../css/c/cwyl_4q2j.css';
import '../../css/s/sgioq1pyn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="oyuypxszm wm-k"/><path class="c6iqdwb7j wm-k"/><path class="bglb_-bwd wm-s"/><path class="cwyl_4q2j"/><path class="sgioq1pyn wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:camera-plus"} {...others} />);
}

export default Component;
