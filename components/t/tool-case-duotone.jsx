import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/b/bj4s5wb2z.css';
import '../../css/d/dxud_dh-r.css';
import '../../css/n/n171dubne.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="bj4s5wb2z"/><path class="dxud_dh-r"/><path class="n171dubne"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:tool-case-duotone"} {...others} />);
}

export default Component;
