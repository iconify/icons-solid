import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fke4azb7m.css';
import '../../css/d/drk8ntk7w.css';
import '../../css/e/epaynrcon.css';
import '../../css/u/uuxtw1bvm.css';
import '../../css/s/slkzic21m.css';
import '../../css/s/slo-jtbba.css';
import '../../css/c/c9e4r-dem.css';
import '../../css/y/yrxob-e4o.css';
import '../../css/m/m_smlob8t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="fke4azb7m wm-shadow"/><path class="drk8ntk7w wm-shadow"/><path class="epaynrcon"/><path class="uuxtw1bvm"/><path class="slkzic21m"/><path class="slo-jtbba"/><path class="c9e4r-dem"/><path class="yrxob-e4o"/><path class="m_smlob8t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-skeuo:ferris-wheel"} {...others} />);
}

export default Component;
