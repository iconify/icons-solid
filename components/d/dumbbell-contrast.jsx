import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zr9vd4-ii.css';
import '../../css/m/mh2mr__tb.css';
import '../../css/q/q8afdf9lo.css';
import '../../css/y/y1v98ysst.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="zr9vd4-ii"><path class="mh2mr__tb"/><path class="q8afdf9lo"/></g><path class="y1v98ysst"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:dumbbell-contrast"} {...others} />);
}

export default Component;
