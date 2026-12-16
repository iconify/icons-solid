import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/ysoy5nbjh.css';
import '../../css/p/pt58izb8l.css';
import '../../css/v/v3a3dfbbo.css';
import '../../css/v/vwzmqx4xu.css';
import '../../css/e/e1k8tigxp.css';
import '../../css/z/z736gpbpe.css';
import '../../css/b/brrhqcb9g.css';
import '../../css/v/vqvn_-b9p.css';
import '../../css/f/f6sijw8_o.css';
import '../../css/h/hrgw4cc6w.css';
import '../../css/y/yoapw95xy.css';
import '../../css/k/kxoxoosbs.css';
import '../../css/j/j7o5ih9ah.css';
import '../../css/m/mf42ymkjp.css';
import '../../css/c/ceb2r2bhx.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="wm-shadow ysoy5nbjh"/><path class="pt58izb8l wm-k"/><path class="v3a3dfbbo wm-k"/><path class="vwzmqx4xu wm-k"/><path class="e1k8tigxp wm-k"/><path class="wm-k z736gpbpe"/><path class="brrhqcb9g wm-shine"/><path class="vqvn_-b9p wm-k"/><path class="f6sijw8_o wm-a"/><path class="hrgw4cc6w wm-a"/><path class="wm-a yoapw95xy"/><path class="kxoxoosbs wm-a"/><path class="j7o5ih9ah wm-a"/><path class="mf42ymkjp wm-a"/><path class="ceb2r2bhx wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:baggage-claim"} {...others} />);
}

export default Component;
