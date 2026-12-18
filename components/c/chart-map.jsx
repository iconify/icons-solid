import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/sln_sxyrf.css';
import '../../css/l/lu1yo6pva.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="sln_sxyrf"/><path class="lu1yo6pva"/><line x1="12.5" x2="18.5" y1="11.5" y2="14"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:chart-map"} {...others} />);
}

export default Component;
