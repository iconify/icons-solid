import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/m2femvbve.css';
import '../../css/m/mzj7qactl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="m2femvbve"/><path class="mzj7qactl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:parking-brake"} {...others} />);
}

export default Component;
