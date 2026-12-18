import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mlnzubcey.css';
import '../../css/k/k7mwl5bqu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="3" x2="21" y1="4" y2="4"/><line x1="9.5" x2="9.5" y1="4" y2="6"/><path class="mlnzubcey"/><path class="k7mwl5bqu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:coat-rack"} {...others} />);
}

export default Component;
