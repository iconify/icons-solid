import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/e/ea1h9aceb.css';
import '../../css/b/bibmo2aph.css';
import '../../css/s/sepl_4bct.css';
import '../../css/a/aebdvsb1k.css';
import '../../css/t/tm_swsbqu.css';
import '../../css/r/rgve52bxs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="ea1h9aceb wm-k"/><path class="bibmo2aph wm-a"/><path class="sepl_4bct wm-shadow"/><path class="aebdvsb1k wm-k"/><path class="tm_swsbqu wm-k"/><path class="rgve52bxs wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:tractor-engrave"} {...others} />);
}

export default Component;
