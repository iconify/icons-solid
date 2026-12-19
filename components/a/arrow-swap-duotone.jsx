import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/c/c221-se9n.css';
import '../../css/j/jlck6bb3e.css';
import '../../css/u/uuhgkibve.css';
import '../../css/j/jzm_dacvc.css';
import '../../css/v/vepwg-3cb.css';
import '../../css/o/oc46qsozj.css';
import '../../css/v/vhix_ob9o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="c221-se9n"/><path class="jlck6bb3e"/><path class="uuhgkibve"/></g><path class="jzm_dacvc"/><path class="vepwg-3cb"/><path class="oc46qsozj"/><path class="vhix_ob9o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:arrow-swap-duotone"} {...others} />);
}

export default Component;
