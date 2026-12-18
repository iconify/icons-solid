import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/sk-0enkoi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="sk-0enkoi"/><line x1="8.5" x2="15.5" y1="11" y2="11"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:tab"} {...others} />);
}

export default Component;
