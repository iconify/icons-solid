import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/g/g78bgqbka.css';
import '../../css/w/wjs6unblc.css';
import '../../css/y/yluuo02fc.css';
import '../../css/h/hdob0ebuf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="g78bgqbka"/><path class="wjs6unblc"/><path class="yluuo02fc"/><path class="hdob0ebuf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:cup-soda"} {...others} />);
}

export default Component;
