import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/s30ep7boz.css';
import '../../css/z/zlwqqkrze.css';
import '../../css/h/hv3bkub1w.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/g/g1pw2e9rl.css';
import '../../css/n/n6h2cm5ud.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="s30ep7boz"/><path class="zlwqqkrze"/><path class="hv3bkub1w"/><g class="n52mgrb1s"><path class="g1pw2e9rl"/><path class="n6h2cm5ud"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:box-search-twotone"} {...others} />);
}

export default Component;
