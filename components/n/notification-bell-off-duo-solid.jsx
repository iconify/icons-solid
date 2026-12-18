import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/pvjlx3b5h.css';
import '../../css/k/k5z7ocyvc.css';
import '../../css/p/p4e3dzgkf.css';
import '../../css/s/s3u-dwbjv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="pvjlx3b5h"><path class="k5z7ocyvc"/><path clip-rule="evenodd" class="p4e3dzgkf"/></g><path class="s3u-dwbjv"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:notification-bell-off-duo-solid"} {...others} />);
}

export default Component;
