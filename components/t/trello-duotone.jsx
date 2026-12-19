import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/c/clf_vznqh.css';
import '../../css/h/hhkvcfmqp.css';
import '../../css/l/l9o15-b6r.css';
import '../../css/v/v2nmbtdke.css';
import '../../css/c/cb3hw5pud.css';
import '../../css/l/lik5rh2vl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="clf_vznqh"/><path class="hhkvcfmqp"/><path class="l9o15-b6r"/></g><path class="v2nmbtdke"/><path class="cb3hw5pud"/><path class="lik5rh2vl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:trello-duotone"} {...others} />);
}

export default Component;
