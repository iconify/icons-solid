import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y9tr6bcfx.css';
import '../../css/n/n_x6q_bkt.css';
import '../../css/r/rdh75ebwf.css';
import '../../css/a/ajbs2e4ny.css';
import '../../css/j/jkwmg1bmu.css';
import '../../css/k/k8fuf341a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="y9tr6bcfx"><path class="n_x6q_bkt"/><path class="rdh75ebwf"/><path class="ajbs2e4ny"/><path class="jkwmg1bmu"/><path class="k8fuf341a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:microwave"} {...others} />);
}

export default Component;
