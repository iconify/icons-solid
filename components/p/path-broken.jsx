import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/ty-qsq-rp.css';
import '../../css/g/gfk8eid7m.css';
import '../../css/j/jr4-s7bmh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ty-qsq-rp"/><path class="gfk8eid7m"/><path class="jr4-s7bmh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:path-broken"} {...others} />);
}

export default Component;
