import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pc2n71bss.css';
import '../../css/v/vi1-mo6xt.css';
import '../../css/b/bo4dp42ta.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="pc2n71bss"/><path class="vi1-mo6xt"/><path class="bo4dp42ta"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:banknote"} {...others} />);
}

export default Component;
