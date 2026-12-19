import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/h/hoadj3nds.css';
import '../../css/q/qfz26kfzo.css';
import '../../css/g/gfwsbyb3x.css';
import '../../css/p/pfb7stfzn.css';
import '../../css/b/bj72v-bkt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="hoadj3nds"/><path class="qfz26kfzo"/><path class="gfwsbyb3x"/></g><path class="pfb7stfzn"/><path class="bj72v-bkt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:eos-eos-duotone"} {...others} />);
}

export default Component;
