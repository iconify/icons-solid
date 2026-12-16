import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/bwdkh3nnq.css';
import '../../css/v/v8uaddbia.css';
import '../../css/k/k29mbdb7r.css';
import '../../css/r/rb2m0e_2l.css';
import '../../css/v/v_pyb_tpq.css';
import '../../css/u/ux0p9p_zu.css';
import '../../css/u/uonj4nbmf.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="bwdkh3nnq wm-shadow"/><path class="v8uaddbia wm-k"/><path class="k29mbdb7r wm-k"/><path class="rb2m0e_2l wm-k"/><path class="v_pyb_tpq wm-k"/><path class="ux0p9p_zu wm-k"/><path class="uonj4nbmf wm-shine"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:abacus"} {...others} />);
}

export default Component;
