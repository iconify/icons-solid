import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/we6p3cbov.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="we6p3cbov"/><line x1="12" x2="12" y1="5.5" y2="20.75"/><line x1="7.75" x2="16.25" y1="17.75" y2="17.75"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:jacket"} {...others} />);
}

export default Component;
