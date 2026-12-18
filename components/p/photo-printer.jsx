import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wq7pembvu.css';
import '../../css/d/dxwut5yxq.css';
import '../../css/j/j9bum1bsb.css';
import '../../css/m/mfel_sbub.css';
import '../../css/r/r5dcy0bgb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="wq7pembvu"/><circle class="dxwut5yxq"/><path class="j9bum1bsb"/><path class="mfel_sbub"/><circle class="r5dcy0bgb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:photo-printer"} {...others} />);
}

export default Component;
