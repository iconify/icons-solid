import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/ons53cb4g.css';
import '../../css/l/ld4tp2b8a.css';
import '../../css/r/r2p-q3bzd.css';
import '../../css/r/r2gc5ve2f.css';
import '../../css/j/jj4abibme.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="ons53cb4g"/><path class="ld4tp2b8a"/><path class="r2p-q3bzd"/><circle class="r2gc5ve2f"/><circle class="jj4abibme"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:solar-system"} {...others} />);
}

export default Component;
