import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/ctqxr5thg.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ctqxr5thg"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:search-equal"} {...others} />);
}

export default Component;
