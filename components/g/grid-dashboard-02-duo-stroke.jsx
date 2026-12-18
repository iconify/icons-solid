import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/z-a86b9uj.css';
import '../../css/x/x5jk2tb4u.css';
import '../../css/n/n_j5ekbmw.css';
import '../../css/v/vlr7hbxft.css';
import '../../css/m/m-cuv77kf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="z-a86b9uj"><path class="x5jk2tb4u"/><path class="n_j5ekbmw"/></g><path class="vlr7hbxft"/><path class="m-cuv77kf"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:grid-dashboard-02-duo-stroke"} {...others} />);
}

export default Component;
