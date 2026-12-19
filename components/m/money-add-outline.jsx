import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/jp2yslb9y.css';
import '../../css/j/j95mdjblc.css';
import '../../css/t/t2q687vkd.css';
import '../../css/o/onsx6wtkv.css';
import '../../css/r/rutvh7ckm.css';
import '../../css/t/tubkl9uxn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="jp2yslb9y"/><path class="j95mdjblc"/><path class="t2q687vkd"/><path class="onsx6wtkv"/><path class="rutvh7ckm"/><path class="tubkl9uxn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:money-add-outline"} {...others} />);
}

export default Component;
