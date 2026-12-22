import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/c/c7q_ebcea.css';
import '../../css/y/yrzdm6b0h.css';
import '../../css/e/evo_kh8wf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="c7q_ebcea"/><path class="yrzdm6b0h"/><path class="evo_kh8wf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:badge-info"} {...others} />);
}

export default Component;
