import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/t7vpy_bdz.css';
import '../../css/r/r198qjbxg.css';
import '../../css/b/bwn5z-b-w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="t7vpy_bdz"/><path class="r198qjbxg"/><path class="bwn5z-b-w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:trophy"} {...others} />);
}

export default Component;
