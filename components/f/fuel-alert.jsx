import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/w33cskbxl.css';
import '../../css/r/r6e5iwbpy.css';
import '../../css/o/o8ef9sbns.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="w33cskbxl"/><rect class="r6e5iwbpy"/><path class="o8ef9sbns"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:fuel-alert"} {...others} />);
}

export default Component;
