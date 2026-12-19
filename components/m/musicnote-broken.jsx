import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/no1pftbta.css';
import '../../css/g/gnuwisbti.css';
import '../../css/y/y_cu2yvdp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="no1pftbta"/><path class="gnuwisbti"/><path class="y_cu2yvdp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:musicnote-broken"} {...others} />);
}

export default Component;
