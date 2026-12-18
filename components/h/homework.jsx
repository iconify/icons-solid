import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bz8bir9ul.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bz8bir9ul"/><line x1="12" x2="12" y1="12" y2="20"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:homework"} {...others} />);
}

export default Component;
