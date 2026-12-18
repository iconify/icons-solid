import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pqv_tfblx.css';
import '../../css/s/sj-pz_b6t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="pqv_tfblx"/><path class="sj-pz_b6t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:lips"} {...others} />);
}

export default Component;
