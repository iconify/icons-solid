import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vd4cu32sh.css';
import '../../css/m/mbf_x7brg.css';
import '../../css/b/bp5kv71lb.css';
import '../../css/f/fr3pfsb1e.css';
import '../../css/t/t5m_yob1r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vd4cu32sh"/><path class="mbf_x7brg"/><path class="bp5kv71lb"/><path class="fr3pfsb1e"/><path class="t5m_yob1r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:global"} {...others} />);
}

export default Component;
