import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lbcs_3b1z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="21" x2="3" y1="12" y2="12"/><path class="lbcs_3b1z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:arrow-long-left"} {...others} />);
}

export default Component;
