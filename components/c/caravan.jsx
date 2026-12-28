import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/dk6qruy8y.css';
import '../../css/n/n43oecbjp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="dk6qruy8y"/><path class="n43oecbjp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:caravan"} {...others} />);
}

export default Component;
