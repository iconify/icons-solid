import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/g_0vzzbgn.css';
import '../../css/b/bdi2zxn-x.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="g_0vzzbgn"/><path class="bdi2zxn-x"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:moon-duo-stroke"} {...others} />);
}

export default Component;
