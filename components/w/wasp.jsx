import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/ou244bblc.css';
import '../../css/m/malqmdu6o.css';
import '../../css/r/r27u22byj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="ou244bblc"/><circle class="malqmdu6o"/><path class="r27u22byj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:wasp"} {...others} />);
}

export default Component;
