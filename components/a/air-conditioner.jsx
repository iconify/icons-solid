import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/he3bxabep.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="he3bxabep"/><line x1="6" x2="18" y1="10" y2="10"/><line x1="8" x2="7" y1="16.5" y2="20"/><line x1="12" x2="12" y1="16.5" y2="20.5"/><line x1="16" x2="17" y1="16.5" y2="20"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:air-conditioner"} {...others} />);
}

export default Component;
