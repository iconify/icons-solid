import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/n5pebyghc.css';
import '../../css/z/zzaqr7b_o.css';
import '../../css/l/lhkppvuna.css';
import '../../css/p/phz3qzbtn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="n5pebyghc"/><path class="zzaqr7b_o"/><path class="lhkppvuna"/><path class="phz3qzbtn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:first-aid"} {...others} />);
}

export default Component;
