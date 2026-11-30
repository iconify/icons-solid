import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/j/jk9ysj3zo.css';
import '../../css/k/kz48xgb3r.css';
import '../../css/y/yj0245btv.css';
import '../../css/m/mr_j9cbgj.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGG8U6yb1r" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="jk9ysj3zo"/><path class="kz48xgb3r"/></mask></defs><g mask="url(#SVGG8U6yb1r)"><path class="yj0245btv"/></g><path class="mr_j9cbgj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:utensils"} {...others} />);
}

export default Component;
