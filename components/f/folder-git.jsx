import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/n/npc3kcc_g.css';
import '../../css/x/x8j45_s5h.css';
import '../../css/s/sx60i1-5q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="npc3kcc_g"/><path class="x8j45_s5h"/><path class="sx60i1-5q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:folder-git"} {...others} />);
}

export default Component;
