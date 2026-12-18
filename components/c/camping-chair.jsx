import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bmifidb5g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bmifidb5g"/><line x1="6.5" x2="17.5" y1="9" y2="9"/><line x1="17.5" x2="17.5" y1="9" y2="13"/><line x1="8" x2="16.5" y1="14.5" y2="20.75"/><line x1="17.25" x2="7" y1="13.5" y2="20.75"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:camping-chair"} {...others} />);
}

export default Component;
