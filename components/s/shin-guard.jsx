import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/i992accyc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="i992accyc"/><line x1="4.5" x2="19.5" y1="8.5" y2="8.5"/><line x1="4.5" x2="19.5" y1="15" y2="15"/><line x1="12" x2="12" y1="10.75" y2="12.75"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:shin-guard"} {...others} />);
}

export default Component;
