import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/rq3l82cui.css';
import '../../css/x/x7om7pb1b.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="rq3l82cui"/><path class="x7om7pb1b"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:filter-funnel-duo-stroke"} {...others} />);
}

export default Component;
