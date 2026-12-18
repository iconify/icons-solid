import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/ri0-qobwu.css';
import '../../css/m/mzh-p02xq.css';
import '../../css/c/cce65b36h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="ri0-qobwu"/><rect class="mzh-p02xq"/><rect class="cce65b36h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:layout-panel-left"} {...others} />);
}

export default Component;
