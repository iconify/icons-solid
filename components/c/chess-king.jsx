import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rucivg-0u.css';
import '../../css/k/kwvav1b0n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rucivg-0u"/><rect class="kwvav1b0n"/><line x1="8.25" x2="15.75" y1="14.25" y2="14.25"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:chess-king"} {...others} />);
}

export default Component;
