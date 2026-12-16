import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/qcgdkybhy.css';
import '../../css/s/svm-8vbbu.css';
import '../../css/r/r88j-fbhq.css';
import '../../css/s/s4iuoyz0h.css';
import '../../css/x/x_-3xeb2n.css';
import '../../css/e/eze8ym0ns.css';
import '../../css/f/fe26wtn-j.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="qcgdkybhy wm-shadow"/><path class="svm-8vbbu wm-k"/><path class="r88j-fbhq wm-k"/><path class="s4iuoyz0h wm-k"/><path class="wm-k x_-3xeb2n"/><path class="eze8ym0ns wm-shine"/><path class="fe26wtn-j wm-k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:pretzel"} {...others} />);
}

export default Component;
