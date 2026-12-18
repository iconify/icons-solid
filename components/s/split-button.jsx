import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/w-u1ikbnw.css';
import '../../css/e/erdn33b8a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="w-u1ikbnw"/><line x1="13.5" x2="13.5" y1="7" y2="17"/><line x1="6" x2="10" y1="12" y2="12"/><path class="erdn33b8a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:split-button"} {...others} />);
}

export default Component;
