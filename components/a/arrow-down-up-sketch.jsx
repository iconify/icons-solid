import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/f/fd-1p4b3q.css';
import '../../css/b/bj6g--jkk.css';
import '../../css/j/j6ql-bbsh.css';
import '../../css/b/bwjsy5vcm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="fd-1p4b3q wm-k"/><path class="bj6g--jkk wm-a"/><path class="j6ql-bbsh wm-k"/><path class="bwjsy5vcm wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:arrow-down-up-sketch"} {...others} />);
}

export default Component;
