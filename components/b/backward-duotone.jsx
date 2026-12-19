import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/w/wtv61e_1u.css';
import '../../css/o/oatxzabrx.css';
import '../../css/c/c8hm12jmq.css';
import '../../css/f/fxmj33hly.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="wtv61e_1u"/><path class="oatxzabrx"/></g><path class="c8hm12jmq"/><path class="fxmj33hly"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:backward-duotone"} {...others} />);
}

export default Component;
