import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/j/jy8l1_brl.css';
import '../../css/p/pe15wn1er.css';
import '../../css/s/s-ny6jwbi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="jy8l1_brl"/><path class="pe15wn1er"/><path class="s-ny6jwbi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:line-arrow-up-broken"} {...others} />);
}

export default Component;
