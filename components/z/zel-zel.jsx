import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/n_cyjh5hd.css';
import '../../css/d/dkan-ybic.css';
import '../../css/m/mkc0054dc.css';
import '../../css/c/c_ng-9b-r.css';
import '../../css/e/ey-iqibqg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="n_cyjh5hd"><path class="dkan-ybic"/><path class="mkc0054dc"/><path class="c_ng-9b-r"/><path class="ey-iqibqg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:zel-zel"} {...others} />);
}

export default Component;
