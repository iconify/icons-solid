import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/v/vdhc49bkd.css';
import '../../css/m/m58oaacem.css';
import '../../css/k/kj87kx65t.css';
import '../../css/q/qwsf1pb5k.css';
import '../../css/p/pgwne0bii.css';
import '../../css/g/g5nq5fb_k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="vdhc49bkd wm-k"/><path class="m58oaacem wm-a"/><path class="kj87kx65t wm-shadow"/><path class="qwsf1pb5k wm-k"/><path class="pgwne0bii wm-k"/><path class="g5nq5fb_k wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:snake-engrave"} {...others} />);
}

export default Component;
