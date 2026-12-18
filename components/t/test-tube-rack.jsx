import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vmauvmbik.css';
import '../../css/t/tb3o_u2ty.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vmauvmbik"/><rect class="tb3o_u2ty"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:test-tube-rack"} {...others} />);
}

export default Component;
