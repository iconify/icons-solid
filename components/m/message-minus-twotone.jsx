import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vx2-p1bjy.css';
import '../../css/h/hsvkxub3v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vx2-p1bjy"/><path class="hsvkxub3v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:message-minus-twotone"} {...others} />);
}

export default Component;
