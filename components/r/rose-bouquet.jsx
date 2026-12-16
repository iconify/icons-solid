import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/e/e7xv6bbbo.css';
import '../../css/k/kjz2k0bsc.css';
import '../../css/p/psp7lvjwd.css';
import '../../css/i/it39ylboh.css';
import '../../css/a/arictxt0n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="e7xv6bbbo wm-shadow"/><path class="kjz2k0bsc wm-shadow"/><path class="psp7lvjwd"/><path class="it39ylboh"/><path class="arictxt0n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:rose-bouquet"} {...others} />);
}

export default Component;
