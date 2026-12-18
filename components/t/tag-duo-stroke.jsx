import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/ne93fxbed.css';
import '../../css/n/nzs71tmxr.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ne93fxbed"/><path class="nzs71tmxr"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:tag-duo-stroke"} {...others} />);
}

export default Component;
