import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/sxxn-vbgt.css';
import '../../css/l/llc6mabsz.css';
import '../../css/o/ojea60bmv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="sxxn-vbgt"/><path class="llc6mabsz"/><circle class="ojea60bmv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:goat"} {...others} />);
}

export default Component;
