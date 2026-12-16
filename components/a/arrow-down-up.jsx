import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/u/u2dpopbgt.css';
import '../../css/x/xo_gd8nyb.css';
import '../../css/r/riikrvqgw.css';
import '../../css/l/lr8p_dsaa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="u2dpopbgt wm-shadow"/><path class="wm-shadow xo_gd8nyb"/><path class="riikrvqgw"/><path class="lr8p_dsaa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:arrow-down-up"} {...others} />);
}

export default Component;
