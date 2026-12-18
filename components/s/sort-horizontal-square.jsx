import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fowo-6w1j.css';
import '../../css/s/s9-ocmbax.css';
import '../../css/i/i2ftt8zzr.css';
import '../../css/c/crn-y8zmw.css';
import '../../css/v/vh7bctbdq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fowo-6w1j"/><path class="s9-ocmbax"/><path class="i2ftt8zzr"/><path class="crn-y8zmw"/><path class="vh7bctbdq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:sort-horizontal-square"} {...others} />);
}

export default Component;
