import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/veh-ltdru.css';
import '../../css/a/a4es7rbsl.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="veh-ltdru"/><path class="a4es7rbsl"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:heart-contrast"} {...others} />);
}

export default Component;
