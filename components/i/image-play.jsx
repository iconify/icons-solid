import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/o/oc2ixkbdg.css';
import '../../css/s/sxh2y4cne.css';
import '../../css/d/dslivdd3t.css';
import '../../css/r/rhtxgnb0i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="oc2ixkbdg wm-k"/><path class="sxh2y4cne wm-k"/><path class="dslivdd3t wm-s"/><path class="rhtxgnb0i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:image-play"} {...others} />);
}

export default Component;
