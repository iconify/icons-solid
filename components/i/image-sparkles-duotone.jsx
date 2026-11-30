import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/e-432ob4k.css';
import '../../css/s/s1gwt6bfx.css';
import '../../css/w/wh544ugln.css';
import '../../css/h/hdetc7bph.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="e-432ob4k"/><path class="s1gwt6bfx"/><path class="wh544ugln"/><path class="hdetc7bph"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:image-sparkles-duotone"} {...others} />);
}

export default Component;
