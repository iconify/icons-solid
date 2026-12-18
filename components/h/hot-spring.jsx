import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/g_ny4rb7v.css';
import '../../css/l/l3ivhzbcq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="g_ny4rb7v"/><path class="l3ivhzbcq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:hot-spring"} {...others} />);
}

export default Component;
