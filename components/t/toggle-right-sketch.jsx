import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/i/ii_sdkbbg.css';
import '../../css/v/vw-gcxbei.css';
import '../../css/t/tuj0n_duz.css';
import '../../css/s/syua4j-hn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="ii_sdkbbg"/><path class="vw-gcxbei wm-k"/><path class="tuj0n_duz wm-a"/><path class="syua4j-hn wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:toggle-right-sketch"} {...others} />);
}

export default Component;
