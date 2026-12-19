import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/jf7y-jb0i.css';
import '../../css/c/cca7nxb6m.css';
import '../../css/a/aporv1bll.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="jf7y-jb0i"/><path class="cca7nxb6m"/><path class="aporv1bll"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:receipt-2-2-bulk"} {...others} />);
}

export default Component;
