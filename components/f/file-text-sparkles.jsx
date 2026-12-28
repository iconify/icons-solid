import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/wayx7_9fv.css';
import '../../css/j/j_heiabvm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="wayx7_9fv"/><path class="j_heiabvm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:file-text-sparkles"} {...others} />);
}

export default Component;
