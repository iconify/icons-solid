import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/mlc6v5x7o.css';
import '../../css/j/jk0e05bot.css';
import '../../css/v/v1y5itbnk.css';
import '../../css/k/kky-3ubzn.css';
import '../../css/j/j_9nudbfa.css';
import '../../css/v/vg4uwybpc.css';
import '../../css/x/xs1_mhbts.css';
import '../../css/p/p2e5e1d6n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="mlc6v5x7o"/><path class="jk0e05bot"/><path class="v1y5itbnk"/><path class="kky-3ubzn"/><path class="j_9nudbfa"/><path class="vg4uwybpc"/><path class="xs1_mhbts"/><path class="p2e5e1d6n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:loader"} {...others} />);
}

export default Component;
