import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/z-vk8gb7k.css';
import '../../css/a/ai-0_9jyd.css';

const viewBox = {"width":256,"height":256};
const content = `<g class="cuyn6tgcc"><path class="z-vk8gb7k"/><path class="ai-0_9jyd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:waterfall-duotone"} {...others} />);
}

export default Component;
