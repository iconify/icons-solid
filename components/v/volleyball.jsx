import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/i/i2szntbqd.css';
import '../../css/r/ri75z5cxj.css';
import '../../css/d/dnn_q11aq.css';
import '../../css/h/hmm7u3ymp.css';
import '../../css/c/c6d1lop8q.css';
import '../../css/t/ttt3fcwrs.css';
import '../../css/s/sf8gogxsi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="i2szntbqd wm-shadow"/><path class="ri75z5cxj wm-shadow"/><path class="dnn_q11aq"/><path class="hmm7u3ymp"/><path class="c6d1lop8q"/><path class="ttt3fcwrs"/><path class="sf8gogxsi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:volleyball"} {...others} />);
}

export default Component;
