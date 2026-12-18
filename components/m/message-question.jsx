import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y9tr6bcfx.css';
import '../../css/o/or2yi9kkt.css';
import '../../css/a/a0k-fpuzx.css';
import '../../css/y/yrilx3ngd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="y9tr6bcfx"><path class="or2yi9kkt"/><path class="a0k-fpuzx"/><path class="yrilx3ngd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:message-question"} {...others} />);
}

export default Component;
