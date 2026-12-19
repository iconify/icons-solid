import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/e/ehv63zb4k.css';
import '../../css/k/kuwdtqbjv.css';
import '../../css/d/d7z-amxeo.css';
import '../../css/b/bj2r2ubam.css';
import '../../css/s/sndws3b8f.css';
import '../../css/f/f2vdelbay.css';
import '../../css/b/b41oqkbqv.css';
import '../../css/b/bo5u_hlev.css';
import '../../css/m/mdj65hwjt.css';
import '../../css/y/yjusm3bzs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ehv63zb4k"/><path class="kuwdtqbjv"/><path class="d7z-amxeo"/><path class="bj2r2ubam"/><path class="sndws3b8f"/></g><path class="f2vdelbay"/><path class="b41oqkbqv"/><path class="bo5u_hlev"/><path class="mdj65hwjt"/><path class="yjusm3bzs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:note-text-duotone"} {...others} />);
}

export default Component;
