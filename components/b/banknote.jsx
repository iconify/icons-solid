import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/i/ijgr9dd3s.css';
import '../../css/a/a7-1bnbtc.css';
import '../../css/a/a1k2n-bni.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="ijgr9dd3s"/><path class="a7-1bnbtc"/><path class="a1k2n-bni"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:banknote"} {...others} />);
}

export default Component;
