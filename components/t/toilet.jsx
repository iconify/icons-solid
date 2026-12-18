import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/ewf0h5rih.css';
import '../../css/v/vvj3h8bgg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="ewf0h5rih"/><path class="vvj3h8bgg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:toilet"} {...others} />);
}

export default Component;
