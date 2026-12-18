import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/h4un34nro.css';
import '../../css/g/g5z8frqlh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="h4un34nro"/><line x1="5.5" x2="5.5" y1="13" y2="20"/><line x1="18.5" x2="18.5" y1="13" y2="20"/><line x1="5.5" x2="18.5" y1="16.5" y2="16.5"/><path class="g5z8frqlh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:coffee-table"} {...others} />);
}

export default Component;
