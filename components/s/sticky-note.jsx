import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/pt42ppbng.css';
import '../../css/v/v30t40bjn.css';
import '../../css/v/vj3k5ibor.css';
import '../../css/o/oamaorxqt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="pt42ppbng"/><path class="v30t40bjn"/><path class="vj3k5ibor"/><path class="oamaorxqt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:sticky-note"} {...others} />);
}

export default Component;
