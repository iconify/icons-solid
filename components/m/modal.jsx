import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lp3zrnb_s.css';
import '../../css/j/jztlth9ed.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="lp3zrnb_s"/><rect class="jztlth9ed"/><line x1="9" x2="15" y1="10" y2="10"/><line x1="9" x2="12.5" y1="13.5" y2="13.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:modal"} {...others} />);
}

export default Component;
