import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xqr60cbrx.css';
import '../../css/h/hnvnrpmut.css';
import '../../css/b/bub46qwub.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="xqr60cbrx"/><path class="hnvnrpmut"/><path class="bub46qwub"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:forward-item-bulk"} {...others} />);
}

export default Component;
