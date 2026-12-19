import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lkphofbls.css';
import '../../css/i/iv5ll0bhg.css';
import '../../css/h/hw9s-bb0x.css';
import '../../css/t/tg6g3p1gz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="lkphofbls"/><path class="iv5ll0bhg"/><path class="hw9s-bb0x"/><path class="tg6g3p1gz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:smart-car-bold"} {...others} />);
}

export default Component;
