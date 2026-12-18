import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/q/qaestfbsf.css';
import '../../css/a/aypulcbqr.css';
import '../../css/p/pdpwjtbub.css';
import '../../css/l/lzfc7kbjq.css';
import '../../css/s/s-6346brl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="qaestfbsf"/><path class="aypulcbqr"/><path class="pdpwjtbub"/><path class="lzfc7kbjq"/><path class="s-6346brl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:coffee-2"} {...others} />);
}

export default Component;
