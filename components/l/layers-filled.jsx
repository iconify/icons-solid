import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/d8i25gbub.css';
import '../../css/d/dj13v5b8d.css';
import '../../css/r/ri499z-mz.css';
import '../../css/x/xkdwwkbtt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="d8i25gbub"/><path class="dj13v5b8d"/><path class="ri499z-mz"/><path class="xkdwwkbtt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:layers-filled"} {...others} />);
}

export default Component;
