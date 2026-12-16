import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/a/asliqabah.css';
import '../../css/m/m9wvwqbcr.css';
import '../../css/p/pdsuge-bm.css';
import '../../css/m/m4s_lmbjt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="asliqabah"/><path class="m9wvwqbcr wm-a"/><path class="pdsuge-bm wm-k"/><path class="m4s_lmbjt wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:file-symlink-sketch"} {...others} />);
}

export default Component;
