import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/px-o9ioka.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="px-o9ioka"/><line x1="12" x2="12" y1="9" y2="17.25"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:thermometer"} {...others} />);
}

export default Component;
