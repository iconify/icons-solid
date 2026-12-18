import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rbj0fnbxl.css';
import '../../css/c/co9gw2bmo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="rbj0fnbxl"/><path class="co9gw2bmo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:panda"} {...others} />);
}

export default Component;
