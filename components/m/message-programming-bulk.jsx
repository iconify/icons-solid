import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/h_gvkxb9b.css';
import '../../css/r/ru7br-bng.css';
import '../../css/e/epxsaqbmt.css';
import '../../css/g/gpz7hmiqf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="h_gvkxb9b"/><path class="ru7br-bng"/><path class="epxsaqbmt"/><path class="gpz7hmiqf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:message-programming-bulk"} {...others} />);
}

export default Component;
