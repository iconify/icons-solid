import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/d5cpz1brv.css';
import '../../css/l/l9gqd0m2n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="d5cpz1brv"/><line x1="9" x2="15" y1="10.5" y2="10.5"/><line x1="9" x2="15" y1="13.5" y2="13.5"/><path class="l9gqd0m2n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:face-mask"} {...others} />);
}

export default Component;
