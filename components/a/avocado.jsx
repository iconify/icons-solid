import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/idck06b9x.css';
import '../../css/j/jovjona5a.css';
import '../../css/m/mk96p2bbz.css';
import '../../css/f/fakp3-byw.css';
import '../../css/x/xn-6w2djc.css';
import '../../css/a/agooexvix.css';
import '../../css/y/ylr5khb8n.css';
import '../../css/k/k9fiq9sxa.css';
import '../../css/k/kc402-2nq.css';
import '../../css/m/m67o_k_1x.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="idck06b9x wm-shadow"/><path class="jovjona5a wm-k"/><path class="mk96p2bbz wm-k"/><path class="fakp3-byw wm-k"/><path class="wm-k xn-6w2djc"/><path class="agooexvix wm-k"/><path class="wm-shine ylr5khb8n"/><path class="k9fiq9sxa wm-k"/><path class="kc402-2nq wm-k"/><path class="m67o_k_1x wm-k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:avocado"} {...others} />);
}

export default Component;
