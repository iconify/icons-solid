import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tpqclbftg.css';
import '../../css/p/pou76_n-h.css';
import '../../css/d/drxqm4wok.css';
import '../../css/d/dq13v3w6c.css';
import '../../css/l/lsz0ozb0n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="tpqclbftg"/><path class="pou76_n-h"/><circle class="drxqm4wok"/><circle class="dq13v3w6c"/><path class="lsz0ozb0n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:tiger"} {...others} />);
}

export default Component;
