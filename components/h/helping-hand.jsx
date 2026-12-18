import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/f8bnpgb3l.css';
import '../../css/k/k_ug3bc9w.css';
import '../../css/n/ncfoqp6-g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="f8bnpgb3l"/><path class="k_ug3bc9w"/><path class="ncfoqp6-g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:helping-hand"} {...others} />);
}

export default Component;
