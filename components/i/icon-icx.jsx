import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/a/ax51nbblf.css';
import '../../css/a/a_3amabng.css';
import '../../css/u/u-b-pkb0v.css';
import '../../css/p/pte2s6brv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="ax51nbblf"/><path class="a_3amabng"/><path class="u-b-pkb0v"/><path class="pte2s6brv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:icon-icx"} {...others} />);
}

export default Component;
