import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/v/vcf5mxbrt.css';
import '../../css/d/d34e-148w.css';
import '../../css/s/seectvbdv.css';
import '../../css/g/gh-xu6u1e.css';
import '../../css/s/sy7kpcbuo.css';
import '../../css/f/fkk03z1eo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="vcf5mxbrt wm-k"/><path class="d34e-148w wm-s"/><path class="seectvbdv wm-shadow"/><path class="gh-xu6u1e wm-k"/><path class="sy7kpcbuo wm-a"/><path class="fkk03z1eo wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:image-up-engrave"} {...others} />);
}

export default Component;
