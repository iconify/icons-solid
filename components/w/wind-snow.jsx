import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sbn-xzs_i.css';
import '../../css/v/vzfryobmx.css';
import '../../css/g/gsfwp0b3h.css';
import '../../css/l/lhco68b0z.css';
import '../../css/y/y8z4jrboc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="sbn-xzs_i"/><path class="vzfryobmx"/><path class="gsfwp0b3h"/><path class="lhco68b0z"/><path class="y8z4jrboc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:wind-snow"} {...others} />);
}

export default Component;
