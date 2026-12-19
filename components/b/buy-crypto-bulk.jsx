import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wzjja3beh.css';
import '../../css/x/x2-gqjeqd.css';
import '../../css/p/p89x2gbfy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="wzjja3beh"/><path class="x2-gqjeqd"/><path class="p89x2gbfy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:buy-crypto-bulk"} {...others} />);
}

export default Component;
