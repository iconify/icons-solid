import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/meys4t5_i.css';
import '../../css/l/le5x9_efg.css';
import '../../css/x/xjcrc87ow.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="meys4t5_i"/><path class="le5x9_efg"/><path class="xjcrc87ow"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:file-video"} {...others} />);
}

export default Component;
