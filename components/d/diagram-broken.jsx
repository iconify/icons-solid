import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/m/matok5bfi.css';
import '../../css/y/yueyx58jl.css';
import '../../css/w/w7x437b1r.css';
import '../../css/i/ix7k-zhcr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="matok5bfi"/><path class="yueyx58jl"/><path class="w7x437b1r"/><path class="ix7k-zhcr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:diagram-broken"} {...others} />);
}

export default Component;
