import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/l/lm4legbua.css';
import '../../css/b/b3gj9mbdr.css';
import '../../css/r/r6083bbqm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="lm4legbua"/><path class="b3gj9mbdr"/><path class="r6083bbqm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:elevator-duotone"} {...others} />);
}

export default Component;
