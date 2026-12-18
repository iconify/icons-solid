import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/ra5gf82mg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ra5gf82mg"/><line x1="9.85" x2="8.95" y1="4" y2="14.5"/><line x1="14.15" x2="15.05" y1="4" y2="14.5"/><line x1="4.4" x2="19.6" y1="9.25" y2="9.25"/><line x1="12" x2="12" y1="14.5" y2="20.5"/><line x1="8.5" x2="15.5" y1="20.5" y2="20.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:solar-panel"} {...others} />);
}

export default Component;
