import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/b/b4l4yrh0q.css';
import '../../css/b/bd4sh8bzu.css';
import '../../css/t/t6dq3db4l.css';
import '../../css/h/h_sb7fp5t.css';
import '../../css/q/qy5wppb0j.css';
import '../../css/l/l3to4n-9g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="b4l4yrh0q wm-shadow"/><path class="bd4sh8bzu"/><path class="t6dq3db4l"/><path class="h_sb7fp5t"/><path class="qy5wppb0j"/><path class="l3to4n-9g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:file-user"} {...others} />);
}

export default Component;
