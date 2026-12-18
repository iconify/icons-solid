import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lwfmveb9y.css';
import '../../css/a/a2j_u00su.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="lwfmveb9y"/><line x1="6" x2="18" y1="7" y2="7"/><path class="a2j_u00su"/><line x1="7.25" x2="16.75" y1="16.5" y2="16.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:water-tower"} {...others} />);
}

export default Component;
