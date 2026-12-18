import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/k7yn8bboo.css';
import '../../css/a/asbknmbpr.css';
import '../../css/j/j_45kevra.css';
import '../../css/b/bay5dw6ek.css';
import '../../css/a/ag9rpsb-d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="k7yn8bboo"/><path class="asbknmbpr"/><path class="j_45kevra"/><path class="bay5dw6ek"/><path class="ag9rpsb-d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:shopping-cart"} {...others} />);
}

export default Component;
