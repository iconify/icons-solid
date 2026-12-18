import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rd53s17yc.css';
import '../../css/m/mhuyvwsfb.css';
import '../../css/f/fi_8f_r8d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rd53s17yc"/><path class="mhuyvwsfb"/><path class="fi_8f_r8d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:sailboat"} {...others} />);
}

export default Component;
