import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yovohjbid.css';
import '../../css/z/zrg66ob0q.css';
import '../../css/b/b84i6sbup.css';
import '../../css/v/vwaqktb4m.css';
import '../../css/u/ums58mbxv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yovohjbid"/><path class="zrg66ob0q"/></g><path class="b84i6sbup"/><path class="vwaqktb4m"/><path class="ums58mbxv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:arrow-down-2-duotone"} {...others} />);
}

export default Component;
