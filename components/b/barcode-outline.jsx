import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/m4wlcoikb.css';
import '../../css/r/rj3j-2bma.css';
import '../../css/x/xp5pg-0dj.css';
import '../../css/r/rr3h96jqi.css';
import '../../css/d/dzgf4npmn.css';
import '../../css/a/aaxlngbid.css';
import '../../css/g/g26z39b8u.css';
import '../../css/h/hadjcxjrr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="m4wlcoikb"/><path class="rj3j-2bma"/><path class="xp5pg-0dj"/><path class="rr3h96jqi"/><path class="dzgf4npmn"/><path class="aaxlngbid"/><path class="g26z39b8u"/><path class="hadjcxjrr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:barcode-outline"} {...others} />);
}

export default Component;
