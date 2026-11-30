import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/swq7ocrat.css';
import '../../css/e/e8g9krb0j.css';
import '../../css/z/z901_cbmf.css';
import '../../css/s/swe3-2bcw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="swq7ocrat"/><path class="swq7ocrat"/><path class="e8g9krb0j"/><path class="z901_cbmf"/><path class="swe3-2bcw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:mailbox-duotone"} {...others} />);
}

export default Component;
