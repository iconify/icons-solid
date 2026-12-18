import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/w-e9hqb_q.css';
import '../../css/d/d3jzt3brg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="w-e9hqb_q"/><path class="d3jzt3brg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:pulse-oximeter"} {...others} />);
}

export default Component;
