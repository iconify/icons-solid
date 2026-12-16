import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/t/tw3sfyn8b.css';
import '../../css/m/m2s_ux-ta.css';
import '../../css/f/f1qq8ugrf.css';
import '../../css/s/sukohubkj.css';
import '../../css/d/d9068bb3u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="tw3sfyn8b wm-k"/><path class="m2s_ux-ta wm-a"/><path class="f1qq8ugrf wm-shadow"/><path class="sukohubkj wm-a"/><path class="d9068bb3u wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:chart-waterfall-engrave"} {...others} />);
}

export default Component;
