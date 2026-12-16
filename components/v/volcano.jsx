import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t0isqhbyf.css';
import '../../css/x/xvlqo4crn.css';
import '../../css/q/qnw-w0btg.css';
import '../../css/t/txdazrbfj.css';
import '../../css/n/n5v57mbsf.css';
import '../../css/r/rrrbqpbkp.css';
import '../../css/a/ajy588q6j.css';
import '../../css/m/mfiw2hj2a.css';
import '../../css/w/wk7n2bbeu.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="t0isqhbyf wm-shadow"/><path class="wm-k xvlqo4crn"/><path class="qnw-w0btg wm-k"/><path class="txdazrbfj wm-k"/><path class="n5v57mbsf wm-k"/><path class="rrrbqpbkp wm-k"/><path class="ajy588q6j wm-shine"/><path class="mfiw2hj2a wm-a"/><path class="wk7n2bbeu wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:volcano"} {...others} />);
}

export default Component;
