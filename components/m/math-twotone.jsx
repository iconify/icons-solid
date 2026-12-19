import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/idmvo-ajc.css';
import '../../css/i/is5g5ccny.css';
import '../../css/f/fu54k1bea.css';
import '../../css/q/qxke2cbft.css';
import '../../css/w/wpy8x9uio.css';
import '../../css/b/bo1m_fsjj.css';
import '../../css/x/xygv29b_h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="idmvo-ajc"/><path class="is5g5ccny"/><path class="fu54k1bea"/><path class="qxke2cbft"/><path class="wpy8x9uio"/><path class="bo1m_fsjj"/><path class="xygv29b_h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:math-twotone"} {...others} />);
}

export default Component;
