import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/dmbz1xbfz.css';
import '../../css/v/v_pr-lbbf.css';
import '../../css/o/obpwq5b_z.css';
import '../../css/k/kbgr_pkiz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="dmbz1xbfz"/><path class="v_pr-lbbf"/><path class="obpwq5b_z"/><path class="kbgr_pkiz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:binance-usd-busd-bulk"} {...others} />);
}

export default Component;
