import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j-dv986ze.css';
import '../../css/p/p596p2gka.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="j-dv986ze"/><path class="p596p2gka"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:twitter-duo-stroke"} {...others} />);
}

export default Component;
