import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bpuzrd_7a.css';
import '../../css/u/uikfc7kay.css';
import '../../css/g/g4brz8bbi.css';
import '../../css/j/j0y4mjbuk.css';
import '../../css/x/xfrpq3asv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="bpuzrd_7a"/><path class="uikfc7kay"/><path class="g4brz8bbi"/><path class="j0y4mjbuk"/><path class="xfrpq3asv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:weight-essetional-bulk"} {...others} />);
}

export default Component;
