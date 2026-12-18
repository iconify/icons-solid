import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xht48ubgz.css';
import '../../css/b/b5omqob-v.css';
import '../../css/h/hq2x556mp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xht48ubgz"/><path class="b5omqob-v"/><path class="hq2x556mp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:arrow-down-left-circle"} {...others} />);
}

export default Component;
