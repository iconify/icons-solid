import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/op30z3bsr.css';
import '../../css/d/dcrjjzb0c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="op30z3bsr"/><line x1="11.97" x2="7.03" y1="16.97" y2="12.03"/><path class="dcrjjzb0c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:vitamins"} {...others} />);
}

export default Component;
