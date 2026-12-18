import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/l-mvzirfp.css';
import '../../css/a/ag8m3b2ki.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="l-mvzirfp"/><path class="ag8m3b2ki"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:arrow-left-duo-solid"} {...others} />);
}

export default Component;
