import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/x2uc2bg9n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="x2uc2bg9n"/><line x1="9.4" x2="19.75" y1="9.4" y2="19.75"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:reflex-hammer"} {...others} />);
}

export default Component;
