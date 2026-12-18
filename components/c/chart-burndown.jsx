import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/d2dbp9fio.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="d2dbp9fio"/><line x1="7.5" x2="8.5" y1="5.5" y2="6.5"/><line x1="11" x2="12" y1="9" y2="10"/><line x1="14.5" x2="15.5" y1="12.5" y2="13.5"/><line x1="18" x2="19" y1="16" y2="17"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:chart-burndown"} {...others} />);
}

export default Component;
