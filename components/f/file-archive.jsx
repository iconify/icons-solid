import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/p/pvot_xbmz.css';
import '../../css/g/gmenxachv.css';
import '../../css/d/dq0h55byt.css';
import '../../css/m/mwmumxblx.css';
import '../../css/p/p-gx92biy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="pvot_xbmz wm-shadow"/><path class="gmenxachv wm-shadow"/><path class="dq0h55byt"/><path class="mwmumxblx"/><path class="p-gx92biy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:file-archive"} {...others} />);
}

export default Component;
