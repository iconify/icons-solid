import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/ryox6dbnk.css';
import '../../css/r/rktpgcbyo.css';
import '../../css/z/zipd-3s_h.css';
import '../../css/u/ur9xeyfit.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ryox6dbnk wm-k"/><path class="rktpgcbyo wm-k"/><path class="wm-deco zipd-3s_h"/><path class="ur9xeyfit wm-s"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:champagne-toast"} {...others} />);
}

export default Component;
