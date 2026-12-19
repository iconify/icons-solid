import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/ywa1l_bxk.css';
import '../../css/l/lkk71nbkj.css';
import '../../css/q/qsw15t60s.css';
import '../../css/m/m60x2yn2a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ywa1l_bxk"/><path class="lkk71nbkj"/><path class="qsw15t60s"/><path class="m60x2yn2a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:battery-2-broken"} {...others} />);
}

export default Component;
