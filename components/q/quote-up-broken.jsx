import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zron3qboo.css';
import '../../css/x/xchyjnbie.css';
import '../../css/t/t2s-rybir.css';
import '../../css/g/gkycxp3fv.css';
import '../../css/m/mvpj73bep.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zron3qboo"/><path class="xchyjnbie"/><path class="t2s-rybir"/><path class="gkycxp3fv"/><path class="mvpj73bep"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:quote-up-broken"} {...others} />);
}

export default Component;
