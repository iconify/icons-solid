import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yovohjbid.css';
import '../../css/s/sa3yqpbyo.css';
import '../../css/b/b84i6sbup.css';
import '../../css/m/mq72jeldc.css';
import '../../css/y/y15ig1b5z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yovohjbid"/><path class="sa3yqpbyo"/></g><path class="b84i6sbup"/><path class="mq72jeldc"/><path class="y15ig1b5z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:arrow-right-3-duotone"} {...others} />);
}

export default Component;
