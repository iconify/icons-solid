import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/a-vmczbum.css';
import '../../css/k/k7ffaaber.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="a-vmczbum"/><line x1="10.5" x2="13.5" y1="7.5" y2="7.5"/><path class="k7ffaaber"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:access-point"} {...others} />);
}

export default Component;
