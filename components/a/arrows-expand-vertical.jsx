import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/d3nplmz9h.css';
import '../../css/y/y_o-wpb0w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="4.5" x2="19.5" y1="12" y2="12"/><line x1="12" x2="12" y1="8.5" y2="3"/><path class="d3nplmz9h"/><line x1="12" x2="12" y1="15.5" y2="21"/><path class="y_o-wpb0w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:arrows-expand-vertical"} {...others} />);
}

export default Component;
