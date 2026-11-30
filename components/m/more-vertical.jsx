import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/cxjf4bc6z.css';
import '../../css/b/bv5jne_7b.css';
import '../../css/d/d57kqzbic.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="cxjf4bc6z"/><path class="bv5jne_7b"/><path class="d57kqzbic"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:more-vertical"} {...others} />);
}

export default Component;
