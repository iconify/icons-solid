import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fo-w2lb3n.css';
import '../../css/f/f2inf8bah.css';
import '../../css/d/dfbssmbfv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fo-w2lb3n"/><path class="f2inf8bah"/><path class="dfbssmbfv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:contactless"} {...others} />);
}

export default Component;
