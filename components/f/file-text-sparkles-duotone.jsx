import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/vkcejnk1j.css';
import '../../css/o/omi4i4cer.css';
import '../../css/f/f3sjsac1e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="vkcejnk1j"/><path class="omi4i4cer"/><path class="f3sjsac1e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:file-text-sparkles-duotone"} {...others} />);
}

export default Component;
