import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/cn8fx-byi.css';
import '../../css/q/qwqcoub9y.css';
import '../../css/z/zc5z7z92b.css';
import '../../css/p/pcx6iib9a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="cn8fx-byi"/><rect class="qwqcoub9y"/><circle class="zc5z7z92b"/><path class="pcx6iib9a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:baseball-glove"} {...others} />);
}

export default Component;
