import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/b/blynrkbcr.css';
import '../../css/w/wdz0exblv.css';
import '../../css/n/no8alkdck.css';
import '../../css/v/v15l1cfpy.css';
import '../../css/z/zfpur7qka.css';
import '../../css/x/x8t1eyw9i.css';
import '../../css/o/oz5wy6bop.css';
import '../../css/l/l99r8bc-f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="blynrkbcr"/><path class="wdz0exblv"/><path class="no8alkdck"/><path class="v15l1cfpy"/></g><path class="zfpur7qka"/><path class="x8t1eyw9i"/><path class="oz5wy6bop"/><path class="l99r8bc-f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:convertshape-duotone"} {...others} />);
}

export default Component;
