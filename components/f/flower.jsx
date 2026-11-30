import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/plhq4qbsm.css';
import '../../css/a/ar-n71-ru.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="plhq4qbsm"/><path class="ar-n71-ru"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:flower"} {...others} />);
}

export default Component;
