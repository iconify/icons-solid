import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/v824qxp5i.css';
import '../../css/t/tq90izbzj.css';
import '../../css/e/egahqr_ka.css';
import '../../css/v/vv5ea9h4c.css';
import '../../css/j/jeahjrbtv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="v824qxp5i"/><path class="tq90izbzj"/><path class="egahqr_ka"/><path class="vv5ea9h4c"/><path class="jeahjrbtv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:designtools-bulk"} {...others} />);
}

export default Component;
