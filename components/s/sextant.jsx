import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tht8ykbnl.css';
import '../../css/p/pjjtesbcd.css';
import '../../css/b/by5inobwr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="tht8ykbnl"/><path class="pjjtesbcd"/><line x1="12" x2="14.75" y1="3.5" y2="19.75"/><rect class="by5inobwr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:sextant"} {...others} />);
}

export default Component;
