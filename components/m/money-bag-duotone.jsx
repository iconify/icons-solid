import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fc1i1b7zt.css';
import '../../css/a/af6waxbhj.css';

const viewBox = {"width":256,"height":256};
const content = `<g class="cuyn6tgcc"><path class="fc1i1b7zt"/><path class="af6waxbhj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:money-bag-duotone"} {...others} />);
}

export default Component;
