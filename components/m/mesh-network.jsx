import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dgk39q_4m.css';
import '../../css/y/yu32qrjqf.css';
import '../../css/t/txbs_bb6o.css';
import '../../css/k/k7cf1gbgu.css';
import '../../css/v/vvf6zrbwk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="dgk39q_4m"/><circle class="yu32qrjqf"/><circle class="txbs_bb6o"/><circle class="k7cf1gbgu"/><path class="vvf6zrbwk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:mesh-network"} {...others} />);
}

export default Component;
