import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/c/c9fxj5l-c.css';
import '../../css/x/x5eb8q7zb.css';
import '../../css/p/ppc7f-b1t.css';
import '../../css/i/i90orrbwv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="c9fxj5l-c"/><path class="wm-k x5eb8q7zb"/><path class="ppc7f-b1t wm-k"/><path class="i90orrbwv wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:shield-ellipsis-sketch"} {...others} />);
}

export default Component;
