import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wrszapybp.css';
import '../../css/f/f82ncbwbd.css';
import '../../css/o/oh3bfxbot.css';
import '../../css/v/vp_rcsbfv.css';
import '../../css/i/imb1_vbcb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="wrszapybp"/><path class="f82ncbwbd"/><path class="oh3bfxbot"/><path class="vp_rcsbfv"/><path class="imb1_vbcb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:arrange-square-broken"} {...others} />);
}

export default Component;
