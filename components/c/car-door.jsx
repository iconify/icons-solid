import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/h8qumfbyo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="h8qumfbyo"/><line x1="4" x2="19.75" y1="11" y2="11"/><line x1="14" x2="16.5" y1="14.5" y2="14.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:car-door"} {...others} />);
}

export default Component;
