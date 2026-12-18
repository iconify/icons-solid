import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kbmmnbgvu.css';
import '../../css/s/sijkd9bbp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="kbmmnbgvu"/><line x1="5.5" x2="5.5" y1="13.5" y2="20.5"/><line x1="18.5" x2="18.5" y1="13.5" y2="20.5"/><path class="sijkd9bbp"/><line x1="9" x2="9" y1="13.5" y2="18.5"/><line x1="15" x2="15" y1="13.5" y2="18.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:dining-table"} {...others} />);
}

export default Component;
