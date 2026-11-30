import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/c3_q0jvvu.css';
import '../../css/c/cgkop7b5z.css';
import '../../css/t/thrkcob8r.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="cuyn6tgcc"><path class="c3_q0jvvu"/><path class="cgkop7b5z"/><path class="thrkcob8r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:tornado"} {...others} />);
}

export default Component;
