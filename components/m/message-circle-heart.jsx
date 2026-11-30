import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/azrv1946u.css';
import '../../css/p/p-9d8kbtb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="azrv1946u"/><path class="p-9d8kbtb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:message-circle-heart"} {...others} />);
}

export default Component;
