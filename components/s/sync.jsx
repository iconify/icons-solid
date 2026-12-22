import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xe991fdov.css';
import '../../css/x/xf54c_h9f.css';
import '../../css/k/k0odcibcl.css';
import '../../css/t/txvf_3p6k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="xe991fdov"/><path class="xf54c_h9f"/><path class="k0odcibcl"/><path class="txvf_3p6k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:sync"} {...others} />);
}

export default Component;
