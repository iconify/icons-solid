import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vld_fzbhs.css';
import '../../css/p/pyeeeibdy.css';
import '../../css/l/lyh8c17jd.css';
import '../../css/g/g8np40cdm.css';
import '../../css/m/m3wtsdxac.css';
import '../../css/g/gct-g2-cx.css';
import '../../css/p/prkrdcccp.css';
import '../../css/v/ve0doubgz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="vld_fzbhs"/><path class="pyeeeibdy"/><path class="lyh8c17jd"/><path class="g8np40cdm"/><path class="m3wtsdxac"/><path class="gct-g2-cx"/><path class="pyeeeibdy"/><path class="prkrdcccp"/><path class="ve0doubgz"/><path class="lyh8c17jd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:cupcake-duotone"} {...others} />);
}

export default Component;
