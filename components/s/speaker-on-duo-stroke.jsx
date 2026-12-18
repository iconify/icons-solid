import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/w3lep68-t.css';
import '../../css/z/z5nvyrbhu.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="w3lep68-t"/><path class="z5nvyrbhu"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:speaker-on-duo-stroke"} {...others} />);
}

export default Component;
