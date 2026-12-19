import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/saw49powp.css';
import '../../css/v/vrrvg_b0b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="saw49powp"/><path class="vrrvg_b0b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:home-twotone"} {...others} />);
}

export default Component;
