import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/u/udzhsxb0e.css';
import '../../css/t/ttg452bci.css';
import '../../css/z/zkwf16bxx.css';
import '../../css/l/ly-h3ibox.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><clipPath id="SVGjhkYcbLA" clipPathUnits="userSpaceOnUse"><path class="udzhsxb0e"/></clipPath></defs><path class="ttg452bci"/><g clip-path="url(#SVGjhkYcbLA)"><path class="zkwf16bxx"/></g><path class="ly-h3ibox"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:credit-card"} {...others} />);
}

export default Component;
