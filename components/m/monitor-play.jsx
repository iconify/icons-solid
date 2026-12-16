import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/z/zoir7accb.css';
import '../../css/u/ubbsm14yh.css';
import '../../css/l/lgf0dc4va.css';
import '../../css/q/q6lk0mb6n.css';
import '../../css/u/u6lcmebpx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="wm-k zoir7accb"/><path class="ubbsm14yh wm-k"/><path class="lgf0dc4va wm-s"/><path class="q6lk0mb6n"/><path class="u6lcmebpx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:monitor-play"} {...others} />);
}

export default Component;
