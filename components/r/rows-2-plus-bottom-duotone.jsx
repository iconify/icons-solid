import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/no7qg86eo.css';
import '../../css/u/u64n7bp2q.css';
import '../../css/r/r0vg44tts.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="no7qg86eo"/><path class="u64n7bp2q"/><path class="r0vg44tts"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:rows-2-plus-bottom-duotone"} {...others} />);
}

export default Component;
