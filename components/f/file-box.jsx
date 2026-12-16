import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/b/b4l4yrh0q.css';
import '../../css/t/t20xnac_q.css';
import '../../css/e/ev0y0bcgr.css';
import '../../css/n/nt-s8dbfk.css';
import '../../css/d/d7h5amb5x.css';
import '../../css/m/mjcxe7tyk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="b4l4yrh0q wm-shadow"/><path class="t20xnac_q"/><path class="ev0y0bcgr"/><path class="nt-s8dbfk"/><path class="d7h5amb5x"/><path class="mjcxe7tyk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:file-box"} {...others} />);
}

export default Component;
