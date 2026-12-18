import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/l/ltskesbhg.css';
import '../../css/w/ws5br3b9y.css';
import '../../css/w/wu65xvbhm.css';
import '../../css/b/bbd8kbchh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="ltskesbhg"/><path class="ws5br3b9y"/><path class="wu65xvbhm"/><path class="bbd8kbchh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:shopping-cart-check"} {...others} />);
}

export default Component;
