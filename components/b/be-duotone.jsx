import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/a/ahtgfpzda.css';
import '../../css/l/lb8y1vuyf.css';
import '../../css/q/qvornybxt.css';
import '../../css/n/ndozglbiq.css';
import '../../css/l/l4lfy9z6y.css';
import '../../css/x/xntocmt8z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ahtgfpzda"/><path class="lb8y1vuyf"/><path class="qvornybxt"/></g><path class="ndozglbiq"/><path class="l4lfy9z6y"/><path class="xntocmt8z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:be-duotone"} {...others} />);
}

export default Component;
