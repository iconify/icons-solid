import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bkqflubgu.css';
import '../../css/p/psp21lhhm.css';
import '../../css/q/q-1okdbkr.css';
import '../../css/z/zha982b0i.css';
import '../../css/n/n8hbtmv7m.css';
import '../../css/t/tx4j8cbuu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bkqflubgu"/><path class="psp21lhhm"/><path class="q-1okdbkr"/><path class="zha982b0i"/><path class="n8hbtmv7m"/><path class="tx4j8cbuu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:stickynote-twotone"} {...others} />);
}

export default Component;
