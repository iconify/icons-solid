import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/eqp7fzbhw.css';
import '../../css/u/uw6indbog.css';
import '../../css/k/k0efskboj.css';
import '../../css/o/om-q91b0a.css';
import '../../css/r/rytnqh4-o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="eqp7fzbhw"/><path class="uw6indbog"/><path class="k0efskboj"/><path class="om-q91b0a"/><path class="rytnqh4-o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:lock-ai"} {...others} />);
}

export default Component;
