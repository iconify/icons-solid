import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rb9x1q2px.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="7.5" x2="16.5" y1="12" y2="12"/><path class="rb9x1q2px"/><line x1="4" x2="4" y1="4" y2="20"/><line x1="20" x2="20" y1="4" y2="20"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:fit-width"} {...others} />);
}

export default Component;
