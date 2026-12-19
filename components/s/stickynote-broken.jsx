import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bkqflubgu.css';
import '../../css/p/psp21lhhm.css';
import '../../css/q/q8q5oobne.css';
import '../../css/f/fjm37cz0i.css';
import '../../css/a/a92iqzyfb.css';
import '../../css/f/f1gi8edya.css';
import '../../css/t/tx4j8cbuu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bkqflubgu"/><path class="psp21lhhm"/><path class="q8q5oobne"/><path class="fjm37cz0i"/><path class="a92iqzyfb"/><path class="f1gi8edya"/><path class="tx4j8cbuu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:stickynote-broken"} {...others} />);
}

export default Component;
