import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/et3-blbjp.css';
import '../../css/c/cry5vbs4q.css';
import '../../css/n/ny_3tvrkn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="et3-blbjp"/><path class="cry5vbs4q"/><path class="ny_3tvrkn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:highlighter"} {...others} />);
}

export default Component;
