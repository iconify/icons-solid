import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cnnnkpbag.css';
import '../../css/r/r_qbu8bnr.css';

const viewBox = {"width":256,"height":256};
const content = `<g class="cuyn6tgcc"><path class="cnnnkpbag"/><path class="r_qbu8bnr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:sundial-duotone"} {...others} />);
}

export default Component;
