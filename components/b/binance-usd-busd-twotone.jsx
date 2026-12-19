import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/n/ns9ck4loj.css';
import '../../css/v/v9fceubiw.css';
import '../../css/o/obpwq5b_z.css';
import '../../css/k/kbgr_pkiz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="ns9ck4loj"/><path class="v9fceubiw"/><path class="obpwq5b_z"/><path class="kbgr_pkiz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:binance-usd-busd-twotone"} {...others} />);
}

export default Component;
