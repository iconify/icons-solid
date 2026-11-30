import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/vgbdm8bcw.css';
import '../../css/f/f1nruybzz.css';
import '../../css/e/e74kasb9b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="vgbdm8bcw"/><path class="f1nruybzz"/><path class="e74kasb9b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:columns-2-plus-left-duotone"} {...others} />);
}

export default Component;
