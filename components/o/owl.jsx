import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/j3_q3_b2q.css';
import '../../css/c/c3l7j4b7j.css';
import '../../css/t/td1bqwb_t.css';
import '../../css/b/bde3wcb6n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="j3_q3_b2q"/><path class="c3l7j4b7j"/><path class="td1bqwb_t"/><path class="bde3wcb6n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:owl"} {...others} />);
}

export default Component;
