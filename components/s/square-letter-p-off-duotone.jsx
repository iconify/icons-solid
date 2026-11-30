import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/so7639bqv.css';
import '../../css/h/hg9brk9bk.css';
import '../../css/l/lkfbazbpi.css';
import '../../css/e/e1-21wt_n.css';
import '../../css/f/fm8gsn5ml.css';
import '../../css/m/m7ny7hb1j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="so7639bqv"/><path class="hg9brk9bk"/><path class="lkfbazbpi"/><path class="e1-21wt_n"/><path class="fm8gsn5ml"/><path class="m7ny7hb1j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:square-letter-p-off-duotone"} {...others} />);
}

export default Component;
