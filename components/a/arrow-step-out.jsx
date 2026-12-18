import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dveny7b_q.css';
import '../../css/u/u1d9q2mep.css';
import '../../css/n/nkymz2s0o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dveny7b_q"/><path class="u1d9q2mep"/><circle class="nkymz2s0o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:arrow-step-out"} {...others} />);
}

export default Component;
