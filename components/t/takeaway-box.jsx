import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/ty-k-qafl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ty-k-qafl"/><line x1="10" x2="9.25" y1="6.5" y2="10"/><line x1="14" x2="14.75" y1="6.5" y2="10"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:takeaway-box"} {...others} />);
}

export default Component;
