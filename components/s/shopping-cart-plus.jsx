import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/o-3krwghp.css';
import '../../css/u/ur67a932v.css';
import '../../css/p/p26ix-97e.css';
import '../../css/o/oehmtka8z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="o-3krwghp"/><path class="ur67a932v"/><path class="p26ix-97e"/><path class="oehmtka8z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:shopping-cart-plus"} {...others} />);
}

export default Component;
