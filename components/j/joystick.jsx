import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/ei3qcr7sy.css';
import '../../css/z/z2o0ujiuj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="ei3qcr7sy"/><line x1="12" x2="12" y1="16" y2="10"/><circle class="z2o0ujiuj"/><line x1="17" x2="17" y1="16" y2="14"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:joystick"} {...others} />);
}

export default Component;
