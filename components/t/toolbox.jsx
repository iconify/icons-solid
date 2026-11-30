import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/p1mqbobfz.css';
import '../../css/k/kmlppibpt.css';
import '../../css/v/v1e_8z7wy.css';
import '../../css/a/aehm00bmi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="p1mqbobfz"/><path class="kmlppibpt"/><path class="v1e_8z7wy"/><path class="aehm00bmi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:toolbox"} {...others} />);
}

export default Component;
