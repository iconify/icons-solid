import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/c/c9xfrbtwe.css';
import '../../css/j/j5tq_lb4h.css';
import '../../css/r/r3bkbziap.css';
import '../../css/o/om_jcnwrd.css';
import '../../css/i/ilnmd7bpr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="c9xfrbtwe wm-shadow"/><path class="j5tq_lb4h wm-shadow"/><path class="r3bkbziap"/><path class="om_jcnwrd"/><path class="ilnmd7bpr wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:ticket-check"} {...others} />);
}

export default Component;
