import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/h/hh745wkyo.css';
import '../../css/d/df3xwubco.css';
import '../../css/s/s9zfpkblt.css';
import '../../css/t/tug5nwbmc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="hh745wkyo wm-k"/><path class="df3xwubco wm-a"/><path class="s9zfpkblt wm-k"/><path class="tug5nwbmc wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:person-walking-sketch"} {...others} />);
}

export default Component;
