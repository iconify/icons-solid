import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/iee__3fqd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="iee__3fqd"/><line x1="12" x2="12" y1="6.5" y2="9.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:mouse"} {...others} />);
}

export default Component;
