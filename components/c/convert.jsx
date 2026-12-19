import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y--uqlblo.css';
import '../../css/j/j5hx78btl.css';
import '../../css/u/usuli1fqg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="y--uqlblo"/><path class="j5hx78btl"/><path class="usuli1fqg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:convert"} {...others} />);
}

export default Component;
