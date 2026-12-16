import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/k_w-zzgji.css';
import '../../css/w/wbuijey0c.css';
import '../../css/a/ab7x5_bry.css';
import '../../css/n/ny379ofjh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="k_w-zzgji"/><path class="wbuijey0c"/><path class="ab7x5_bry wm-a"/><path class="ny379ofjh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:pandal-duo"} {...others} />);
}

export default Component;
