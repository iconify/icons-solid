import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bpyd80tdz.css';
import '../../css/r/rqqek4big.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="bpyd80tdz"/><path class="rqqek4big"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:copy"} {...others} />);
}

export default Component;
