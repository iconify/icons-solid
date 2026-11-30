import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/ggqcxbc4t.css';
import '../../css/a/a_xlajb1v.css';
import '../../css/k/kby8ghnae.css';
import '../../css/k/k02tv7y6e.css';
import '../../css/g/g1ic2rbnj.css';
import '../../css/o/ovnbbu1_j.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/o/op_wprl7t.css';
import '../../css/n/njj_4bcir.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ggqcxbc4t"/><path class="a_xlajb1v"/><path class="kby8ghnae"/><path class="k02tv7y6e"/><path class="g1ic2rbnj"/><path class="ovnbbu1_j"/><path class="sxs-rfblv"/><path class="op_wprl7t"/><path class="njj_4bcir"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:audio-lines-off"} {...others} />);
}

export default Component;
