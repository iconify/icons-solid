import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/x-x0ofiog.css';
import '../../css/h/h_g2q2z6f.css';

const viewBox = {"width":256,"height":256};
const content = `<g class="cuyn6tgcc"><path class="x-x0ofiog"/><path class="h_g2q2z6f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:sun-moon-duotone"} {...others} />);
}

export default Component;
