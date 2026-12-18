import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/i5ruhlb9z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="i5ruhlb9z"/><line x1="3.5" x2="20.5" y1="9" y2="9"/><line x1="8.25" x2="8.25" y1="3" y2="21"/><line x1="12" x2="12" y1="3" y2="21"/><line x1="15.75" x2="15.75" y1="3" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:prison"} {...others} />);
}

export default Component;
