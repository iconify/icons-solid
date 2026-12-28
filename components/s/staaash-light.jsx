import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nu3ezu-sm.css';
import '../../css/n/n9yl5cjzx.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="nu3ezu-sm"/><path class="n9yl5cjzx"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:staaash-light"} {...others} />);
}

export default Component;
