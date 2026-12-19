import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/p/pwv-k2ufq.css';
import '../../css/q/q9qw_ks8f.css';
import '../../css/f/fh7dbf4kl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="pwv-k2ufq"/><path class="q9qw_ks8f"/><path class="fh7dbf4kl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:auto-brightness-broken"} {...others} />);
}

export default Component;
