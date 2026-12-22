import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/x5_cblisa.css';
import '../../css/l/lrkj3b5ac.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="x5_cblisa"/><path class="lrkj3b5ac"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"struq:refresh"} {...others} />);
}

export default Component;
