import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xtaeqzboq.css';
import '../../css/y/ywa1l_bxk.css';
import '../../css/l/lkk71nbkj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xtaeqzboq"/><path class="ywa1l_bxk"/><path class="lkk71nbkj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:battery-empty-2"} {...others} />);
}

export default Component;
