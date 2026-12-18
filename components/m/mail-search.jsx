import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/jmu2uebif.css';
import '../../css/p/pnsb4zi6b.css';
import '../../css/u/ubxyfdo_h.css';
import '../../css/i/ien68ob8u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="jmu2uebif"/><path class="pnsb4zi6b"/><path class="ubxyfdo_h"/><path class="ien68ob8u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:mail-search"} {...others} />);
}

export default Component;
