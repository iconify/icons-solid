import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/dp56pbc9k.css';
import '../../css/e/efwv9ne7k.css';
import '../../css/o/o075uwb5l.css';
import '../../css/m/mxt2hgb6p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="dp56pbc9k"/><path class="efwv9ne7k"/><path class="o075uwb5l"/><path class="mxt2hgb6p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:car-bulk"} {...others} />);
}

export default Component;
