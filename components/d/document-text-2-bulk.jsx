import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/l6fix4byb.css';
import '../../css/w/wdl-ttwhv.css';
import '../../css/t/tt0533l3o.css';
import '../../css/o/olkexrbtz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="l6fix4byb"/><path class="wdl-ttwhv"/><path class="tt0533l3o"/><path class="olkexrbtz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:document-text-2-bulk"} {...others} />);
}

export default Component;
