import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/c/clf_vznqh.css';
import '../../css/h/h9lfgtb6d.css';
import '../../css/g/g7faa2bnd.css';
import '../../css/v/vn1egcc5k.css';
import '../../css/g/gvy55pjzy.css';
import '../../css/s/soffaydpb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="clf_vznqh"/><path class="h9lfgtb6d"/></g><path class="g7faa2bnd"/><path class="vn1egcc5k"/><path class="gvy55pjzy"/><path class="soffaydpb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:strongbox-duotone"} {...others} />);
}

export default Component;
