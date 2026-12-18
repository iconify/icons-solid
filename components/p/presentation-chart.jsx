import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pvep1hbek.css';
import '../../css/i/ihkhu0buj.css';
import '../../css/u/uf8qu145i.css';
import '../../css/l/l91wv4_bo.css';
import '../../css/o/o7xzp9b7h.css';
import '../../css/k/knr3nvb2y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="pvep1hbek"/><path class="ihkhu0buj"/><path class="uf8qu145i"/><path class="l91wv4_bo"/><path class="o7xzp9b7h"/><path class="knr3nvb2y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:presentation-chart"} {...others} />);
}

export default Component;
