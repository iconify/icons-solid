import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/r3af1abja.css';
import '../../css/c/czsnb3b_q.css';
import '../../css/q/qx2vv5b5v.css';
import '../../css/q/q9hr53b9u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="r3af1abja"/><path class="czsnb3b_q"/><path class="qx2vv5b5v"/><path class="q9hr53b9u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:sunrise"} {...others} />);
}

export default Component;
