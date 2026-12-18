import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/se6ekdbsu.css';
import '../../css/i/iz6z5zqsu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="se6ekdbsu"/><path class="iz6z5zqsu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:arrow-curve-down-left"} {...others} />);
}

export default Component;
