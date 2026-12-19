import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/w0jz75bnn.css';
import '../../css/n/nn8pagblv.css';
import '../../css/x/xp8du69qo.css';
import '../../css/b/bp5w1_5wr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="w0jz75bnn"/><path class="nn8pagblv"/><path class="xp8du69qo"/><path class="bp5w1_5wr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:save-add-outline"} {...others} />);
}

export default Component;
