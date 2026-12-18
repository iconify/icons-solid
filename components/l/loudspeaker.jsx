import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/eim9_71-m.css';
import '../../css/z/zzhc11baa.css';
import '../../css/e/eddrzt85p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="eim9_71-m"/><path class="zzhc11baa"/><line x1="4.75" x2="4.75" y1="13.5" y2="21"/><path class="eddrzt85p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:loudspeaker"} {...others} />);
}

export default Component;
