import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ezndfvp5n.css';
import '../../css/m/mbo573e-e.css';
import '../../css/l/l8-eq_y_f.css';
import '../../css/a/ah7nzmb9u.css';
import '../../css/p/pgf0ggekd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ezndfvp5n"/><path class="mbo573e-e"/><path class="l8-eq_y_f"/><path class="ah7nzmb9u"/><path class="pgf0ggekd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:gallery-remove-outline"} {...others} />);
}

export default Component;
