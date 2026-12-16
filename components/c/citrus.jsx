import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/bf2rdacsp.css';
import '../../css/z/zz-w2pxls.css';
import '../../css/d/df966acmv.css';
import '../../css/v/v8ujd-b0z.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="bf2rdacsp wm-k"/><path class="wm-a zz-w2pxls"/><path class="df966acmv wm-a"/><path class="v8ujd-b0z wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:citrus"} {...others} />);
}

export default Component;
