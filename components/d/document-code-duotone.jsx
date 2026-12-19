import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/u/uu17dac9b.css';
import '../../css/w/wdl-ttwhv.css';
import '../../css/q/qqytfkbju.css';
import '../../css/n/n-_1c1v5l.css';
import '../../css/w/wauipmbrd.css';
import '../../css/b/bylp_sbyn.css';
import '../../css/w/w7ymvzbya.css';
import '../../css/t/tmu41aczu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="uu17dac9b"/><path class="wdl-ttwhv"/><path class="qqytfkbju"/><path class="n-_1c1v5l"/></g><path class="wauipmbrd"/><path class="bylp_sbyn"/><path class="w7ymvzbya"/><path class="tmu41aczu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:document-code-duotone"} {...others} />);
}

export default Component;
