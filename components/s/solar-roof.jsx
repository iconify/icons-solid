import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/o2ui0m4ew.css';
import '../../css/o/ocoee6bfb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="o2ui0m4ew"/><path class="ocoee6bfb"/><line x1="15.75" x2="18" y1="9.25" y2="7"/><line x1="10.5" x2="10.5" y1="20.5" y2="17.5"/><line x1="13.5" x2="13.5" y1="20.5" y2="17.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:solar-roof"} {...others} />);
}

export default Component;
