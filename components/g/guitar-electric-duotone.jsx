import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/j_o1ks4pm.css';
import '../../css/z/zcnx1bc1s.css';

const viewBox = {"width":256,"height":256};
const content = `<g class="cuyn6tgcc"><path class="j_o1ks4pm"/><path class="zcnx1bc1s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:guitar-electric-duotone"} {...others} />);
}

export default Component;
