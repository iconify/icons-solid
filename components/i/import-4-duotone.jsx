import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yfpcdpbak.css';
import '../../css/j/j1nczlbvz.css';
import '../../css/b/bo91m3z7t.css';
import '../../css/w/wbpiquaxw.css';
import '../../css/s/s52j3bcpv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yfpcdpbak"/><path class="j1nczlbvz"/></g><path class="bo91m3z7t"/><path class="wbpiquaxw"/><path class="s52j3bcpv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:import-4-duotone"} {...others} />);
}

export default Component;
