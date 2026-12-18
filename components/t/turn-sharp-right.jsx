import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/o62fpws0g.css';
import '../../css/s/sbits8t6l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="o62fpws0g"/><path class="sbits8t6l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:turn-sharp-right"} {...others} />);
}

export default Component;
