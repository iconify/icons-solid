import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/p-wuf8bic.css';
import '../../css/d/duz080bes.css';
import '../../css/z/z-8fmilvq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="p-wuf8bic"/><path class="duz080bes"/><path class="z-8fmilvq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:user-tag-broken"} {...others} />);
}

export default Component;
