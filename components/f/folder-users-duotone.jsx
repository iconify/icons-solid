import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/fetqxubjl.css';
import '../../css/e/e0u-up2qt.css';
import '../../css/r/rd0jfxb5y.css';
import '../../css/a/a3tnvq-av.css';
import '../../css/d/drbofgbmc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="fetqxubjl"/><path class="e0u-up2qt"/><path class="rd0jfxb5y"/><path class="e0u-up2qt"/><path class="a3tnvq-av"/><path class="drbofgbmc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:folder-users-duotone"} {...others} />);
}

export default Component;
