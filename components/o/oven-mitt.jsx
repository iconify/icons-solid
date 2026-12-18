import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y2_d18bym.css';
import '../../css/m/m3_h-6mrt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="y2_d18bym"/><rect class="m3_h-6mrt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:oven-mitt"} {...others} />);
}

export default Component;
