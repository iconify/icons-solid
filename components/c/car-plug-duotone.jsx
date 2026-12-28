import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/epmlfzplb.css';
import '../../css/f/fypfpqcdb.css';
import '../../css/y/y6uc2lbts.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="epmlfzplb"/><path class="fypfpqcdb"/><path class="y6uc2lbts"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:car-plug-duotone"} {...others} />);
}

export default Component;
