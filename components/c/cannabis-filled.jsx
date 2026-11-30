import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/h9lut2byu.css';
import '../../css/s/smyij3pov.css';
import '../../css/o/onqhcnh3x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="h9lut2byu"/><path class="smyij3pov"/><path class="onqhcnh3x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:cannabis-filled"} {...others} />);
}

export default Component;
