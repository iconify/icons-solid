import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kp1yfnw-o.css';
import '../../css/y/yi25p9d8g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="kp1yfnw-o"/><path class="yi25p9d8g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:diamonds"} {...others} />);
}

export default Component;
