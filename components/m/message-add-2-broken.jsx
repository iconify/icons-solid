import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/p1dxnpbmk.css';
import '../../css/v/vy7-mmb-p.css';
import '../../css/v/v0vr5sxho.css';
import '../../css/s/s-4a-mdex.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="p1dxnpbmk"/><path class="vy7-mmb-p"/><path class="v0vr5sxho"/><path class="s-4a-mdex"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:message-add-2-broken"} {...others} />);
}

export default Component;
