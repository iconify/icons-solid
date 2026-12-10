import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hsnyvn01n.css';
import '../../css/a/ail5htbir.css';

const viewBox = {"width":256,"height":256};
const content = `<g class="cuyn6tgcc"><path class="hsnyvn01n"/><path class="ail5htbir"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:clock-lock-duotone"} {...others} />);
}

export default Component;
