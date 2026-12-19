import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/idmvo-ajc.css';
import '../../css/j/je-jd3jbq.css';
import '../../css/n/n20-y_b3e.css';
import '../../css/m/mudehybas.css';
import '../../css/w/wpy8x9uio.css';
import '../../css/b/bo1m_fsjj.css';
import '../../css/x/xygv29b_h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="idmvo-ajc"/><path class="je-jd3jbq"/><path class="n20-y_b3e"/><path class="mudehybas"/><path class="wpy8x9uio"/><path class="bo1m_fsjj"/><path class="xygv29b_h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:math"} {...others} />);
}

export default Component;
