import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/ji76vwbno.css';
import '../../css/t/txrf0ubeq.css';
import '../../css/f/frl-8_q3t.css';
import '../../css/h/h0sz49hrp.css';
import '../../css/a/al1_nbccl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="ji76vwbno"/><line x1="13.5" x2="13.5" y1="4" y2="20"/><line x1="13.5" x2="21.5" y1="12" y2="12"/><circle class="txrf0ubeq"/><path class="frl-8_q3t"/><circle class="h0sz49hrp"/><circle class="al1_nbccl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:video-conference"} {...others} />);
}

export default Component;
