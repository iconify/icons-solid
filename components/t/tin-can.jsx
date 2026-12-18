import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/s77zukbyb.css';
import '../../css/l/lqd3fwu8j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="s77zukbyb"/><path class="lqd3fwu8j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:tin-can"} {...others} />);
}

export default Component;
