import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/j2neapb0q.css';
import '../../css/p/p4qd48r1i.css';
import '../../css/x/x40cfrb2b.css';
import '../../css/b/blil4ds5p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="j2neapb0q"/><path class="p4qd48r1i"/><path class="x40cfrb2b"/><path class="blil4ds5p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:zodiac-ophiuchus-duotone"} {...others} />);
}

export default Component;
