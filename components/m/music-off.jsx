import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lu-66ebzq.css';
import '../../css/n/njjxklfjm.css';
import '../../css/y/ytrq-3b1n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="lu-66ebzq"/><circle class="njjxklfjm"/><path class="ytrq-3b1n"/><line x1="3" x2="21" y1="3" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:music-off"} {...others} />);
}

export default Component;
