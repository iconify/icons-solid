import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/uw_qptfgg.css';
import '../../css/w/w0kcgkyzq.css';
import '../../css/o/oc-ugbcyv.css';
import '../../css/p/p6-qjqtrw.css';
import '../../css/p/pkpb31bsh.css';
import '../../css/a/anatg_bbl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="uw_qptfgg"/><path class="w0kcgkyzq"/><path class="oc-ugbcyv"/><path class="p6-qjqtrw"/><path class="pkpb31bsh"/><path class="anatg_bbl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:cake-bold"} {...others} />);
}

export default Component;
