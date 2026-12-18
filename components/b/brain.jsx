import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/sy-h8y8ls.css';
import '../../css/e/eu3xuou1a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="sy-h8y8ls"/><path class="eu3xuou1a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:brain"} {...others} />);
}

export default Component;
