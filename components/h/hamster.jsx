import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/t91yghb_m.css';
import '../../css/x/xoiy-8xji.css';
import '../../css/w/w2ova4qos.css';
import '../../css/q/qm4xxvbqu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="t91yghb_m"/><path class="xoiy-8xji"/><circle class="w2ova4qos"/><path class="qm4xxvbqu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:hamster"} {...others} />);
}

export default Component;
