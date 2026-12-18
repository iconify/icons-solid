import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qz4r_j1lm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="3" x2="3" y1="7.5" y2="19.5"/><line x1="21" x2="21" y1="3.5" y2="8.5"/><line x1="21" x2="21" y1="12.5" y2="20.5"/><path class="qz4r_j1lm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:chart-sankey"} {...others} />);
}

export default Component;
