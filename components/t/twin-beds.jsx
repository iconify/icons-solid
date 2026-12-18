import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/uorc9jb8a.css';
import '../../css/a/aehp009iq.css';
import '../../css/m/ma0qg6b7n.css';
import '../../css/v/vpt7cpbls.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="uorc9jb8a"/><rect class="aehp009iq"/><rect class="ma0qg6b7n"/><rect class="vpt7cpbls"/><line x1="2.75" x2="10.25" y1="11.5" y2="11.5"/><line x1="13.75" x2="21.25" y1="11.5" y2="11.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:twin-beds"} {...others} />);
}

export default Component;
