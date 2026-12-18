import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/o0fc0ccjf.css';
import '../../css/e/em21jzbsh.css';
import '../../css/s/svnzy9b5i.css';
import '../../css/n/ny-42nbnx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="o0fc0ccjf"/><path class="em21jzbsh"/><path class="svnzy9b5i"/><path class="ny-42nbnx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:soup"} {...others} />);
}

export default Component;
