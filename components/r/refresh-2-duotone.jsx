import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/k/kqa4nvb3l.css';
import '../../css/a/ajqyr5bfr.css';
import '../../css/e/eqb3ucbll.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="kqa4nvb3l"/><path class="ajqyr5bfr"/></g><path class="eqb3ucbll"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:refresh-2-duotone"} {...others} />);
}

export default Component;
