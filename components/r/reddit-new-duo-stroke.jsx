import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/vtu-qnpey.css';
import '../../css/b/b3w9vxphx.css';
import '../../css/d/dd9xpztvn.css';
import '../../css/v/vpb859b3p.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="vtu-qnpey"/><path class="b3w9vxphx"/><path class="dd9xpztvn"/><path class="vpb859b3p"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:reddit-new-duo-stroke"} {...others} />);
}

export default Component;
