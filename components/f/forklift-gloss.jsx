import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/n1lsf0bnc.css';
import '../../css/n/ntc9kiutm.css';
import '../../css/j/jj3stcc8l.css';
import '../../css/l/lpks-rbza.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="n1lsf0bnc"><path class="ntc9kiutm wm-k"/><path class="jj3stcc8l wm-k"/><path class="lpks-rbza wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:forklift-gloss"} {...others} />);
}

export default Component;
