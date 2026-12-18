import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jgjjp7t-j.css';
import '../../css/z/zx2neb3cj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="jgjjp7t-j"/><path class="zx2neb3cj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:chevron-square-up"} {...others} />);
}

export default Component;
