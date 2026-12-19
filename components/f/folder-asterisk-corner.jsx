import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/kaok1lb-p.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="kaok1lb-p"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:folder-asterisk-corner"} {...others} />);
}

export default Component;
