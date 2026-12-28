import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/qqo_8oucu.css';
import '../../css/i/i3bj38btk.css';
import '../../css/g/gyh73ybbm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="qqo_8oucu"/><path class="i3bj38btk"/><path class="gyh73ybbm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:factory"} {...others} />);
}

export default Component;
