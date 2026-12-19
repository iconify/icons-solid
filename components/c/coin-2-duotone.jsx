import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/b/b5p1ttboa.css';
import '../../css/f/fyvtux-mk.css';
import '../../css/k/k9_i_vbns.css';
import '../../css/q/q0aicld2x.css';
import '../../css/k/klshur04i.css';
import '../../css/d/djsvw_bgh.css';
import '../../css/l/lekpqvmqo.css';
import '../../css/e/ekydmpter.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="b5p1ttboa"/><path class="fyvtux-mk"/><path class="k9_i_vbns"/></g><path class="q0aicld2x"/><path class="klshur04i"/><path class="djsvw_bgh"/><path class="lekpqvmqo"/><path class="ekydmpter"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:coin-2-duotone"} {...others} />);
}

export default Component;
