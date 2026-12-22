import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/f2gudx-li.css';
import '../../css/s/st0ocpfeg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="f2gudx-li"/><path class="st0ocpfeg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"tabler:moon-waning-crescent"} {...others} />);
}

export default Component;
