import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/eh0gclb6x.css';
import '../../css/j/jg0utywme.css';
import '../../css/v/v3yjiaczz.css';
import '../../css/h/h91ih1xvj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="eh0gclb6x"/><path class="jg0utywme"/><path class="v3yjiaczz"/><path class="h91ih1xvj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:maximize-5-outline"} {...others} />);
}

export default Component;
