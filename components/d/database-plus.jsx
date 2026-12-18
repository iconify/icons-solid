import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/sbslzx8ds.css';
import '../../css/s/s-xpyac_b.css';
import '../../css/y/y40tmpzpt.css';
import '../../css/c/c5k0q2skj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="sbslzx8ds"/><path class="s-xpyac_b"/><path class="y40tmpzpt"/><path class="c5k0q2skj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:database-plus"} {...others} />);
}

export default Component;
