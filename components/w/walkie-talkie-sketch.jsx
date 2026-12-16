import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/a/aosxknbnb.css';
import '../../css/n/n8r5m9mrv.css';
import '../../css/z/zokycqbtb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="aosxknbnb wm-a"/><path class="n8r5m9mrv wm-k"/><path class="wm-a zokycqbtb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:walkie-talkie-sketch"} {...others} />);
}

export default Component;
