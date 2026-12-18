import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/l62q7ybqr.css';
import '../../css/u/uvax-wkfz.css';
import '../../css/u/uwdftrb7y.css';
import '../../css/e/ez-537baw.css';
import '../../css/m/mfq459bty.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="l62q7ybqr"/><path class="uvax-wkfz"/><path class="uwdftrb7y"/><path class="ez-537baw"/><path class="mfq459bty"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:ethernet"} {...others} />);
}

export default Component;
