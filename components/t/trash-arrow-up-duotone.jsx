import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/f3p0m8b5d.css';
import '../../css/d/d99qg0bkc.css';

const viewBox = {"width":256,"height":256};
const content = `<g class="cuyn6tgcc"><path class="f3p0m8b5d"/><path class="d99qg0bkc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:trash-arrow-up-duotone"} {...others} />);
}

export default Component;
