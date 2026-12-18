import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/k/k80irzboi.css';
import '../../css/c/cv5618b2e.css';
import '../../css/v/vc66o41hi.css';
import '../../css/a/a2bssgbwd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="k80irzboi"/><path class="cv5618b2e"/><path class="vc66o41hi"/><path class="a2bssgbwd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:radiation"} {...others} />);
}

export default Component;
