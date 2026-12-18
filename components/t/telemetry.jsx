import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xocew51ph.css';
import '../../css/f/fn466qcjj.css';
import '../../css/r/rf2iq2_-s.css';
import '../../css/u/u1s7m-b_j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="xocew51ph"/><path class="fn466qcjj"/><line x1="12" x2="12" y1="10" y2="5.5"/><circle class="rf2iq2_-s"/><path class="u1s7m-b_j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:telemetry"} {...others} />);
}

export default Component;
