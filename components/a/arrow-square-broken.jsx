import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fp2snc7nk.css';
import '../../css/c/c-xpxx_kp.css';
import '../../css/e/evvnd9bxw.css';
import '../../css/o/o_5_63b6a.css';
import '../../css/y/yagy_lh0r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fp2snc7nk"/><path class="c-xpxx_kp"/><path class="evvnd9bxw"/><path class="o_5_63b6a"/><path class="yagy_lh0r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:arrow-square-broken"} {...others} />);
}

export default Component;
