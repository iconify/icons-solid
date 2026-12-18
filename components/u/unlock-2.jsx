import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y9tr6bcfx.css';
import '../../css/f/f6538nrfb.css';
import '../../css/u/u_rh2f42d.css';
import '../../css/q/qb_qv7bel.css';
import '../../css/h/ho9i94b5w.css';
import '../../css/k/k-_9a1i6p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="y9tr6bcfx"><path class="f6538nrfb"/><path class="u_rh2f42d"/><path class="qb_qv7bel"/><path class="ho9i94b5w"/><path class="k-_9a1i6p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:unlock-2"} {...others} />);
}

export default Component;
