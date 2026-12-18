import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tqnig2bvi.css';
import '../../css/o/o8dsscayr.css';
import '../../css/t/taq70jtyp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="tqnig2bvi"/><rect class="o8dsscayr"/><path class="taq70jtyp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:neck-brace"} {...others} />);
}

export default Component;
