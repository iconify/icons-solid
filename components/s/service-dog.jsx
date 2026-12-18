import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hcecwib7p.css';
import '../../css/b/biacojbzy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="hcecwib7p"/><path class="biacojbzy"/><line x1="13.5" x2="13.5" y1="10" y2="16"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:service-dog"} {...others} />);
}

export default Component;
