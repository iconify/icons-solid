import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/ppdgpdb6c.css';
import '../../css/a/a34teqiyq.css';
import '../../css/s/s7-2kiw5q.css';
import '../../css/h/hkd38uwac.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="ppdgpdb6c"/><rect class="a34teqiyq"/><rect class="s7-2kiw5q"/><path class="hkd38uwac"/><line x1="6.5" x2="13" y1="11.5" y2="11.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:file-tree"} {...others} />);
}

export default Component;
