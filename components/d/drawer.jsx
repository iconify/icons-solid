import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/j13rtob-n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="j13rtob-n"/><line x1="10" x2="14" y1="17.25" y2="17.25"/><line x1="10" x2="14" y1="6.5" y2="6.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:drawer"} {...others} />);
}

export default Component;
