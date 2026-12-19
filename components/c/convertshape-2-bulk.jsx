import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zck8y_b9y.css';
import '../../css/m/mb3g9cc9a.css';
import '../../css/n/no8alkdck.css';
import '../../css/v/v15l1cfpy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="zck8y_b9y"/><path class="mb3g9cc9a"/><path class="no8alkdck"/><path class="v15l1cfpy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:convertshape-2-bulk"} {...others} />);
}

export default Component;
