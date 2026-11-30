import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/s9febibtw.css';
import '../../css/w/wzbtc512b.css';
import '../../css/s/s_oksbbea.css';
import '../../css/y/y6e3kecwn.css';
import '../../css/u/uilgr-blv.css';
import '../../css/q/qfybojpch.css';
import '../../css/u/uo_t3hg_y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="s9febibtw"/><path class="wzbtc512b"/><path class="s_oksbbea"/><path class="y6e3kecwn"/><path class="uilgr-blv"/><path class="qfybojpch"/><path class="uo_t3hg_y"/><path class="wzbtc512b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:banknote-up-duotone"} {...others} />);
}

export default Component;
