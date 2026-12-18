import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qs9lx5bab.css';
import '../../css/j/jbsal_bhp.css';
import '../../css/z/zg41i-b7t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="qs9lx5bab"/><path class="jbsal_bhp"/><path class="zg41i-b7t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:recursion"} {...others} />);
}

export default Component;
