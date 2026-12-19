import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zg1vp6bjg.css';
import '../../css/t/tpyjszbvj.css';
import '../../css/e/eswtx4b2q.css';
import '../../css/y/ylp01-7yc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="zg1vp6bjg"/><path class="tpyjszbvj"/><path class="eswtx4b2q"/><path class="ylp01-7yc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:reserve-bulk"} {...others} />);
}

export default Component;
