import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/f_362pbxn.css';
import '../../css/k/k5cuun4bu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="f_362pbxn"/><line x1="12" x2="12" y1="2.75" y2="8.5"/><line x1="12" x2="12" y1="15.5" y2="21.25"/><line x1="2.75" x2="8.5" y1="12" y2="12"/><line x1="15.5" x2="21.25" y1="12" y2="12"/><circle class="k5cuun4bu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:crosshair"} {...others} />);
}

export default Component;
