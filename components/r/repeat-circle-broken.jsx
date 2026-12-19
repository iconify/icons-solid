import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/cxo9fmbvz.css';
import '../../css/z/znx94pand.css';
import '../../css/c/cydfejb-q.css';
import '../../css/f/fv7asiysk.css';
import '../../css/z/z-tmt_byv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="cxo9fmbvz"/><path class="znx94pand"/><path class="cydfejb-q"/><path class="fv7asiysk"/><path class="z-tmt_byv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:repeat-circle-broken"} {...others} />);
}

export default Component;
