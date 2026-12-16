import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/s/s_12k_vtx.css';
import '../../css/j/j4hjb3bqk.css';
import '../../css/o/on64kqbvh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="s_12k_vtx"/><path class="j4hjb3bqk"/><path class="on64kqbvh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:lungs"} {...others} />);
}

export default Component;
