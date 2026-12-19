import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/c0yp6gbrc.css';
import '../../css/j/jkiyio0an.css';
import '../../css/i/i-bqaubhz.css';
import '../../css/a/a5-9edb3k.css';
import '../../css/g/gre1xx5ji.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="c0yp6gbrc"/><path class="jkiyio0an"/><path class="i-bqaubhz"/><path class="a5-9edb3k"/><path class="gre1xx5ji"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:task-square-broken"} {...others} />);
}

export default Component;
