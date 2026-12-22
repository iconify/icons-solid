import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/y/y8ppixbeg.css';
import '../../css/o/omi4i4cer.css';
import '../../css/c/cwv-4hrgy.css';
import '../../css/n/nhqz_mbya.css';
import '../../css/k/khig-gbez.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="y8ppixbeg"/><path class="omi4i4cer"/><path class="cwv-4hrgy"/><path class="nhqz_mbya"/><path class="khig-gbez"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:file-clock-duotone"} {...others} />);
}

export default Component;
