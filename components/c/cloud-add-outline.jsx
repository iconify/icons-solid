import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/ly_7crb9h.css';
import '../../css/e/etbskdbgi.css';
import '../../css/g/gtx1cxn1r.css';
import '../../css/z/zuh41cb1z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ly_7crb9h"/><path class="etbskdbgi"/><path class="gtx1cxn1r"/><path class="zuh41cb1z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:cloud-add-outline"} {...others} />);
}

export default Component;
