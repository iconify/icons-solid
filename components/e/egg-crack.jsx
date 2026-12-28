import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/cj50d69eb.css';
import '../../css/v/vbdic2bhu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="cj50d69eb"/><path class="vbdic2bhu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:egg-crack"} {...others} />);
}

export default Component;
