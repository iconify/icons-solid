import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/incicvb6s.css';
import '../../css/k/k2ukzqbwu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="incicvb6s"/><path class="k2ukzqbwu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:welding-mask"} {...others} />);
}

export default Component;
