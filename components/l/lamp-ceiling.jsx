import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/a/ax5h1fbhg.css';
import '../../css/m/mv_0q38gk.css';
import '../../css/w/wo2ogyeoi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="ax5h1fbhg wm-k"/><path class="mv_0q38gk wm-a"/><path class="wo2ogyeoi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:lamp-ceiling"} {...others} />);
}

export default Component;
