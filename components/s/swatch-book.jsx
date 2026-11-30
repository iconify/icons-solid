import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/i/i4q1-kg6v.css';
import '../../css/e/eg1_9d5tj.css';
import '../../css/j/jqma0_b8n.css';
import '../../css/d/ds65-yb3n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="i4q1-kg6v"/><path class="eg1_9d5tj"/><path class="jqma0_b8n"/><path class="ds65-yb3n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:swatch-book"} {...others} />);
}

export default Component;
