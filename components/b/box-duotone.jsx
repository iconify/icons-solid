import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/d/di0wovb2o.css';
import '../../css/h/ho26p1ton.css';
import '../../css/e/e25llib1g.css';
import '../../css/i/ityo8lbdk.css';
import '../../css/v/vqpxswbuh.css';
import '../../css/n/njl13mmxj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="di0wovb2o"/><path class="ho26p1ton"/><path class="e25llib1g"/></g><path class="ityo8lbdk"/><path class="vqpxswbuh"/><path class="njl13mmxj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:box-duotone"} {...others} />);
}

export default Component;
