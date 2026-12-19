import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/z/z6dpinbow.css';
import '../../css/n/nvxi3vgia.css';
import '../../css/c/cw3wbmb8u.css';
import '../../css/r/rzlz5sbjy.css';
import '../../css/h/ha48-xb3v.css';
import '../../css/a/avy9macla.css';
import '../../css/y/y6agf80fj.css';
import '../../css/u/ui3945b3h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="z6dpinbow"/><path class="nvxi3vgia"/><path class="cw3wbmb8u"/><path class="rzlz5sbjy"/><path class="ha48-xb3v"/><path class="avy9macla"/><path class="y6agf80fj"/></g><path class="ui3945b3h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:box-2-essetional-duotone"} {...others} />);
}

export default Component;
