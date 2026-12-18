import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/a0_9ycbwr.css';
import '../../css/b/b7dr28b0s.css';
import '../../css/u/udyjk172b.css';
import '../../css/b/bb-1twxyo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="a0_9ycbwr"/><path class="b7dr28b0s"/><path class="udyjk172b"/><path class="bb-1twxyo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:sprout"} {...others} />);
}

export default Component;
