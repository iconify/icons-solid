import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/urdtk_qqh.css';
import '../../css/e/ew8lc9fxa.css';
import '../../css/q/qlzepfzmc.css';
import '../../css/t/twrzi4_mv.css';
import '../../css/f/fmhj44bht.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/i/ildyjjbka.css';
import '../../css/l/ltl8_ccdr.css';
import '../../css/o/ol3gi180u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="urdtk_qqh"/><path class="ew8lc9fxa"/><path class="qlzepfzmc"/><path class="twrzi4_mv"/><path class="fmhj44bht"/><path class="sxs-rfblv"/><path class="ildyjjbka"/><path class="ltl8_ccdr"/><path class="ol3gi180u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:trash-off-duotone"} {...others} />);
}

export default Component;
