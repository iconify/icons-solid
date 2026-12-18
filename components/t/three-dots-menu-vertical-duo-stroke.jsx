import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/z-a86b9uj.css';
import '../../css/l/lpdr4isyt.css';
import '../../css/j/jk-uuuipx.css';
import '../../css/z/zydznyx2a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="z-a86b9uj"><path class="lpdr4isyt"/><path class="jk-uuuipx"/></g><path class="zydznyx2a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:three-dots-menu-vertical-duo-stroke"} {...others} />);
}

export default Component;
