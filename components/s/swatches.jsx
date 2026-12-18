import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/j78w0m21j.css';
import '../../css/f/fldoe0pgz.css';
import '../../css/t/tm2jjrbfq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="j78w0m21j"/><path class="fldoe0pgz"/><circle class="tm2jjrbfq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:swatches"} {...others} />);
}

export default Component;
