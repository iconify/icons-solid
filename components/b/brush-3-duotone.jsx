import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/k/kdgjcxchc.css';
import '../../css/v/vs4qjhbvx.css';
import '../../css/h/htk7y3bjz.css';
import '../../css/o/oad5al33o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="kdgjcxchc"/><path class="vs4qjhbvx"/></g><path class="htk7y3bjz"/><path class="oad5al33o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:brush-3-duotone"} {...others} />);
}

export default Component;
