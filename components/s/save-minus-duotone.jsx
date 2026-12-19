import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/v/vdfn3ibgu.css';
import '../../css/a/a8835xb0o.css';
import '../../css/x/xp8du69qo.css';
import '../../css/g/gge_gxbei.css';
import '../../css/s/s-zai9bjh.css';
import '../../css/u/u6dgveb6o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="vdfn3ibgu"/><path class="a8835xb0o"/><path class="xp8du69qo"/></g><path class="gge_gxbei"/><path class="s-zai9bjh"/><path class="u6dgveb6o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:save-minus-duotone"} {...others} />);
}

export default Component;
