import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/glfu_ra0r.css';
import '../../css/l/l0a5jxbmk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="glfu_ra0r"/><path class="l0a5jxbmk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"tabler:physiotherapist"} {...others} />);
}

export default Component;
