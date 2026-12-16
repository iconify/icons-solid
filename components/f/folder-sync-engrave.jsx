import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/l/la3twobxj.css';
import '../../css/y/y_jfvcwtp.css';
import '../../css/l/l484bmbsu.css';
import '../../css/p/pviwckbit.css';
import '../../css/d/dyknlebwh.css';
import '../../css/l/lt5efwb2o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="la3twobxj wm-k"/><path class="wm-shadow y_jfvcwtp"/><path class="l484bmbsu wm-k"/><path class="pviwckbit wm-a"/><path class="dyknlebwh wm-a"/><path class="lt5efwb2o wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:folder-sync-engrave"} {...others} />);
}

export default Component;
