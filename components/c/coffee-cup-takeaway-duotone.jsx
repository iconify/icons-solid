import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mla400bnx.css';
import '../../css/r/r8mkxcczx.css';

const viewBox = {"width":256,"height":256};
const content = `<g class="cuyn6tgcc"><path class="mla400bnx"/><path class="r8mkxcczx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:coffee-cup-takeaway-duotone"} {...others} />);
}

export default Component;
