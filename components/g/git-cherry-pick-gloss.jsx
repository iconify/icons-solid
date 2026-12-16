import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/n1lsf0bnc.css';
import '../../css/m/m_nzxacxj.css';
import '../../css/i/i8n-9fier.css';
import '../../css/q/qirngnbcc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="n1lsf0bnc"><path class="m_nzxacxj wm-k"/><path class="i8n-9fier wm-a"/><path class="qirngnbcc wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:git-cherry-pick-gloss"} {...others} />);
}

export default Component;
