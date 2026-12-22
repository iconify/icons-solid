import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/t/ts2i3yb1x.css';
import '../../css/l/lpryu24cz.css';
import '../../css/d/d4gixsguh.css';
import '../../css/c/cn6zwwbuw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="ts2i3yb1x"/><path class="lpryu24cz"/><path class="d4gixsguh"/><path class="cn6zwwbuw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:images"} {...others} />);
}

export default Component;
