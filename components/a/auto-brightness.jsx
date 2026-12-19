import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/p/pecs7dj2a.css';
import '../../css/q/q9qw_ks8f.css';
import '../../css/f/fh7dbf4kl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="pecs7dj2a"/><path class="q9qw_ks8f"/><path class="fh7dbf4kl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:auto-brightness"} {...others} />);
}

export default Component;
