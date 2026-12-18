import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mpjuj8bel.css';
import '../../css/l/lpftlcz8l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="mpjuj8bel"/><line x1="12" x2="12" y1="11.5" y2="20.5"/><path class="lpftlcz8l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:gift-open"} {...others} />);
}

export default Component;
