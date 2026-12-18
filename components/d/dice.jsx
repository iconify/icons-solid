import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y-xl62bvr.css';
import '../../css/l/l5goj9tdn.css';
import '../../css/a/a-e-e4qem.css';
import '../../css/k/k5cuun4bu.css';
import '../../css/d/dlb0v1bxj.css';
import '../../css/j/j745dbb_f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="y-xl62bvr"/><circle class="l5goj9tdn"/><circle class="a-e-e4qem"/><circle class="k5cuun4bu"/><circle class="dlb0v1bxj"/><circle class="j745dbb_f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:dice"} {...others} />);
}

export default Component;
