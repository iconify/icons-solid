import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/l/lve9hubbw.css';
import '../../css/h/h0wa-acci.css';
import '../../css/p/p5yhjj79m.css';
import '../../css/c/cse3kpz6v.css';
import '../../css/a/ai66_pb8h.css';
import '../../css/r/rwkiysjdh.css';
import '../../css/s/s6snqwbmn.css';
import '../../css/c/c-06o4wnb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="lve9hubbw"/><path class="h0wa-acci"/><path class="p5yhjj79m"/><path class="cse3kpz6v"/></g><path class="ai66_pb8h"/><path class="rwkiysjdh"/><path class="s6snqwbmn"/><path class="c-06o4wnb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:textalign-justifycenter-duotone"} {...others} />);
}

export default Component;
