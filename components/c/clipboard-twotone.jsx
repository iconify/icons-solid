import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fo1d_6bwx.css';
import '../../css/q/q0vseibll.css';
import '../../css/l/lxz_hkb2l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fo1d_6bwx"/><path class="q0vseibll"/><path class="lxz_hkb2l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:clipboard-twotone"} {...others} />);
}

export default Component;
