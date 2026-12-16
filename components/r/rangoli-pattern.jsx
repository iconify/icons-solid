import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/a/az65dlbjw.css';
import '../../css/x/xdujnacqz.css';
import '../../css/y/y28mtwgtn.css';
import '../../css/m/m7tvn_bxv.css';
import '../../css/d/dchmonbfu.css';
import '../../css/w/w1ey8pnwb.css';
import '../../css/u/ubafz1rrf.css';
import '../../css/t/t2cdfg4io.css';
import '../../css/t/tkcttcb4s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="az65dlbjw wm-shadow"/><path class="xdujnacqz"/><path class="y28mtwgtn"/><path class="m7tvn_bxv"/><path class="dchmonbfu wm-a"/><path class="w1ey8pnwb wm-a"/><path class="ubafz1rrf wm-shine"/><path class="t2cdfg4io"/><path class="tkcttcb4s wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:rangoli-pattern"} {...others} />);
}

export default Component;
