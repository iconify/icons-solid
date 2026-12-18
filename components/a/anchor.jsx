import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/ye8ey5bsx.css';
import '../../css/f/fms32vbxy.css';
import '../../css/f/f6a82rrqn.css';
import '../../css/o/o7uo-pqbl.css';
import '../../css/i/ikm7m2blv.css';
import '../../css/p/pd01kgbhd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ye8ey5bsx"/><path class="fms32vbxy"/><path class="f6a82rrqn"/><path class="o7uo-pqbl"/><path class="ikm7m2blv"/><path class="pd01kgbhd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:anchor"} {...others} />);
}

export default Component;
