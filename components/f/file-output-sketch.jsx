import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/c/c9lnbhvlf.css';
import '../../css/g/gbj1nxbiu.css';
import '../../css/a/aie7dlbtp.css';
import '../../css/c/cfa4lublj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="c9lnbhvlf"/><path class="gbj1nxbiu wm-k"/><path class="aie7dlbtp wm-k"/><path class="cfa4lublj wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:file-output-sketch"} {...others} />);
}

export default Component;
