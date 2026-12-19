import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/w61-dsbcp.css';
import '../../css/r/rc52uwakv.css';
import '../../css/d/dv9snsbmj.css';
import '../../css/j/j0y4mjbuk.css';
import '../../css/x/xfrpq3asv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="w61-dsbcp"/><path class="rc52uwakv"/><path class="dv9snsbmj"/><path class="j0y4mjbuk"/><path class="xfrpq3asv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:weight-essetional-outline"} {...others} />);
}

export default Component;
