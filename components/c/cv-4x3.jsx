import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/womnkwc8d.css';
import '../../css/e/ee3n-ybbc.css';
import '../../css/a/acicsl2rh.css';
import '../../css/d/d20s0p7uf.css';
import '../../css/r/rmhngxw5i.css';
import '../../css/l/l6ucw1zma.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="womnkwc8d"/><path class="ee3n-ybbc"/><path class="acicsl2rh"/><path class="d20s0p7uf"/><path class="rmhngxw5i"/><path class="l6ucw1zma"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:cv-4x3"} {...others} />);
}

export default Component;
