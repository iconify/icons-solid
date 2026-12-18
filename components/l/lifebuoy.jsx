import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/ciskmib3d.css';
import '../../css/j/jcuj075ob.css';
import '../../css/l/lqpk74cqj.css';
import '../../css/q/qvj9v5tza.css';
import '../../css/a/a_7uqozes.css';
import '../../css/t/tb_uxdbpg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ciskmib3d"/><path class="jcuj075ob"/><path class="lqpk74cqj"/><path class="qvj9v5tza"/><path class="a_7uqozes"/><path class="tb_uxdbpg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:lifebuoy"} {...others} />);
}

export default Component;
