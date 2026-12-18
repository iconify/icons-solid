import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/q_bcegbvt.css';
import '../../css/p/p3-brcczi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="q_bcegbvt"/><path class="p3-brcczi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:shopping-bag-x"} {...others} />);
}

export default Component;
