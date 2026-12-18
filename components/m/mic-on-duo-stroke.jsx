import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t1v3txbkn.css';
import '../../css/y/yvamnobmx.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="t1v3txbkn"/><path class="yvamnobmx"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:mic-on-duo-stroke"} {...others} />);
}

export default Component;
