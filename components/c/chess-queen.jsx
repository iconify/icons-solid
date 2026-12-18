import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mn3a6_zvv.css';
import '../../css/b/bdcbpcc7d.css';
import '../../css/n/np8l_1dyn.css';
import '../../css/h/homc1wbld.css';
import '../../css/d/dcnjedjoy.css';
import '../../css/k/kwvav1b0n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="mn3a6_zvv"/><circle class="bdcbpcc7d"/><circle class="np8l_1dyn"/><circle class="homc1wbld"/><path class="dcnjedjoy"/><rect class="kwvav1b0n"/><line x1="8.25" x2="15.75" y1="14.25" y2="14.25"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:chess-queen"} {...others} />);
}

export default Component;
