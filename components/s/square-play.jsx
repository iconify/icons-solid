import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/lc84u9b4l.css';
import '../../css/l/lr3bebcvk.css';
import '../../css/o/oaniinbnz.css';
import '../../css/f/fadhhszun.css';
import '../../css/l/lfynwcclp.css';
import '../../css/a/a4u56mq4v.css';
import '../../css/l/l400q4wko.css';
import '../../css/k/k_qwrs5rf.css';
import '../../css/v/v_ilfurdx.css';
import '../../css/u/u2qomgbah.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="lc84u9b4l wm-shadow"/><path class="lr3bebcvk wm-k"/><path class="oaniinbnz wm-k"/><path class="fadhhszun wm-k"/><path class="lfynwcclp wm-k"/><path class="a4u56mq4v wm-k"/><path class="l400q4wko wm-shine"/><path class="k_qwrs5rf wm-k"/><path class="v_ilfurdx wm-k"/><path class="u2qomgbah wm-k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:square-play"} {...others} />);
}

export default Component;
