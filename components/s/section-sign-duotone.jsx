import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/rm91rf1kv.css';
import '../../css/o/opeqtxl3i.css';

const viewBox = {"width":256,"height":256};
const content = `<g class="cuyn6tgcc"><path class="rm91rf1kv"/><path class="opeqtxl3i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:section-sign-duotone"} {...others} />);
}

export default Component;
