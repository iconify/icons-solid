import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/azrv1946u.css';
import '../../css/t/t82v4zb0r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="azrv1946u"/><path class="t82v4zb0r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:message-circle-plus"} {...others} />);
}

export default Component;
