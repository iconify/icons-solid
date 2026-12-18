import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kcpr81b4i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="kcpr81b4i"/><line x1="5" x2="9.75" y1="7.5" y2="7.5"/><line x1="2.75" x2="7.25" y1="12" y2="12"/><line x1="5" x2="9.75" y1="16.5" y2="16.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:motion-blur"} {...others} />);
}

export default Component;
