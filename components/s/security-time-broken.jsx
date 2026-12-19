import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kcq_u8l2b.css';
import '../../css/m/m8w2owb8h.css';
import '../../css/c/cubpl5m_h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="kcq_u8l2b"/><path class="m8w2owb8h"/><path class="cubpl5m_h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:security-time-broken"} {...others} />);
}

export default Component;
