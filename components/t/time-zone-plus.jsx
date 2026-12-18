import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/agw4xvdvy.css';
import '../../css/a/afwd-dllt.css';
import '../../css/z/zgau9oblh.css';
import '../../css/z/zpj0aeb_e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="agw4xvdvy"/><path class="afwd-dllt"/><circle class="zgau9oblh"/><path class="zpj0aeb_e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:time-zone-plus"} {...others} />);
}

export default Component;
