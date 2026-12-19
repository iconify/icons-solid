import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/f/f-41ajcrp.css';
import '../../css/e/e9ybjfy5y.css';
import '../../css/q/qte-ywo8c.css';
import '../../css/b/brwwuu42t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="f-41ajcrp"/><path class="e9ybjfy5y"/></g><path class="qte-ywo8c"/><path class="brwwuu42t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:mouse-square-duotone"} {...others} />);
}

export default Component;
