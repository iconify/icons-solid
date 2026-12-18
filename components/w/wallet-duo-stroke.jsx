import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/e06qwy-er.css';
import '../../css/p/pnt-a_blj.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="e06qwy-er"/><path class="pnt-a_blj"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:wallet-duo-stroke"} {...others} />);
}

export default Component;
