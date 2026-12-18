import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/g9_7wbcoy.css';
import '../../css/p/p1ickubyp.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="g9_7wbcoy"/><path class="p1ickubyp"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:search-big-duo-stroke"} {...others} />);
}

export default Component;
