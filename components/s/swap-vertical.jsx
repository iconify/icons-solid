import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/uo-hshi1h.css';
import '../../css/a/alliivber.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="8" x2="8" y1="20" y2="4"/><path class="uo-hshi1h"/><line x1="16" x2="16" y1="4" y2="20"/><path class="alliivber"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:swap-vertical"} {...others} />);
}

export default Component;
