import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vkg6wz7io.css';
import '../../css/j/jy50pbp7z.css';
import '../../css/g/gkax-vi4z.css';
import '../../css/v/vbd-33-vf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="vkg6wz7io"/><path class="jy50pbp7z"/><path class="gkax-vi4z"/><path class="vbd-33-vf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:enter-fullscreen"} {...others} />);
}

export default Component;
