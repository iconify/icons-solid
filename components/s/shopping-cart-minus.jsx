import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/o-3krwghp.css';
import '../../css/h/hwekvjjcl.css';
import '../../css/p/p26ix-97e.css';
import '../../css/z/zq33jzgks.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="o-3krwghp"/><path class="hwekvjjcl"/><path class="p26ix-97e"/><path class="zq33jzgks"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:shopping-cart-minus"} {...others} />);
}

export default Component;
