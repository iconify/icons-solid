import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/u/uj-yax-wc.css';
import '../../css/y/ylhr2lbtd.css';
import '../../css/v/v3p0hgbgm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="uj-yax-wc"/><path class="ylhr2lbtd"/><path class="v3p0hgbgm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:blood-bag"} {...others} />);
}

export default Component;
