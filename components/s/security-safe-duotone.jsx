import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/q/qbk_57buw.css';
import '../../css/u/uj0utu2xa.css';
import '../../css/f/fcmbosbiw.css';
import '../../css/j/ja74rbb2u.css';
import '../../css/y/yvptbymow.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="qbk_57buw"/><path class="uj0utu2xa"/></g><path class="fcmbosbiw"/><path class="ja74rbb2u"/><path class="yvptbymow"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:security-safe-duotone"} {...others} />);
}

export default Component;
