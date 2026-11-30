import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zkdeksfep.css';
import '../../css/z/zd0ot_bhl.css';
import '../../css/w/wpabagdom.css';
import '../../css/p/psu6kcc7g.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="cuyn6tgcc"><path class="zkdeksfep"/><path class="zd0ot_bhl"/><path class="wpabagdom"/><path class="psu6kcc7g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:hard-drive"} {...others} />);
}

export default Component;
