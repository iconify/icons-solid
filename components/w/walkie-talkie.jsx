import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/gllkkeb-i.css';
import '../../css/u/unyh1mbdq.css';
import '../../css/e/ep12hj-kq.css';
import '../../css/o/oba3akbdt.css';
import '../../css/h/hfuo1fbgx.css';
import '../../css/g/gx_p61brq.css';
import '../../css/w/wl8o6ob9j.css';
import '../../css/u/uoot2acdy.css';
import '../../css/q/qd48e8u9j.css';
import '../../css/c/c70osxe-k.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="gllkkeb-i wm-shadow"/><path class="unyh1mbdq wm-k"/><path class="ep12hj-kq wm-k"/><path class="oba3akbdt wm-k"/><path class="hfuo1fbgx wm-k"/><path class="gx_p61brq wm-k"/><path class="wl8o6ob9j wm-shine"/><path class="uoot2acdy wm-a"/><path class="qd48e8u9j wm-a"/><path class="c70osxe-k wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:walkie-talkie"} {...others} />);
}

export default Component;
