import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/m5izxujgs.css';
import '../../css/x/xuqjvcc-h.css';
import '../../css/i/i8qv5acvc.css';
import '../../css/w/w28xdwj5g.css';
import '../../css/y/yg8iqfbjv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="m5izxujgs"/><path class="xuqjvcc-h"/><path class="i8qv5acvc"/><path class="w28xdwj5g"/><path class="yg8iqfbjv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:quote-down-square-broken"} {...others} />);
}

export default Component;
