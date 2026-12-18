import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jgjjp7t-j.css';
import '../../css/s/sf9mx5elt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="jgjjp7t-j"/><path class="sf9mx5elt"/><line x1="16.25" x2="17.5" y1="11.36" y2="13.53"/><line x1="12" x2="12" y1="12.5" y2="15"/><line x1="7.75" x2="6.5" y1="11.36" y2="13.53"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:sensitive-content"} {...others} />);
}

export default Component;
