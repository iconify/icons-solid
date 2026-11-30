import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/y/yw227t0mb.css';
import '../../css/w/wd-bv-4yv.css';
import '../../css/b/bewc4obpi.css';
import '../../css/p/pe_oa_bbr.css';
import '../../css/v/vpzi2_bkn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="yw227t0mb"/><path class="wd-bv-4yv"/><path class="bewc4obpi"/><path class="pe_oa_bbr"/><path class="vpzi2_bkn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:arrow-up-0-1-duotone"} {...others} />);
}

export default Component;
