import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/mxm5xdbkb.css';
import '../../css/d/dfhb8ebdt.css';
import '../../css/o/okdo0se-q.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="mxm5xdbkb"/><path class="dfhb8ebdt"/><path class="okdo0se-q"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:longhorn"} {...others} />);
}

export default Component;
