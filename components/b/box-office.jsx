import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vuo6zub8j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vuo6zub8j"/><line x1="14" x2="14" y1="14" y2="18.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:box-office"} {...others} />);
}

export default Component;
