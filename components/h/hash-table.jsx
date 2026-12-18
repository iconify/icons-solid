import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tv7q8lu8z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="tv7q8lu8z"/><line x1="13" x2="21" y1="9" y2="9"/><line x1="13" x2="21" y1="15" y2="15"/><line x1="5.25" x2="5.25" y1="8" y2="16"/><line x1="8.75" x2="8.75" y1="8" y2="16"/><line x1="3" x2="11" y1="10.25" y2="10.25"/><line x1="3" x2="11" y1="13.75" y2="13.75"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:hash-table"} {...others} />);
}

export default Component;
