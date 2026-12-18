import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jinjv2aka.css';
import '../../css/s/shus5ubbj.css';
import '../../css/v/vpb63ob7o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="jinjv2aka"/><path class="shus5ubbj"/><path class="vpb63ob7o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:import-circle"} {...others} />);
}

export default Component;
