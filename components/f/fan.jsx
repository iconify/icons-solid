import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/t0y-nb6gx.css';
import '../../css/e/efr-6hb8a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="t0y-nb6gx"/><path class="efr-6hb8a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:fan"} {...others} />);
}

export default Component;
