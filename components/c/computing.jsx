import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rsn-0ac0q.css';
import '../../css/l/ljjmi8bvu.css';
import '../../css/e/e8j6ixbtn.css';
import '../../css/b/bcriw5pib.css';
import '../../css/m/mfoy6xb9u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rsn-0ac0q"/><path class="ljjmi8bvu"/><path class="e8j6ixbtn"/><path class="bcriw5pib"/><path class="mfoy6xb9u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:computing"} {...others} />);
}

export default Component;
