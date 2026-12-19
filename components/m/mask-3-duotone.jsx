import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/z/z27_8gsho.css';
import '../../css/l/l-fj6k0dp.css';
import '../../css/b/b84i6sbup.css';
import '../../css/t/tqh31ac2e.css';
import '../../css/r/rbneu9n2i.css';
import '../../css/r/rvi-ges-c.css';
import '../../css/a/a5owddbap.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="z27_8gsho"/><path class="l-fj6k0dp"/></g><path class="b84i6sbup"/><path class="tqh31ac2e"/><path class="rbneu9n2i"/><path class="rvi-ges-c"/><path class="a5owddbap"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:mask-3-duotone"} {...others} />);
}

export default Component;
