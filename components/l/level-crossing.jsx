import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yn4kkob2s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="yn4kkob2s"/><line x1="12" x2="12" y1="12.14" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:level-crossing"} {...others} />);
}

export default Component;
