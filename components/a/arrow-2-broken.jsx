import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/ycos_vjzj.css';
import '../../css/t/t8whoqblk.css';
import '../../css/j/jnmexowau.css';
import '../../css/v/vrnlm_zal.css';
import '../../css/p/pdm6yr6ue.css';
import '../../css/b/b7yto8bju.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ycos_vjzj"/><path class="t8whoqblk"/><path class="jnmexowau"/><path class="vrnlm_zal"/><path class="pdm6yr6ue"/><path class="b7yto8bju"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:arrow-2-broken"} {...others} />);
}

export default Component;
