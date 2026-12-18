import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/c-0wg4b7a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="c-0wg4b7a"/><line x1="3" x2="5.5" y1="12" y2="12"/><line x1="10.75" x2="13.25" y1="12" y2="12"/><line x1="18.5" x2="21" y1="12" y2="12"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:page-break"} {...others} />);
}

export default Component;
