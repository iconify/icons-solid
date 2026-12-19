import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zznczsb5m.css';
import '../../css/l/ljjmi8bvu.css';
import '../../css/e/e8j6ixbtn.css';
import '../../css/b/bcriw5pib.css';
import '../../css/m/mfoy6xb9u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zznczsb5m"/><path class="ljjmi8bvu"/><path class="e8j6ixbtn"/><path class="bcriw5pib"/><path class="mfoy6xb9u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:computing-broken"} {...others} />);
}

export default Component;
