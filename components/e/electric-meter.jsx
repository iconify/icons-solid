import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/djn6lybgu.css';
import '../../css/r/rp1b-7bpf.css';
import '../../css/t/t-67tfh7k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="djn6lybgu"/><rect class="rp1b-7bpf"/><path class="t-67tfh7k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:electric-meter"} {...others} />);
}

export default Component;
