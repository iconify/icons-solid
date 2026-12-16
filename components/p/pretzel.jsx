import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xnq1o_bpc.css';
import '../../css/d/ddgtwsbhb.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="wm-k xnq1o_bpc"/><path class="ddgtwsbhb wm-k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:pretzel"} {...others} />);
}

export default Component;
