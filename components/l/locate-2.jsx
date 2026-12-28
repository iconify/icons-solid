import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/i0jex1v6a.css';
import '../../css/p/p6j85-bwr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="i0jex1v6a"/><path class="p6j85-bwr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:locate-2"} {...others} />);
}

export default Component;
