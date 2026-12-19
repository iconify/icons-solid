import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/h4fwun4_v.css';
import '../../css/d/dxgsu15_a.css';
import '../../css/e/exzgzbbka.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="h4fwun4_v"/><path class="dxgsu15_a"/><path class="exzgzbbka"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:medal-star-bulk"} {...others} />);
}

export default Component;
