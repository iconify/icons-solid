import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/u/u67tqacox.css';
import '../../css/p/pu-ed-b-h.css';
import '../../css/v/vqhcrfb3i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="u67tqacox"/><path class="pu-ed-b-h"/><path class="vqhcrfb3i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:avocado"} {...others} />);
}

export default Component;
