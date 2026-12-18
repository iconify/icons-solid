import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/c7u65gb0j.css';
import '../../css/l/ldkzajbpm.css';
import '../../css/m/mayp83k8i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="c7u65gb0j"/><path class="ldkzajbpm"/><line x1="9" x2="15" y1="10" y2="10"/><path class="mayp83k8i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:modal-question"} {...others} />);
}

export default Component;
