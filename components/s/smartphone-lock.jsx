import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/pf_j_67fj.css';
import '../../css/d/dp10gx56e.css';
import '../../css/g/gc0azbckh.css';
import '../../css/m/mib6deb_i.css';
import '../../css/r/raso0bb7x.css';
import '../../css/k/k5cx6dw3x.css';
import '../../css/h/hq2m92byz.css';
import '../../css/q/qq5svm1uc.css';
import '../../css/e/evqwiwb4k.css';
import '../../css/b/b001ykpym.css';
import '../../css/f/fcyssob7j.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="pf_j_67fj wm-shadow"/><path class="dp10gx56e wm-k"/><path class="gc0azbckh wm-k"/><path class="mib6deb_i wm-k"/><path class="raso0bb7x wm-k"/><path class="k5cx6dw3x wm-k"/><path class="hq2m92byz wm-shine"/><path class="qq5svm1uc wm-k"/><path class="evqwiwb4k wm-k"/><path class="b001ykpym wm-k"/><path class="fcyssob7j wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:smartphone-lock"} {...others} />);
}

export default Component;
