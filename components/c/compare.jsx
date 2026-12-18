import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fhqetvbzy.css';
import '../../css/e/e-2-i017w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="fhqetvbzy"/><line x1="12" x2="12" y1="2.75" y2="9.25"/><line x1="12" x2="12" y1="14.75" y2="21.25"/><circle class="e-2-i017w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:compare"} {...others} />);
}

export default Component;
