import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/r3cprlbiu.css';
import '../../css/b/b18-lhbym.css';
import '../../css/t/t1toy0b9s.css';
import '../../css/u/ufabepgqs.css';
import '../../css/p/pnvfm_b_s.css';
import '../../css/l/lmrrugb2t.css';
import '../../css/f/f97_gebnx.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/u/ufepvvntv.css';
import '../../css/d/dzdpzwe4o.css';
import '../../css/k/kr-k332mg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="r3cprlbiu"/><path class="b18-lhbym"/><path class="t1toy0b9s"/><path class="ufabepgqs"/><path class="pnvfm_b_s"/><path class="lmrrugb2t"/><path class="f97_gebnx"/><path class="sxs-rfblv"/><path class="ufepvvntv"/><path class="dzdpzwe4o"/><path class="kr-k332mg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:keyboard-off-duotone"} {...others} />);
}

export default Component;
