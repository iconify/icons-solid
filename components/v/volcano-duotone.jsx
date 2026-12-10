import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/t6aen5c4j.css';
import '../../css/r/ree6ctyed.css';

const viewBox = {"width":256,"height":256};
const content = `<g class="cuyn6tgcc"><path class="t6aen5c4j"/><path class="ree6ctyed"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:volcano-duotone"} {...others} />);
}

export default Component;
