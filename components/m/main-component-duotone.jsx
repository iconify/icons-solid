import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/p/py93spb-y.css';
import '../../css/l/lyopfxogq.css';
import '../../css/p/p6v8pwbas.css';
import '../../css/p/plid1zrbt.css';
import '../../css/o/omunb-6vk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="py93spb-y"/><path class="lyopfxogq"/></g><path class="p6v8pwbas"/><path class="plid1zrbt"/><path class="omunb-6vk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:main-component-duotone"} {...others} />);
}

export default Component;
