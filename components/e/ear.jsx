import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/smxw2nbap.css';
import '../../css/x/x48lvrbtr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="smxw2nbap"/><path class="x48lvrbtr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:ear"} {...others} />);
}

export default Component;
