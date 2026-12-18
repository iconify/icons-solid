import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/krn78tcid.css';
import '../../css/e/ezb077y9h.css';
import '../../css/i/is5znjiqz.css';
import '../../css/o/ovrhtybcd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="krn78tcid"/><path class="ezb077y9h"/><path class="is5znjiqz"/><path class="ovrhtybcd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:maximize-3"} {...others} />);
}

export default Component;
