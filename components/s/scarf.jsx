import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/f41qddu8g.css';
import '../../css/u/uzv5bw_9n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="f41qddu8g"/><path class="uzv5bw_9n"/><line x1="8.5" x2="8.5" y1="19.25" y2="21"/><line x1="11" x2="11" y1="19.25" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:scarf"} {...others} />);
}

export default Component;
