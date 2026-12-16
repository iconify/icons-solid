import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/u/udso0hb8y.css';
import '../../css/u/uqdwaxuxs.css';
import '../../css/b/bglb_-bwd.css';
import '../../css/n/nsejdyb3z.css';
import '../../css/v/vfxl1ibiy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="udso0hb8y wm-k"/><path class="uqdwaxuxs wm-k"/><path class="bglb_-bwd wm-s"/><path class="nsejdyb3z"/><path class="vfxl1ibiy wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:image-minus"} {...others} />);
}

export default Component;
