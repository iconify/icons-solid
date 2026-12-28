import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/a1td1gdnj.css';
import '../../css/p/po1qpacrn.css';
import '../../css/u/ui5q4dbbl.css';
import '../../css/b/bet-99b_k.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="a1td1gdnj"/><path class="po1qpacrn"/><path class="ui5q4dbbl"/><path class="bet-99b_k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:tl-4x3"} {...others} />);
}

export default Component;
