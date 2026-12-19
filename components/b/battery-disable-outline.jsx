import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zxymiqw1x.css';
import '../../css/v/v8gx07lff.css';
import '../../css/k/kq395kbwt.css';
import '../../css/d/d6a-pqbtv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="zxymiqw1x"/><path class="v8gx07lff"/><path class="kq395kbwt"/><path class="d6a-pqbtv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:battery-disable-outline"} {...others} />);
}

export default Component;
