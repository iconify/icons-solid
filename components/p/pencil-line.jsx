import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/s2k16nkrc.css';
import '../../css/j/j53h3ghmo.css';
import '../../css/q/q_fcx3o1b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="s2k16nkrc"/><path class="j53h3ghmo"/><path class="q_fcx3o1b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:pencil-line"} {...others} />);
}

export default Component;
