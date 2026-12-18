import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y4541dbkz.css';
import '../../css/b/bagxeebke.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="y4541dbkz"/><line x1="3" x2="17" y1="12.5" y2="12.5"/><line x1="7" x2="7" y1="7" y2="10"/><line x1="13" x2="13" y1="7" y2="10"/><path class="bagxeebke"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:calendars"} {...others} />);
}

export default Component;
