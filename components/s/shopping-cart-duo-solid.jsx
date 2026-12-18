import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zr9vd4-ii.css';
import '../../css/m/m77kg4s0w.css';
import '../../css/r/rh-2zr2kf.css';
import '../../css/z/zb9zubt2z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="zr9vd4-ii"><path class="m77kg4s0w"/><path class="rh-2zr2kf"/></g><path class="zb9zubt2z"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:shopping-cart-duo-solid"} {...others} />);
}

export default Component;
