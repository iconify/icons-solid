import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/r_scxm0_t.css';
import '../../css/a/a8835xb0o.css';
import '../../css/x/xp8du69qo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="r_scxm0_t"/><path class="a8835xb0o"/><path class="xp8du69qo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:save-minus-bulk"} {...others} />);
}

export default Component;
