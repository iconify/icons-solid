import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/u/uuu0x1t5r.css';
import '../../css/n/n_v0rzbfo.css';
import '../../css/f/f9q-bxzoa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="uuu0x1t5r"/><path class="n_v0rzbfo"/><path class="f9q-bxzoa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:banana"} {...others} />);
}

export default Component;
