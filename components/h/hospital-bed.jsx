import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/t/twerk8aqr.css';
import '../../css/t/t_c7-o02m.css';
import '../../css/s/s56m9tbad.css';
import '../../css/k/k00i_npok.css';
import '../../css/p/pov2u4kys.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="twerk8aqr wm-k"/><path class="t_c7-o02m wm-a"/><path class="s56m9tbad"/><path class="k00i_npok"/><path class="pov2u4kys wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:hospital-bed"} {...others} />);
}

export default Component;
