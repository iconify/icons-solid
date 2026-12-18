import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dvqfkrb0g.css';
import '../../css/l/la9tzobcy.css';
import '../../css/e/ecq-0id3i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="dvqfkrb0g"/><path class="la9tzobcy"/><line x1="17.5" x2="21" y1="11.5" y2="11.5"/><path class="ecq-0id3i"/><line x1="7" x2="7" y1="9" y2="14"/><line x1="11" x2="11" y1="9" y2="14"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:motor"} {...others} />);
}

export default Component;
