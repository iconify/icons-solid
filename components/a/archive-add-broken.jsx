import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bn69gi6rd.css';
import '../../css/f/fh4ut6a5m.css';
import '../../css/g/gwv12ub1i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bn69gi6rd"/><path class="fh4ut6a5m"/><path class="gwv12ub1i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:archive-add-broken"} {...others} />);
}

export default Component;
