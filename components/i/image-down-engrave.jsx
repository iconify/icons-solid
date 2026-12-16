import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/v/vcf5mxbrt.css';
import '../../css/t/tmkyukb7z.css';
import '../../css/r/rg63jcb9b.css';
import '../../css/g/gh-xu6u1e.css';
import '../../css/s/sy7kpcbuo.css';
import '../../css/b/bx26uc31a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="vcf5mxbrt wm-k"/><path class="tmkyukb7z wm-s"/><path class="rg63jcb9b wm-shadow"/><path class="gh-xu6u1e wm-k"/><path class="sy7kpcbuo wm-a"/><path class="bx26uc31a wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:image-down-engrave"} {...others} />);
}

export default Component;
