import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/segu169pg.css';
import '../../css/d/dljpcebhm.css';
import '../../css/p/pq-9jpbfl.css';
import '../../css/d/dgbaumbuj.css';
import '../../css/p/pvs352big.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="segu169pg"/><path class="dljpcebhm"/><path class="pq-9jpbfl"/><path class="dgbaumbuj"/><path class="pvs352big"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:moon-fog"} {...others} />);
}

export default Component;
