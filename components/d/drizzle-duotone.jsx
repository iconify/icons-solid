import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/lr82e6b4v.css';
import '../../css/a/a523h9bda.css';
import '../../css/b/bdlq06b8j.css';
import '../../css/j/jh2irrvio.css';
import '../../css/u/u5-x-vbaq.css';
import '../../css/w/wy33l6bzy.css';
import '../../css/n/nq05cmbwp.css';
import '../../css/h/h4uzyibtm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="lr82e6b4v"/><path class="a523h9bda"/><path class="bdlq06b8j"/><path class="jh2irrvio"/><path class="u5-x-vbaq"/><path class="wy33l6bzy"/><path class="nq05cmbwp"/><path class="h4uzyibtm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:drizzle-duotone"} {...others} />);
}

export default Component;
