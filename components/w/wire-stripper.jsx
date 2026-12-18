import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kfuh4bb3v.css';
import '../../css/h/hhov-gbog.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="kfuh4bb3v"/><line x1="12" x2="12" y1="8.5" y2="12"/><circle class="hhov-gbog"/><line x1="9.5" x2="7" y1="12" y2="21"/><line x1="14.5" x2="17" y1="12" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:wire-stripper"} {...others} />);
}

export default Component;
