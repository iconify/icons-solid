import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/b5g6cpb9d.css';
import '../../css/h/hvc5gcu2o.css';
import '../../css/t/tyhetpb4e.css';
import '../../css/q/qlgb82nbp.css';
import '../../css/t/tpxt-toxb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="b5g6cpb9d"/><circle class="hvc5gcu2o"/><circle class="tyhetpb4e"/><circle class="qlgb82nbp"/><path class="tpxt-toxb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:topology-ring"} {...others} />);
}

export default Component;
