import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/khnn2mo2n.css';
import '../../css/t/tu-j005bd.css';

const viewBox = {"width":256,"height":256};
const content = `<g class="cuyn6tgcc"><path class="khnn2mo2n"/><path class="tu-j005bd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:mountain-duotone"} {...others} />);
}

export default Component;
