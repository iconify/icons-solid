import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/r/r2v2tcc-p.css';
import '../../css/r/r5nagx7xo.css';
import '../../css/j/j3zs7_o7u.css';
import '../../css/l/l3ty_h5wd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="r2v2tcc-p"/><path class="r5nagx7xo"/></g><path class="j3zs7_o7u"/><path class="l3ty_h5wd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:huobi-token-ht-duotone"} {...others} />);
}

export default Component;
