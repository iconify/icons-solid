import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/iylbmbvcj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="iylbmbvcj"/><line x1="5" x2="19" y1="3" y2="3"/><line x1="5" x2="19" y1="21" y2="21"/><line x1="8" x2="16" y1="15" y2="15"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:hourglass-end"} {...others} />);
}

export default Component;
