import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y_7sm7bxx.css';
import '../../css/y/yt6f7r3pm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="y_7sm7bxx"/><path class="yt6f7r3pm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:backspace"} {...others} />);
}

export default Component;
