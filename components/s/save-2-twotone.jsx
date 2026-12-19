import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/ui-wq0bgj.css';
import '../../css/v/vdfn3ibgu.css';
import '../../css/z/zx33ln8of.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ui-wq0bgj"/><path class="vdfn3ibgu"/><path class="zx33ln8of"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:save-2-twotone"} {...others} />);
}

export default Component;
