import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tyx-v6y1r.css';
import '../../css/r/row_ybc2f.css';
import '../../css/k/kdown3bbh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="tyx-v6y1r"/><path class="row_ybc2f"/><path class="kdown3bbh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:edit-circle"} {...others} />);
}

export default Component;
