import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/n_cyjh5hd.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/r/r544b_drd.css';
import '../../css/y/ypdkz4bme.css';
import '../../css/z/zw958db8c.css';
import '../../css/e/ey-iqibqg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="n_cyjh5hd"><g class="n52mgrb1s"><path class="r544b_drd"/><path class="ypdkz4bme"/><path class="zw958db8c"/></g><path class="ey-iqibqg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:zel-zel-twotone"} {...others} />);
}

export default Component;
