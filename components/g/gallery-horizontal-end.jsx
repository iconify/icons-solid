import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/rzfxczbkd.css';
import '../../css/s/sf2gu7bcp.css';
import '../../css/m/m39bphvvn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="rzfxczbkd"/><path class="sf2gu7bcp"/><path class="m39bphvvn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:gallery-horizontal-end"} {...others} />);
}

export default Component;
