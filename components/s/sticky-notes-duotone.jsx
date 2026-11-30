import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pa7yzpbyc.css';
import '../../css/k/k9y2x1tpm.css';
import '../../css/x/xzjj-9b2n.css';
import '../../css/s/srwmimt6b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="pa7yzpbyc"/><path class="pa7yzpbyc"/><path class="k9y2x1tpm"/><path class="xzjj-9b2n"/><path class="srwmimt6b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:sticky-notes-duotone"} {...others} />);
}

export default Component;
