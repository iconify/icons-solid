import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/mvmc1ubni.css';
import '../../css/e/evvnidbej.css';
import '../../css/b/bhanwkcks.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="mvmc1ubni"/><path class="evvnidbej"/><path class="bhanwkcks"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:inbox-arrow-down"} {...others} />);
}

export default Component;
