import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/i_nesabmu.css';
import '../../css/f/f1y79885h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="i_nesabmu"/><line x1="12" x2="12" y1="16.5" y2="8"/><path class="f1y79885h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:level-up"} {...others} />);
}

export default Component;
