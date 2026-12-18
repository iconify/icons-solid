import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dzzrrnbqk.css';
import '../../css/g/grp9m_10s.css';
import '../../css/n/n_kk_m3ag.css';
import '../../css/w/w0ecuwsls.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="dzzrrnbqk"/><rect class="grp9m_10s"/><rect class="n_kk_m3ag"/><path class="w0ecuwsls"/><line x1="7" x2="17" y1="19" y2="19"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:vector"} {...others} />);
}

export default Component;
