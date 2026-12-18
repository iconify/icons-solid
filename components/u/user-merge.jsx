import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pokfy5bsm.css';
import '../../css/t/tgeksbclc.css';
import '../../css/t/tnxz3do7k.css';
import '../../css/g/gd3clo00v.css';
import '../../css/z/zl61012kd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="pokfy5bsm"/><path class="tgeksbclc"/><circle class="tnxz3do7k"/><path class="gd3clo00v"/><path class="zl61012kd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:user-merge"} {...others} />);
}

export default Component;
