import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/l/l5gl19btj.css';
import '../../css/l/lk6t_gb9n.css';
import '../../css/d/dzala6bxo.css';
import '../../css/p/p4rur1byo.css';
import '../../css/g/g259rcume.css';
import '../../css/u/u1jv8d0dc.css';
import '../../css/g/gokf7kyvf.css';
import '../../css/p/pw1fu4byt.css';
import '../../css/p/phis0ehaf.css';
import '../../css/k/k9_x19bks.css';
import '../../css/o/oz5wy6bop.css';
import '../../css/l/l99r8bc-f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path clip-rule="evenodd" class="l5gl19btj"/><path clip-rule="evenodd" class="lk6t_gb9n"/><path class="dzala6bxo"/><path class="p4rur1byo"/><path class="g259rcume"/><path class="u1jv8d0dc"/></g><path class="gokf7kyvf"/><path class="pw1fu4byt"/><path class="phis0ehaf"/><path class="k9_x19bks"/><path class="oz5wy6bop"/><path class="l99r8bc-f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:convert-card-duotone"} {...others} />);
}

export default Component;
