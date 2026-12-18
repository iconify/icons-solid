import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zr9vd4-ii.css';
import '../../css/k/kbwist4_b.css';
import '../../css/x/xqf4rjbza.css';
import '../../css/d/dme9jgemx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="zr9vd4-ii"><path class="kbwist4_b"/><path class="xqf4rjbza"/></g><path class="dme9jgemx"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:sparkle-ai-01-contrast"} {...others} />);
}

export default Component;
