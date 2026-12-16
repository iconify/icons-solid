import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/ab4pbsoyg.css';
import '../../css/o/oxsceob6m.css';
import '../../css/k/kz6myjbhg.css';
import '../../css/p/pdccbgnlm.css';
import '../../css/k/k561-_tvh.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ab4pbsoyg wm-k"/><path class="oxsceob6m wm-k"/><path class="kz6myjbhg wm-k"/><path class="pdccbgnlm wm-k"/><path class="k561-_tvh wm-k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:tractor"} {...others} />);
}

export default Component;
