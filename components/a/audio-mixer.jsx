import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mps8v10wo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="mps8v10wo"/><line x1="7" x2="7" y1="7" y2="17"/><line x1="12" x2="12" y1="7" y2="17"/><line x1="17" x2="17" y1="7" y2="17"/><line x1="5.75" x2="8.25" y1="14" y2="14"/><line x1="10.75" x2="13.25" y1="9.5" y2="9.5"/><line x1="15.75" x2="18.25" y1="12" y2="12"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:audio-mixer"} {...others} />);
}

export default Component;
