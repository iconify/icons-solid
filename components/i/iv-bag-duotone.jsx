import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xmffibc1b.css';
import '../../css/l/l536ywbba.css';
import '../../css/z/z5_ifhuzf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="xmffibc1b"/><path class="l536ywbba"/><path class="z5_ifhuzf"/><path class="xmffibc1b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:iv-bag-duotone"} {...others} />);
}

export default Component;
