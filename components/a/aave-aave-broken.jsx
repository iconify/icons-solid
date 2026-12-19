import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/l6i5gi66u.css';
import '../../css/m/mhuch2y1h.css';
import '../../css/u/uvukslrpe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="l6i5gi66u"/><path class="mhuch2y1h"/><path class="uvukslrpe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:aave-aave-broken"} {...others} />);
}

export default Component;
