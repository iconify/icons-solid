import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/rz6ww46am.css';
import '../../css/h/hyuabf6xb.css';
import '../../css/t/tamzdhb8j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="rz6ww46am"/><path class="hyuabf6xb"/><path class="tamzdhb8j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:speaker-outline"} {...others} />);
}

export default Component;
