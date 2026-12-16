import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/n/n9u3b0b-y.css';
import '../../css/u/uyvvb6b8h.css';
import '../../css/k/kiqf1ebfe.css';
import '../../css/c/cwpfnpb1k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="n9u3b0b-y wm-shadow"/><path class="uyvvb6b8h wm-shadow"/><path class="kiqf1ebfe"/><path class="cwpfnpb1k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:chart-radar"} {...others} />);
}

export default Component;
