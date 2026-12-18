import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/p2wh724kv.css';
import '../../css/h/htszbdcbv.css';
import '../../css/g/g815fxa4m.css';
import '../../css/r/rf2iq2_-s.css';
import '../../css/o/otj4xtxdp.css';
import '../../css/d/dt54_wy7s.css';
import '../../css/h/h652ouo-n.css';
import '../../css/b/b8berdbzh.css';
import '../../css/y/yf_y4jbdj.css';
import '../../css/f/f4gg0572a.css';
import '../../css/y/y-3s_8b1e.css';
import '../../css/r/rpiqe0hti.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="12" x2="12" y1="21" y2="13"/><circle class="p2wh724kv"/><circle class="htszbdcbv"/><circle class="g815fxa4m"/><circle class="rf2iq2_-s"/><path class="otj4xtxdp"/><circle class="dt54_wy7s"/><circle class="h652ouo-n"/><circle class="b8berdbzh"/><path class="yf_y4jbdj"/><circle class="f4gg0572a"/><circle class="y-3s_8b1e"/><circle class="rpiqe0hti"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:lavender"} {...others} />);
}

export default Component;
