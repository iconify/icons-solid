import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gsljs4bjq.css';
import '../../css/l/l5ajex2ph.css';
import '../../css/o/ozul86ofh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="gsljs4bjq"/><circle class="l5ajex2ph"/><circle class="ozul86ofh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:paint-splatter"} {...others} />);
}

export default Component;
