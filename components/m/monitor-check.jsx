import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/h/hh6n8kbaa.css';
import '../../css/q/q6lk0mb6n.css';
import '../../css/u/u6lcmebpx.css';
import '../../css/h/hv1awmbtw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="hh6n8kbaa wm-k"/><path class="q6lk0mb6n"/><path class="u6lcmebpx"/><path class="hv1awmbtw wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:monitor-check"} {...others} />);
}

export default Component;
