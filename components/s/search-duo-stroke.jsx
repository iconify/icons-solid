import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/io2pwb7jq.css';
import '../../css/j/j1d1-mbgk.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="io2pwb7jq"/><path class="j1d1-mbgk"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:search-duo-stroke"} {...others} />);
}

export default Component;
