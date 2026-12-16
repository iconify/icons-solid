import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/z/z86-jdbfr.css';
import '../../css/c/c95rf_c-i.css';
import '../../css/e/ekp3bsbku.css';
import '../../css/n/nfcgs2bhi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="wm-shadow z86-jdbfr"/><path class="c95rf_c-i wm-shadow"/><path class="ekp3bsbku"/><path class="nfcgs2bhi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:folder-sync"} {...others} />);
}

export default Component;
