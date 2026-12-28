import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/q2a3nm9au.css';
import '../../css/b/b_iw3fbrg.css';
import '../../css/k/kdn1bv0pe.css';
import '../../css/r/ro4ygg6ih.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="q2a3nm9au"/><path class="b_iw3fbrg"/><path class="kdn1bv0pe"/><path class="ro4ygg6ih"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:git-compare-arrows"} {...others} />);
}

export default Component;
