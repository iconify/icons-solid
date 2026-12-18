import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/z-a86b9uj.css';
import '../../css/y/yi33xnb1z.css';
import '../../css/w/wh01rnbpy.css';
import '../../css/h/h5x6vvb4h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="z-a86b9uj"><path class="yi33xnb1z"/><path class="wh01rnbpy"/></g><path class="h5x6vvb4h"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:layout-grid-stack-right-duo-stroke"} {...others} />);
}

export default Component;
