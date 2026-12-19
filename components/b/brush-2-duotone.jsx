import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/v/vokr6-csm.css';
import '../../css/v/vv5ea9h4c.css';
import '../../css/q/qx4oeoiik.css';
import '../../css/p/pvdm71bkp.css';
import '../../css/z/ze41v7b7j.css';
import '../../css/v/vyropni_x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="vokr6-csm"/><path class="vv5ea9h4c"/><path class="qx4oeoiik"/></g><path class="pvdm71bkp"/><path class="ze41v7b7j"/><path class="vyropni_x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:brush-2-duotone"} {...others} />);
}

export default Component;
