import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y4t4cwb9q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="y4t4cwb9q"/><line x1="3.5" x2="20.5" y1="20" y2="20"/><line x1="9.37" x2="14.63" y1="9.5" y2="9.5"/><line x1="8.03" x2="15.97" y1="14.5" y2="14.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:traffic-cone"} {...others} />);
}

export default Component;
