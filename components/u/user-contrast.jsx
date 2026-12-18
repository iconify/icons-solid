import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zr9vd4-ii.css';
import '../../css/y/yaww8xbhy.css';
import '../../css/x/xribvccct.css';
import '../../css/s/sdr5a9bse.css';
import '../../css/m/magp65b9i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="zr9vd4-ii"><path class="yaww8xbhy"/><path class="xribvccct"/></g><path class="sdr5a9bse"/><path class="magp65b9i"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:user-contrast"} {...others} />);
}

export default Component;
