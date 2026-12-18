import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/w53uyxf4g.css';
import '../../css/r/ra9o1mz9j.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="w53uyxf4g"/><path class="ra9o1mz9j"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:bulb-on-duo-stroke"} {...others} />);
}

export default Component;
