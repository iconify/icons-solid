import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/p/pc5rhdbnt.css';
import '../../css/e/eo-kh7bge.css';
import '../../css/y/yle8umhlv.css';
import '../../css/f/fn_-xacum.css';
import '../../css/x/xcgnkw9gd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="pc5rhdbnt wm-shadow"/><path class="eo-kh7bge wm-shadow"/><path class="yle8umhlv"/><path class="fn_-xacum"/><path class="xcgnkw9gd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:marigold"} {...others} />);
}

export default Component;
