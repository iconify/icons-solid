import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/d73v9gb5y.css';
import '../../css/q/qmv9e3ktr.css';
import '../../css/k/ko5t2mbml.css';
import '../../css/i/ip5nmrboy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="d73v9gb5y"/><path class="qmv9e3ktr"/><path class="ko5t2mbml"/><path class="ip5nmrboy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:key-square-broken"} {...others} />);
}

export default Component;
