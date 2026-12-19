import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/grromq3au.css';
import '../../css/g/gre1xx5ji.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="grromq3au"/><path class="gre1xx5ji"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:airplane-square-broken"} {...others} />);
}

export default Component;
