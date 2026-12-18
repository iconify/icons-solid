import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dhqsu6bad.css';
import '../../css/c/cwanqab8m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dhqsu6bad"/><line x1="4.5" x2="19.5" y1="8.5" y2="8.5"/><rect class="cwanqab8m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:case-file"} {...others} />);
}

export default Component;
