import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/z/zebz34q4w.css';
import '../../css/h/hbsntoz5a.css';
import '../../css/d/dgje39wvr.css';
import '../../css/g/g9nk91b7o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="wm-k zebz34q4w"/><path class="hbsntoz5a wm-a"/><path class="dgje39wvr wm-k"/><path class="g9nk91b7o wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:a-arrow-up-sketch"} {...others} />);
}

export default Component;
