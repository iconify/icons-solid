import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fi8wtzbsr.css';
import '../../css/y/y66vqht-f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="fi8wtzbsr"/><path class="y66vqht-f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:whiteboard"} {...others} />);
}

export default Component;
