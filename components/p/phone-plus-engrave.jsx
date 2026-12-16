import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/t/tlsu4zyio.css';
import '../../css/l/llhbhgbwo.css';
import '../../css/k/kgvl_ac0t.css';
import '../../css/s/spnf93r-f.css';
import '../../css/m/meq3lcc_g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="tlsu4zyio wm-k"/><path class="llhbhgbwo wm-s"/><path class="kgvl_ac0t wm-shadow"/><path class="spnf93r-f wm-k"/><path class="meq3lcc_g wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:phone-plus-engrave"} {...others} />);
}

export default Component;
