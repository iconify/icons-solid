import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/smi2rlyzs.css';
import '../../css/d/d5ppwb57w.css';
import '../../css/o/ofkt_45xx.css';
import '../../css/r/r0jh6ccrr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="smi2rlyzs"/><circle class="d5ppwb57w"/><rect class="ofkt_45xx"/><path class="r0jh6ccrr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:caravan"} {...others} />);
}

export default Component;
