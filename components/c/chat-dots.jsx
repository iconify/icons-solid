import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/ifmfo8sqo.css';
import '../../css/h/hypwe_bgq.css';
import '../../css/i/ifcpuccgr.css';
import '../../css/l/l_d16h8qe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ifmfo8sqo"/><circle class="hypwe_bgq"/><circle class="ifcpuccgr"/><circle class="l_d16h8qe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:chat-dots"} {...others} />);
}

export default Component;
