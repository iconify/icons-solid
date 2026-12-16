import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/i/iwfa4pbfb.css';
import '../../css/m/ma0ql88mi.css';
import '../../css/a/ahm466dqi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="iwfa4pbfb wm-a"/><path class="ma0ql88mi wm-k"/><path class="ahm466dqi wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:cow-sketch"} {...others} />);
}

export default Component;
