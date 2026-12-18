import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/h8kzdhoiz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="h8kzdhoiz"/><line x1="7.5" x2="7.5" y1="7.5" y2="12"/><line x1="12" x2="12" y1="7.5" y2="12"/><line x1="16.5" x2="16.5" y1="7.5" y2="12"/><line x1="12" x2="16.5" y1="7.5" y2="7.5"/><line x1="12" x2="16.5" y1="12" y2="12"/><line x1="12" x2="16.5" y1="16.5" y2="16.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:crossword"} {...others} />);
}

export default Component;
