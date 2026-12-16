import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/voi94e9tk.css';
import '../../css/b/bi9s7zb-u.css';
import '../../css/v/v1l-j0u4w.css';
import '../../css/d/dv57jcc5n.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="voi94e9tk wm-k"/><path class="bi9s7zb-u wm-k"/><path class="v1l-j0u4w wm-k"/><path class="dv57jcc5n wm-k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:cable-car"} {...others} />);
}

export default Component;
