import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="3" x2="4.5" y1="4" y2="4"/><line x1="8" x2="21" y1="4" y2="4"/><line x1="3" x2="4.5" y1="8" y2="8"/><line x1="8" x2="21" y1="8" y2="8"/><line x1="3" x2="4.5" y1="12" y2="12"/><line x1="8" x2="21" y1="12" y2="12"/><line x1="3" x2="4.5" y1="16" y2="16"/><line x1="8" x2="21" y1="16" y2="16"/><line x1="3" x2="4.5" y1="20" y2="20"/><line x1="8" x2="21" y1="20" y2="20"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:view-compact"} {...others} />);
}

export default Component;
