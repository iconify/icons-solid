import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xlven9bml.css';
import '../../css/o/o3sh9uvuj.css';
import '../../css/z/zm_i2lgxu.css';
import '../../css/t/tkfwn_bct.css';
import '../../css/t/ts0l9yzyy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="xlven9bml"/><path class="o3sh9uvuj"/><path class="xlven9bml"/><path class="o3sh9uvuj"/><path class="zm_i2lgxu"/><path class="tkfwn_bct"/><path class="ts0l9yzyy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:glasses-duotone"} {...others} />);
}

export default Component;
