import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/otzbzwb-m.css';
import '../../css/l/l1q4dwbzi.css';
import '../../css/m/m-c0geb2m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="otzbzwb-m"/><path class="l1q4dwbzi"/><rect class="m-c0geb2m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:light-meter"} {...others} />);
}

export default Component;
