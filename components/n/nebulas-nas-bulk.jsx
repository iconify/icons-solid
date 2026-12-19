import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/ap2ilbblh.css';
import '../../css/s/sh597ibqz.css';
import '../../css/i/icsh73pji.css';
import '../../css/w/wltvlofdg.css';
import '../../css/c/cm7gpebhg.css';
import '../../css/e/eznv9xb3v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ap2ilbblh"/><path class="sh597ibqz"/><path class="icsh73pji"/><path class="wltvlofdg"/><path class="cm7gpebhg"/><path class="eznv9xb3v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:nebulas-nas-bulk"} {...others} />);
}

export default Component;
