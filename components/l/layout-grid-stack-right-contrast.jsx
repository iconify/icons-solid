import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zr9vd4-ii.css';
import '../../css/f/fcfjjs6zm.css';
import '../../css/y/yi33xnb1z.css';
import '../../css/w/wh01rnbpy.css';
import '../../css/h/h5x6vvb4h.css';
import '../../css/k/ko7l4qbug.css';
import '../../css/h/hcdrq505h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="zr9vd4-ii"><path class="fcfjjs6zm"/><path class="yi33xnb1z"/><path class="wh01rnbpy"/></g><path class="h5x6vvb4h"/><path class="ko7l4qbug"/><path class="hcdrq505h"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:layout-grid-stack-right-contrast"} {...others} />);
}

export default Component;
