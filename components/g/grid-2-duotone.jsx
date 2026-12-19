import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/l/l-d99rbpg.css';
import '../../css/p/pl965hbxd.css';
import '../../css/r/r8hkkpbpr.css';
import '../../css/c/cpuu75buo.css';
import '../../css/g/g7faa2bnd.css';
import '../../css/f/f1xqzkk3e.css';
import '../../css/e/egrf92xsg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="l-d99rbpg"/><path class="pl965hbxd"/><path class="r8hkkpbpr"/><path class="cpuu75buo"/></g><path class="g7faa2bnd"/><path class="f1xqzkk3e"/><path class="egrf92xsg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:grid-2-duotone"} {...others} />);
}

export default Component;
