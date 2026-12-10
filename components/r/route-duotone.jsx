import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/j6t34cbcg.css';
import '../../css/x/xxwi09z6z.css';

const viewBox = {"width":256,"height":256};
const content = `<g class="cuyn6tgcc"><path class="j6t34cbcg"/><path class="xxwi09z6z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:route-duotone"} {...others} />);
}

export default Component;
