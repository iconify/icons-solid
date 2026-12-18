import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/h0quect4j.css';
import '../../css/f/fwwte1b3c.css';
import '../../css/d/dpyhh72cd.css';
import '../../css/h/hsu5chldw.css';
import '../../css/j/j_ioy_bgx.css';
import '../../css/g/g1gkembdr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="h0quect4j"/><path class="fwwte1b3c"/><path class="dpyhh72cd"/><path class="hsu5chldw"/><path class="j_ioy_bgx"/><path class="g1gkembdr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:router"} {...others} />);
}

export default Component;
