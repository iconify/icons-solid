import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/p-wuf8bic.css';
import '../../css/q/qoqin4bkb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="p-wuf8bic"/><path class="qoqin4bkb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:like-2-broken"} {...others} />);
}

export default Component;
