import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/v5w2zs4cj.css';
import '../../css/m/mun-thcti.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="cuyn6tgcc"><path class="v5w2zs4cj"/><path class="mun-thcti"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:avocado"} {...others} />);
}

export default Component;
