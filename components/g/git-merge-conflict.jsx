import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/c8f1rsbff.css';
import '../../css/u/uizlvbbfb.css';
import '../../css/r/ro4ygg6ih.css';
import '../../css/b/b0h_csbxz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="c8f1rsbff"/><path class="uizlvbbfb"/><path class="ro4ygg6ih"/><path class="b0h_csbxz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:git-merge-conflict"} {...others} />);
}

export default Component;
