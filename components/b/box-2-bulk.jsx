import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/r65yp476s.css';
import '../../css/g/g9tl8abyn.css';
import '../../css/x/xpmrd-33b.css';
import '../../css/w/wp5c35bgf.css';
import '../../css/q/qyzi0_f-z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="r65yp476s"/><path class="g9tl8abyn"/><path class="xpmrd-33b"/><path class="wp5c35bgf"/><path class="qyzi0_f-z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:box-2-bulk"} {...others} />);
}

export default Component;
