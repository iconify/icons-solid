import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/e/e6qxinbke.css';
import '../../css/v/v2y8rabcl.css';
import '../../css/n/nn0cr4f_a.css';
import '../../css/q/qt6_uu2re.css';
import '../../css/i/ihedwqblc.css';
import '../../css/u/uavvuxbfd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="e6qxinbke wm-shadow"/><path class="v2y8rabcl"/><path class="nn0cr4f_a"/><path class="qt6_uu2re"/><path class="ihedwqblc"/><path class="uavvuxbfd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:folder-output"} {...others} />);
}

export default Component;
