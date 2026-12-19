import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/l/l_xkk1bxg.css';
import '../../css/z/zspmaqbkr.css';
import '../../css/p/prvfvupmd.css';
import '../../css/d/dwos_jbqr.css';
import '../../css/d/dkyxuebqa.css';
import '../../css/z/zfs_f-b_o.css';
import '../../css/n/n4v9o-bss.css';
import '../../css/g/ggcdr5dpg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="l_xkk1bxg"/><path class="zspmaqbkr"/><path class="prvfvupmd"/><path class="dwos_jbqr"/></g><path class="dkyxuebqa"/><path class="zfs_f-b_o"/><path class="n4v9o-bss"/><path class="ggcdr5dpg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:google-play-duotone"} {...others} />);
}

export default Component;
