import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xdnoe2baz.css';
import '../../css/k/kbk_x22-r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xdnoe2baz"/><path class="kbk_x22-r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:layout-freeform"} {...others} />);
}

export default Component;
