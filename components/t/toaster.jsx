import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/l/lg-ybmojl.css';
import '../../css/o/olomrtb2h.css';
import '../../css/p/pfvk-kbqo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="lg-ybmojl"/><path class="olomrtb2h"/><path class="pfvk-kbqo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:toaster"} {...others} />);
}

export default Component;
