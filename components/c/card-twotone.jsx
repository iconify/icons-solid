import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fj-6xh4wb.css';
import '../../css/f/ftdpxhblv.css';
import '../../css/r/ru3wp8bus.css';
import '../../css/j/jjetnc2av.css';
import '../../css/u/uubu8jdxw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><g class="fj-6xh4wb"><path class="ftdpxhblv"/><path class="ru3wp8bus"/><path class="jjetnc2av"/></g><path class="uubu8jdxw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:card-twotone"} {...others} />);
}

export default Component;
